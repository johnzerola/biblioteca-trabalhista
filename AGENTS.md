# AGENTS.md — instruções para assistentes de código

Projeto: **Biblioteca Trabalhista**, pesquisa jurídica local em Python com SQLite FTS5 e ranking BM25. Código executável em `biblioteca.py`; painel de demonstração estático em `docs/` (publicado no GitHub Pages).

## Comandos

```sh
python biblioteca.py indexar examples       # indexa Markdown, texto e PDFs pesquisáveis
python biblioteca.py buscar "hora noturna"  # busca por termos, sem distinção de acentos
python biblioteca.py status                 # estado do índice
python -m pip install -r requirements-pdf.txt   # opcional: pypdf para PDFs com camada de texto
python biblioteca.py --db data/meu-acervo.sqlite3 indexar CAMINHO_DA_PASTA
```

Requer Python 3.10+ com SQLite FTS5. Não há suíte de testes automatizados no repositório ainda; valide rodando os comandos acima com `examples/`.

## Convenções e cuidados

- `data/` e arquivos `*.sqlite*`/`*.db` são ignorados pelo Git; não faça commit de acervos ou bancos.
- O conteúdo jurídico é material de estudo, não aconselhamento. Cite sempre a fonte oficial e a data de consulta; não invente artigos nem jurisprudência.
- Só indexe documentos que o usuário tem autorização para processar.
- A documentação descreve o "sistema de referência" separado do que roda neste repositório; mantenha essa distinção.

## Regras de segurança (obrigatórias)

- **Nunca** faça commit de segredos: arquivos `.env*`, chaves de API, tokens, certificados ou dados pessoais.
- Não cole chaves reais em código, README, issues, PRs ou mensagens de commit.
- Se encontrar uma credencial real no repositório, pare e avise a pessoa responsável em vez de reutilizá-la.
- Não adicione dependências nem serviços externos sem uma issue que justifique.
- Não invente funcionalidades na documentação: descreva apenas o que o código faz.
