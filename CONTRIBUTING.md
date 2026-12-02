# Contribuir com a Biblioteca Trabalhista

Obrigado pelo interesse! Este é um projeto pessoal e aberto a contribuições: correções, testes, documentação e ideias são bem-vindos.

## Como começar

1. **Abra uma issue** antes de mudanças grandes, descrevendo o problema ou a proposta. Issues marcadas com `good first issue` são boas para quem está começando.
2. **Faça um fork** e crie uma branch curta (por exemplo `fix/nome-do-ajuste`). Prefira uma mudança por pull request.
3. **Prepare o ambiente:**

   Requer Python 3.10+ com SQLite FTS5.
   ```sh
   git clone https://github.com/SEU-USUARIO/biblioteca-trabalhista.git
   cd biblioteca-trabalhista
   python -m pip install -r requirements-pdf.txt   # opcional, só para PDFs com camada de texto
   ```

4. **Teste antes de enviar:**

   ```sh
   python biblioteca.py indexar examples
   python biblioteca.py buscar "hora noturna"
   python biblioteca.py status
   ```
   Ainda não há suíte de testes automatizados; se mudar a indexação ou a busca, mostre no PR a saída antes e depois com os mesmos exemplos.

5. **Abra o pull request** com um resumo do que mudou, como testar e os limites do que você validou.

## Onde ajuda mais

- **Testes automatizados** para indexação incremental, busca e ranking.
- **Mais exemplos** em `examples/` (hoje há um guia de CLT) e checagem de links oficiais.
- **Documentação** em `docs/`, inclusive o passo a passo do sistema de referência.

## Contribuições assistidas por IA

Pull requests feitos com ChatGPT, Claude, GitHub Copilot, Cursor ou outra ferramenta de IA **são bem-vindos**, com uma condição: quem envia revisa o diff, executa os testes e responde pelo resultado. Antes de pedir uma alteração a um assistente, mostre a ele o [AGENTS.md](AGENTS.md), que traz os comandos do projeto e as regras de segurança.

Não envie código que você não entende nem trechos com licença incompatível com a deste repositório.

## Segurança

- **Nunca** inclua chaves, tokens, senhas, arquivos `.env` ou dados pessoais em commits, issues ou capturas de tela.
- Para relatar uma vulnerabilidade, siga o [SECURITY.md](SECURITY.md) em vez de abrir uma issue pública.

## Licença

Ao contribuir, você concorda que sua contribuição seja distribuída sob a licença do repositório (consulte o arquivo [LICENSE](LICENSE)).
