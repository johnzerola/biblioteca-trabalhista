# Política de segurança

## Como relatar uma vulnerabilidade

Se você encontrou uma falha de segurança neste projeto, **não abra uma issue pública**. Use o relato privado do GitHub:

1. Abra a aba **Security** deste repositório.
2. Clique em **Report a vulnerability** e descreva o problema (passos para reproduzir, impacto e versão afetada).

Se essa opção não estiver disponível, envie uma mensagem para [John Sabino no LinkedIn](https://www.linkedin.com/in/john-sabino-dev/) pedindo um canal privado, sem detalhar a falha na mensagem inicial.

Este é um projeto pessoal, sem SLA formal, mas os relatos são levados a sério e o crédito é dado a quem ajudou, se a pessoa quiser.

## Escopo

Código Python (`biblioteca.py`) e o painel estático em `docs/`. O projeto processa arquivos locais; relatos sobre leitura/escrita de caminhos inesperados, injeção em consultas SQL/FTS ou XSS no painel são bem-vindos.

## Boas práticas para quem contribui

- Não faça commit de segredos (`.env`, chaves de API, tokens, certificados). Use `.env.example` com valores fictícios.
- Se achar uma credencial real exposta neste repositório, avise pelo canal acima para que ela seja revogada.
