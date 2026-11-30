# Uso e contribuições

## Importar e consultar

1. Crie uma pasta de documentos que você tenha autorização para processar. Use arquivos Markdown ou texto UTF-8, ou PDFs com camada de texto.
2. Execute `python biblioteca.py --db data/acervo.sqlite3 indexar PASTA`. O retorno mostra arquivos indexados, inalterados e pendentes.
3. Execute `python biblioteca.py --db data/acervo.sqlite3 buscar "intervalo intrajornada"`. Abra a fonte e confira o localizador.
4. Reimporte após mudar um documento. A versão anterior dos trechos é substituída quando a nova extração é bem-sucedida.
5. Para um acervo movido ou após excluir arquivos, crie um índice novo em outro caminho. A ingestão atual preserva entradas de arquivos ausentes. Após conferir o índice novo, mantenha apenas os bancos de que precisa.

Para backup, use a API `sqlite3.Connection.backup` ou faça a cópia com a aplicação encerrada e o WAL consolidado. Guarde os documentos originais à parte. Um PDF sem texto retorna como pendência. Use uma cópia com OCR e confira páginas, datas e números antes da consulta.

## Exercícios para aprender o código

- **Extração.** Indexe um Markdown com um link oficial. Confira a linha apresentada e altere o arquivo. Reimporte e veja como o hash evita trabalho repetido.
- **Busca.** Leia `search` e compare uma consulta curta e uma longa. Investigue como FTS5 tokeniza palavras acentuadas e por que a consulta atual exige todos os termos.
- **Citações.** Acrescente data de consulta e URL ao inventário. Teste se a informação aparece no resultado e se a referência continua estável após reimportação.
- **Painel.** Use o [mapa das abas](abas.md) para criar uma interface local que consuma `ingest`, `search` e `status`. Valide caminhos de importação.
- **RAG.** Envie ao modelo local somente os resultados recuperados. Exija referências verificáveis no texto e marque questões que o acervo não sustenta.
- **Jurimetria.** Modele uma tabela por ato, com CNJ, instância, data, desfecho e cobertura. Verifique deduplicação e divergências entre decisão e recurso antes de agregar.

Ao contribuir, descreva entrada, saída, falha esperada e como reproduziu. Use a amostra do repositório ou textos públicos curtos. Guarde credenciais, bases locais, documentos de clientes e livros licenciados em seu ambiente.
