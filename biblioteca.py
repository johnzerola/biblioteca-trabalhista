from __future__ import annotations

import argparse
import hashlib
import json
import re
import sqlite3
from pathlib import Path


def connect(path: Path) -> sqlite3.Connection:
    path.parent.mkdir(parents=True, exist_ok=True)
    database = sqlite3.connect(path)
    database.row_factory = sqlite3.Row
    database.execute("PRAGMA journal_mode=WAL")
    database.executescript("""
        CREATE TABLE IF NOT EXISTS sources (
            path TEXT PRIMARY KEY,
            sha256 TEXT NOT NULL,
            indexed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE VIRTUAL TABLE IF NOT EXISTS passages USING fts5(
            source UNINDEXED, location UNINDEXED, title, content,
            tokenize='unicode61 remove_diacritics 2'
        );
    """)
    return database


def text_passages(text: str):
    """Split text into bounded passages while preserving line references."""
    lines = text.splitlines()
    for start in range(0, len(lines), 12):
        excerpt = "\n".join(lines[start:start + 12]).strip()
        for offset in range(0, len(excerpt), 1800):
            label = f"linhas {start + 1}–{min(start + 12, len(lines))}"
            yield label, excerpt[offset:offset + 1800]


def extract(path: Path, data: bytes):
    """Read supported formats, using one-based locations in the source."""
    if path.suffix.lower() == ".pdf":
        from io import BytesIO

        try:
            from pypdf import PdfReader
        except ImportError as error:
            raise ValueError("Instale pypdf para indexar PDFs.") from error
        for number, page in enumerate(PdfReader(BytesIO(data)).pages, start=1):
            text = (page.extract_text() or "").strip()
            for offset in range(0, len(text), 1800):
                yield f"página {number}", text[offset:offset + 1800]
    else:
        yield from text_passages(data.decode("utf-8-sig"))


def ingest(database: sqlite3.Connection, folder: Path) -> dict:
    """Replace passages only when the corresponding file changes."""
    if not folder.is_dir():
        raise ValueError(f"Pasta inexistente: {folder}")
    summary = {"indexados": 0, "inalterados": 0, "pendencias": []}
    for path in sorted(folder.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in {".pdf", ".md", ".txt"}:
            continue
        source = str(path.resolve())
        try:
            data = path.read_bytes()
            digest = hashlib.sha256(data).hexdigest()
            previous = database.execute(
                "SELECT sha256 FROM sources WHERE path = ?", (source,)
            ).fetchone()
            if previous and previous["sha256"] == digest:
                summary["inalterados"] += 1
                continue
            passages = list(extract(path, data))
            if not passages:
                raise ValueError("Sem texto extraível. Faça OCR e importe o resultado.")
            with database:
                database.execute("DELETE FROM passages WHERE source = ?", (source,))
                database.executemany(
                    "INSERT INTO passages VALUES (?, ?, ?, ?)",
                    [(source, label, path.name, text) for label, text in passages],
                )
                database.execute(
                    "INSERT OR REPLACE INTO sources(path, sha256) VALUES (?, ?)",
                    (source, digest),
                )
            summary["indexados"] += 1
        except Exception as error:
            summary["pendencias"].append({
                "arquivo": path.name,
                "motivo": str(error),
                "indice_anterior_preservado": bool(
                    database.execute("SELECT 1 FROM sources WHERE path = ?", (source,)).fetchone()
                ),
            })
    return summary


def search(database: sqlite3.Connection, query: str, limit: int = 8) -> list[dict]:
    """Search exact terms or term combinations with BM25 ranking."""
    terms = re.findall(r"[^\W_]+", query.casefold(), flags=re.UNICODE)
    if not terms:
        return []
    match = " AND ".join(f'"{term}"' for term in dict.fromkeys(terms))
    rows = database.execute("""
        SELECT source AS fonte, location AS localizador, title AS arquivo,
               snippet(passages, 3, '[', ']', ' … ', 32) AS trecho
        FROM passages WHERE passages MATCH ? ORDER BY bm25(passages)
        LIMIT ?
    """, (match, limit))
    return [dict(row) for row in rows]


def status(database: sqlite3.Connection) -> dict:
    """Count indexed sources and retrievable passages."""
    return {
        "fontes": database.execute("SELECT count(*) FROM sources").fetchone()[0],
        "trechos": database.execute("SELECT count(*) FROM passages").fetchone()[0],
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__ or "Biblioteca Trabalhista")
    parser.add_argument("--db", type=Path, default=Path("data/biblioteca.sqlite3"))
    commands = parser.add_subparsers(dest="command", required=True)
    import_command = commands.add_parser("indexar")
    import_command.add_argument("pasta", type=Path)
    search_command = commands.add_parser("buscar")
    search_command.add_argument("consulta")
    search_command.add_argument("--limite", type=int, choices=range(1, 51), default=8)
    commands.add_parser("status")
    args = parser.parse_args()
    database = connect(args.db)
    try:
        if args.command == "indexar":
            result = ingest(database, args.pasta)
        elif args.command == "buscar":
            result = search(database, args.consulta, args.limite)
        else:
            result = status(database)
    finally:
        database.close()
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 1 if isinstance(result, dict) and result.get("pendencias") else 0


if __name__ == "__main__":
    raise SystemExit(main())
