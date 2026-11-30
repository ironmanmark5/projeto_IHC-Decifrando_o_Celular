# Decifrando o Celular — Changelog V2

Refinamento do protótipo de Interação Humano-Computador da UFLA, a partir da avaliação heurística e dos testes de usabilidade da versão original.

## Melhorias implementadas

### Fase 1 — Clareza, navegação e leitura

| Problema observado | Mudança e telas | Benefício esperado |
| --- | --- | --- |
| Confusão entre o guia e os aplicativos reais | Abertura mais explicativa, ajuda opcional **Como usar este guia**, tarefas com rótulos “Como…” e identificação do tutorial (`src/App.tsx`, `src/tutorials.ts`). | Entender o que será feito antes de entrar em uma atividade. |
| Dificuldade para voltar e perda de progresso | **Início** destacado nas telas internas e na conclusão. Um diálogo com foco inicial na opção segura protege mudanças de tela que descartam progresso (`src/App.tsx`, `src/index.css`). | Reconhecer destinos e retomar a atividade no mesmo ponto após cancelar. |
| Feedback pouco perceptível e estado de texto ambíguo | Indicador visível da leitura, destaque da instrução narrada e controle de ampliação com estado explícito, instrução para reduzir e preferência persistida (`src/App.tsx`, `src/index.css`). | Identificar o estado da leitura e ajustar o texto com autonomia. |

**Verificação da fase:** `pnpm build`, `pnpm exec tsc --noEmit`, `git diff --check` e Chromium/Playwright no Vite local. Verificados os 7 módulos, as 13 tarefas, ajuda, foco e cancelamento dos diálogos, conclusão/repetição, persistência de texto e layout entre 320 e 768 px. Os estados e a falha de narração foram testados com a Web Speech API simulada.
