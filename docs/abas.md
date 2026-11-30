# Mapa das abas

## Painel público

| Aba | Função | Captura |
| --- | --- | --- |
| Consultar fontes | Busca notas da CLT por tema ou artigo e abre a fonte oficial. | [Consulta](screenshots/consulta.png) |
| Biblioteca e ingestão | Lista o acervo de exemplo e orienta a indexação de arquivos no computador. | [Biblioteca](screenshots/biblioteca.png) |
| TRT e TST | Abre o portal do TRT5, o índice temático do TST e o DJEN. | [Tribunais](screenshots/tribunais.png) |
| Conhecimento revisado | Reúne notas em linguagem direta, com links aos artigos da CLT. | [Conhecimento](screenshots/conhecimento.png) |
| Revisar minuta | Recupera referências a partir de um trecho colado no navegador. | [Revisão](screenshots/minuta.png) |
| IA e RAG | Explica o fluxo e permite testar a recuperação das fontes que comporiam o contexto da IA. | [IA e RAG](screenshots/ia-rag.png) |

## Sistema de referência

A CLI executável deste repositório oferece indexação, consulta e contagem. As operações abaixo descrevem a arquitetura de referência para ampliar a biblioteca local.

| Aba | O que entra | O que a tela faz | O que conferir |
| --- | --- | --- | --- |
| **Consultar fontes** | Termo, pergunta e filtro de acervo | Lista candidatos com fonte e localização. A síntese opcional usa os trechos recuperados | Clique na página original e confira se o trecho sustenta a resposta |
| **Biblioteca e ingestão** | Pasta de livros, obra, página e motor de OCR | Cataloga documentos, atualiza o índice, recupera texto digitalizado e dispara fichamento por lote | Veja páginas processadas, erros e próximo ponto de retomada |
| **Casos e recursos** | Tribunal, tema ou número CNJ | Organiza atos, sentença, acórdão e documentos vinculados. Exibe cronologia, fonte e cobertura | Confira a instância, a autoria do ato e as peças disponíveis |
| **Conhecimento revisado** | Fonte, tema, período, natureza e anotação do revisor | Registra a referência validada e sugere trechos de minutas afetados pela atualização | Confirme vigência, alcance da tese e data de verificação |
| **Revisar minuta** | Trecho da minuta e questão de revisão | Recupera normas, doutrina e julgados, indica lacunas e propõe alterações rastreáveis | Verifique fatos, prova, aderência do precedente e a redação antes de aceitar |
| **Operação contínua** | Pasta autorizada, tipo de tarefa, prioridade e agenda | Exibe fila, heartbeat, progresso e relatórios. Permite pausar, retomar e parar após a tarefa corrente | Diferencie atividade do worker, falha de fonte e cobertura jurídica |

## Exemplo de navegação

Para conferir intervalo intrajornada, indexe as fontes em **Biblioteca e ingestão**, localize o artigo e a edição em **Consultar fontes**, confronte julgados em **Casos e recursos** e registre a referência verificada em **Conhecimento revisado**. Com a fonte validada, aplique a mesma busca ao trecho em **Revisar minuta**. Acompanhe a fila de OCR ou fichamento em **Operação contínua**.
