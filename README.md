# Biblioteca Trabalhista

Biblioteca de pesquisa jurídica local com busca por fonte e página. A edição pública inclui um núcleo Python que indexa Markdown, texto e PDFs pesquisáveis em SQLite FTS5, além da documentação do sistema de referência e de como evoluir do índice a um painel de pesquisa com RAG.

[**Abrir a Biblioteca Trabalhista**](https://johnzerola.github.io/biblioteca-trabalhista/) · [Mapa das funções](docs/abas.md)

A demonstração tem seis abas e abre sem login. O acervo inclui seis notas sobre artigos da CLT e links para as fontes oficiais do TRT5 e do TST. A aba **IA e RAG** mostra quais referências seriam fornecidas ao modelo.

## Telas

![Consulta à CLT com referência ao artigo oficial](docs/screenshots/consulta.png)

- [Biblioteca e ingestão](docs/screenshots/biblioteca.png)
- [Pesquisa no TRT e no TST](docs/screenshots/tribunais.png)
- [Conhecimento revisado](docs/screenshots/conhecimento.png)
- [Revisão de um trecho](docs/screenshots/minuta.png)
- [IA e RAG](docs/screenshots/ia-rag.png)

## Experimente em cinco minutos

Requer Python 3.10 ou superior com SQLite FTS5. Os comandos abaixo funcionam a partir da pasta clonada. Se seu sistema chama o executável de `python3`, use esse nome.

```sh
git clone https://github.com/johnzerola/biblioteca-trabalhista.git
cd biblioteca-trabalhista
python biblioteca.py indexar examples
python biblioteca.py buscar "hora noturna"
python biblioteca.py status
```

Cada resultado retorna o arquivo, o localizador e um trecho com os termos encontrados. A amostra é um guia autoral que aponta para a CLT oficial. Para indexar PDFs com camada de texto, instale `python -m pip install -r requirements-pdf.txt`. Para seu próprio acervo, execute `python biblioteca.py --db data/meu-acervo.sqlite3 indexar CAMINHO_DA_PASTA`.

## Entenda o projeto

| Documento | Conteúdo |
| --- | --- |
| [Making of](docs/making-of.md) | Por que o projeto existe, sua evolução e o que aprendemos com as decisões de arquitetura |
| [Mapa das seis abas](docs/abas.md) | Entradas, ações e saídas de cada tela do sistema de referência |
| [Funções e arquitetura](docs/arquitetura.md) | Componentes, estado, fluxos, limitações e contratos das funções |
| [Guia de uso e contribuições](docs/guia.md) | Rotina de indexação, backup, testes, privacidade e exercícios para aprender o código |
| [Texto para LinkedIn](docs/linkedin.md) | Texto pronto para apresentar o projeto e convidar contribuições |

## O que está disponível

- **Painel público.** Busca por tema e artigo, notas com referências legais, atalhos para tribunais e recuperação de fontes para trechos e perguntas. As consultas são processadas no navegador.

- **Executável neste repositório.** Indexação incremental por SHA-256, busca por termos sem distinção de acentos, ranking BM25, localizadores e estado do índice. A extração de PDF depende de `pypdf`.
- **Documentado como sistema de referência.** Painel Flask com seis abas, OCR, fichamento, RAG com Ollama, fila persistente, revisão de minutas, fontes judiciais e conectores opcionais. A página de arquitetura indica as dependências e os passos para reproduzir esses módulos.

Código e documentação sob a [licença MIT](LICENSE). Documentos, decisões e obras externas seguem suas próprias condições de uso. Use fontes que você tenha autorização para processar.
