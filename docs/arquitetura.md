# Funções e arquitetura

```mermaid
flowchart LR
    A[Fontes autorizadas] --> B[Extração com página ou linha]
    B --> C[(SQLite FTS5)]
    C --> D[Busca com trechos citáveis]
    D --> E[Revisão humana]
    D -. integração opcional .-> F[Ollama e síntese]
    E --> G[Notas e fichamentos]
    G -. reindexação .-> B
```

## Código público

| Função | Contrato |
| --- | --- |
| `connect` | Cria ou abre o índice SQLite. Prepara tabela de fontes, FTS5 e modo WAL. |
| `text_passages` | Divide conteúdo UTF-8 em trechos limitados e devolve o intervalo de linhas. |
| `extract` | Lê Markdown ou TXT e extrai páginas dos PDFs. A página é numerada a partir de 1. |
| `ingest` | Percorre a pasta e compara SHA-256. Para cada documento alterado, grava os trechos e o inventário na mesma transação. Registra falha por documento. |
| `search` | Normaliza os termos, faz busca conjunta e retorna os melhores trechos por BM25, com fonte e localizador. |
| `status` | Conta fontes e trechos do índice atual. |
| `main` | Expõe os comandos `indexar`, `buscar` e `status`. A ingestão com pendências retorna código 1. |

## Componentes do sistema de referência

| Componente | Responsabilidade | Integração ou limite |
| --- | --- | --- |
| Painel local | Apresenta as seis abas, permite consultar acervo, registra revisão e expõe estado da fila | Flask e SQLite. Usar loopback para os documentos locais |
| Extração de livros | Extrai PDF, EPUB e notas com unidades citáveis | OCR externo para digitalizações. Docling é uma opção de extração e OCR |
| Fichamento | Gera notas por unidade e registra checkpoint | Revisar paráfrases e localização antes de aprovar |
| RAG | Busca lexical, reranqueamento opcional e síntese com referências | Ollama e embeddings são opcionais. A busca lexical funciona independentemente |
| Worker | Processa tarefas com idempotência, prioridade, heartbeat e recuperação | SQLite WAL e execução separada do painel |
| Coleta pública | DJEN para comunicações, DataJud para metadados e Juscraper para provedores compatíveis | Manter limites de consulta, estado das falhas e identificação da fonte |
| Estudos de casos | Liga CNJ, atos, prova mencionada, decisão e recurso | Registrar peças ausentes e conferir se a decisão realmente trata da mesma questão |
| Revisão de minutas | Sugere ajustes por trecho e guarda as referências do relatório | Controle humano da redação e das fontes |
| Integrações | RSS ou API para rotinas externas, MCP para consultas pelo cliente compatível | Projetos externos são opcionais e têm instalação própria |

## Fontes e componentes externos

- [SQLite FTS5](https://sqlite.org/fts5.html)
- [API do Ollama](https://docs.ollama.com/api/generate)
- [Docling](https://github.com/docling-project/docling)
- [Acesso à API pública do DataJud](https://datajud-wiki.cnj.jus.br/api-publica/acesso/)
- [Portal de Comunicações Processuais](https://comunica.pje.jus.br/)
- [Índice de precedentes qualificados do TST](https://www.tst.jus.br/indice-tematico-precedentes-qualificados-tst)

## IA e RAG no painel público

O painel estático demonstra a recuperação em um conjunto de notas da CLT. A comparação de termos roda no navegador. O núcleo Python oferece SQLite FTS5 para recuperar trechos do acervo local com arquivo e localizador.

Para adicionar geração local, a aplicação pode enviar a pergunta e os trechos recuperados à [API de geração do Ollama](https://docs.ollama.com/api/generate). A resposta precisa apontar para as fontes retornadas, que podem ser abertas para conferência. A edição hospedada oferece a etapa de recuperação e os links às fontes. Atualizar o índice muda o contexto disponível. O treinamento ajustaria os parâmetros do modelo e exigiria um fluxo próprio.
