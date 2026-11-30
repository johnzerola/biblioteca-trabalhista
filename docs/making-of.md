# Making of da Biblioteca Trabalhista

Uma pesquisa jurídica precisa deixar o leitor refazer a busca e reencontrar o trecho que apoia a conclusão. O projeto começou pela recuperação de texto por página. A arquitetura evoluiu para processar acervos em lotes, registrar o que já foi conferido e usar o contexto recuperado em consultas e revisões de documentos.

## Da extração à consulta

1. **Extrair com localização.** PDFs com texto entram por página. EPUBs usam a ordem de leitura e notas usam seções. PDFs digitalizados passam por OCR. A referência retorna ao documento original.
2. **Indexar antes de gerar.** O SQLite FTS5 fornece busca lexical e ranking BM25. Um modelo de embeddings pode reordenar candidatos quando a busca depende de sinônimos ou vocabulário diferente.
3. **Fichar em lotes retomáveis.** Guardar a obra, o intervalo lido, origem, versão e próximo ponto de retomada. Uma página extraída fica disponível para busca. O fichamento descreve a interpretação e registra as referências que precisam de revisão.
4. **Estudar atos judiciais.** Vincular as peças pelo número CNJ, data, instância e tipo de documento. Registrar a fonte, os elementos de prova mencionados, o desfecho e eventual reforma. A ficha situa o que foi consultado e quais peças faltam.
5. **Responder com fontes.** Recuperar poucos trechos úteis, sintetizar e vincular cada proposição às páginas ou atos. Uma revisão de minuta pode comparar o argumento com o corpus e produzir uma proposta em arquivo separado.
6. **Rodar fora do chat.** A fila em SQLite mantém as tarefas entre sessões. Um worker preserva a ordem das operações e registra andamento, erro e nova tentativa. A interface acompanha o mesmo estado.

## Aprendizagem e revisão

O acervo cresce com documentos originais, fichamentos, correções e referências novas. O RAG recupera esse material no momento da consulta. Atualizar o índice melhora as fontes disponíveis para o modelo e mantém o histórico editorial. Treinamento de pesos é um processo distinto e dispensável para esse fluxo.

As principais verificações são a qualidade da extração, a precisão da citação, a vigência da norma e a cobertura dos autos. No estudo de precedentes, distinguir ementa, decisão integral, peças probatórias e resultado do recurso.

[Fluxo e componentes](arquitetura.md) · [Ações de cada aba](abas.md) · [Exercícios para estudar o código](guia.md)
