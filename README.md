# Decifrando o Celular

Guia educacional para pessoas idosas aprenderem a usar aplicativos do Android, com tutoriais passo a passo e práticas simuladas de áudio e mensagem no WhatsApp. Projeto acadêmico de Interação Humano-Computador da Universidade Federal de Lavras (UFLA).

**Aplicativo:** [ironmanmark5.github.io/projeto_IHC-Decifrando_o_Celular/](https://ironmanmark5.github.io/projeto_IHC-Decifrando_o_Celular/)

## Executar localmente

Use **Node.js 22** (a partir de 22.12) e **pnpm 10.34.3**, conforme o `.mise.toml`.

```bash
git clone https://github.com/ironmanmark5/projeto_IHC-Decifrando_o_Celular.git
cd projeto_IHC-Decifrando_o_Celular
pnpm install --frozen-lockfile
pnpm dev
```

Abra [http://localhost:8443/](http://localhost:8443/) (porta padrão do projeto).

Para verificar os tipos e compilar:

```bash
pnpm exec tsc --noEmit
pnpm build
```

## Publicação

O workflow [Publicar no GitHub Pages](.github/workflows/pages.yml) roda a cada push na `main`. Ele instala as dependências, verifica o TypeScript, compila o Vite com o caminho base do Pages e publica o diretório `dist/`. O caminho base especial é aplicado apenas no deploy.

Para habilitar em uma nova cópia do repositório, acesse **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**. Em seguida, faça um push na `main` ou abra **Actions → Publicar no GitHub Pages → Run workflow**, selecione a `main` e clique em **Run workflow**.

Veja as mudanças e os testes da versão atual no [CHANGELOG_V2.md](CHANGELOG_V2.md).
