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

### Fase 2 — Refinamento educacional

| Problema observado | Mudança e telas | Benefício esperado |
| --- | --- | --- |
| Tarefas e etapas difíceis de localizar | As seis tarefas do WhatsApp aparecem na lista principal. Nos tutoriais, os botões numerados distinguem passo atual, visitados e a visitar sem depender só da cor (`src/App.tsx`, `src/tutorials.ts`, `src/index.css`). | Encontrar o conteúdo e revisitar etapas sem passar por menus extras. |
| Texto extenso e referências pouco representativas | Instruções mais curtas, dicas identificadas e ilustrações em HTML/SVG que mostram conversas, busca, discagem, menus, ajuste de fonte e outros contextos (`src/tutorials.ts`, `src/StepVisual.tsx`, `src/ReferenceExample.tsx`, `src/WhatsAppArtwork.tsx`). | Reconhecer o controle pelo nome, símbolo e posição aproximada. |
| Expectativa de tocar nas ilustrações | Exercícios curtos de reconhecimento de conversa, microfone, envio, lupa do teclado e ampliação da fonte. Os botões acessíveis dão retorno contextual sem avançar automaticamente (`src/StepVisual.tsx`, `src/ReferenceExample.tsx`, `src/VisualChoice.tsx`, `src/index.css`). | Experimentar com instruções claras e corrigir a escolha no próprio ritmo. |

**Verificação da fase:** compilação, TypeScript estrito, formatação e diff; regressão dos fluxos anteriores, visita às 41 etapas e verificação de layout em 320, 360, 390, 412 e 768 px com texto ampliado. Exercícios testados com clique e teclado, com auditoria automatizada axe em telas representativas.

### Ajuste após revisão local — Feedback nas ilustrações do WhatsApp

O campo **Mensagem** no passo 2 de **Como enviar uma mensagem** e o **clipe**, a **Galeria** e a **seta de envio** nos passos 2 a 4 de **Como enviar uma foto** agora respondem como a escolha da conversa no passo 1. Os controles confirmam a escolha certa ou dão uma dica contextual e mantêm o usuário no mesmo passo (`src/StepVisual.tsx`, `src/ReferenceExample.tsx`, `src/index.css`).

**Verificação:** compilação e TypeScript estrito; feedback para os quatro controles e suas alternativas testado com mouse, teclado e toque emulado. Regressão dos tutoriais e das duas práticas, verificação de layout nas cinco larguras e auditoria axe nas ilustrações alteradas.

## Provas de conceito funcionais

### Fase 3 — Envio de áudio no WhatsApp

| Problema observado | Mudança e telas | Benefício esperado |
| --- | --- | --- |
| Expectativa de realizar a ação diretamente no guia | Modo de aprendizagem opcional, introdução curta e identificação permanente do ambiente de prática. A pessoa escolhe a conversa de teste de Ana e recebe orientação se tocar em Carlos (`src/App.tsx`, `src/tutorials.ts`, `src/WhatsAppSimulator.tsx`). | Distinguir o tutorial da prática e fazer escolhas com confiança. |
| Falta de treino para o gesto de gravar e enviar | Microfone com captura de ponteiro, contador fictício, dica visual, retorno para toque rápido e alternativa de início/fim por botões. Cancelamento por botão, deslize ou interrupção do gesto; para tentar novamente, o estado retorna à etapa de treino (`src/WhatsAppSimulator.tsx`, `src/index.css`). | Aprender o efeito de segurar, soltar ou cancelar e ter acesso ao mesmo objetivo pelo teclado. |
| Pouco retorno sobre as consequências da ação | Mensagem fictícia com onda, duração e indicação textual de envio; confirmação antes de abandonar a prática em andamento e conclusão com repetição e retorno (`src/WhatsAppSimulator.tsx`, `src/WhatsAppArtwork.tsx`, `src/App.tsx`). | Reconhecer o resultado e ter controle sobre a sessão. |

**Verificação da fase:** `pnpm build`, `pnpm exec tsc --noEmit`, formatação e diff. No Chromium, verificados mouse, toque emulado, teclado, cronômetro, cancelamento por deslize, interrupção e confirmação de saída durante a gravação. Também foram verificados o retorno do foco após envio por toque, a repetição, a ausência de solicitações de rede externas durante o exercício e o layout em larguras de 320 a 768 px. Regressão dos tutoriais e auditoria axe em telas representativas.

### Fase 4 — Envio de mensagem no WhatsApp

| Problema observado | Mudança e telas | Benefício esperado |
| --- | --- | --- |
| A ilustração de mensagem não permitia praticar a digitação e o envio | O modo de prática permite escrever um texto de teste para Ana e enviá-lo pela seta ou pelo teclado. A dica muda do campo para a seta quando há texto; a tentativa de enviar em branco recebe orientação. O rascunho fica disponível ao voltar à lista de conversas durante a prática e é descartado ao sair ou reiniciar (`src/WhatsAppSimulator.tsx`, `src/App.tsx`, `src/tutorials.ts`, `src/index.css`). | Reconhecer a relação entre a digitação, o botão de envio e a mensagem na conversa, com liberdade para corrigir e repetir. |
| Pouca oportunidade de reconhecer o controle de chamada | O tutorial de Telefone ganhou um exercício ilustrativo para distinguir o número digitado do botão **Ligar** (`src/StepVisual.tsx`, `src/ReferenceExample.tsx`). | Encontrar o controle em um exemplo contextualizado. |

**Verificação da fase:** compilação, TypeScript estrito, formatação e diff. No Chromium, enviados textos de teste por toque e teclado; verificados mensagem vazia, texto longo em tela estreita, foco, dica contextual, preservação do rascunho ao cancelar a saída e descarte ao sair ou repetir. Nenhum texto digitado foi incluído na narração, persistido ou enviado pela rede. A regressão final cobriu os 7 módulos, 13 tarefas, 41 etapas, as duas práticas, texto ampliado nas cinco larguras solicitadas e estados de falha/indisponibilidade de leitura. A auditoria automatizada axe nas telas representativas não apontou violações nas regras verificadas. As ferramentas de teste foram usadas fora das dependências do projeto.

## Telas para capturas do relatório

| Tela | Como chegar |
| --- | --- |
| Início e ajuda geral | **O que você quer aprender?** → **Como usar este guia**. |
| Lista de tarefas e escolha de modo | **Início** → **WhatsApp** → **Como enviar um áudio**. |
| Tutorial, ilustração interativa e confirmação | No modo **Aprender passo a passo**, abra o passo 2, experimente o microfone ilustrado e toque em **Início**. |
| Abertura, conversa, gravação e resultado de áudio | Escolha **Praticar em uma simulação** → **Começar a praticar** → **Ana**; identifique o microfone, segure para gravar e solte para ver o resultado. |
| Mensagem e conclusão | **WhatsApp** → **Como enviar uma mensagem** → **Praticar em uma simulação** → **Começar a praticar** → **Ana**; escreva e envie um texto de teste e selecione **Concluir prática**. |

## Recomendações para desenvolvimento futuro

- Validar com pessoas idosas se elas distinguem tutorial, simulação e aplicativo real; observar se encontram as dicas, retomam a atividade após cancelar a saída e transferem o gesto aprendido para o celular. A pontuação SUS de 80,63 pertence à versão original; a V2 ainda não passou por nova avaliação com participantes.
- Avaliar a narração com vozes reais e leitores de tela em diferentes navegadores e aparelhos Android. Os testes cobriram estados de leitura com a Web Speech API simulada, toque emulado e regras automatizadas de acessibilidade. A disponibilidade de voz depende do navegador e do dispositivo.
- Avaliar a expansão das práticas para outros módulos com base nos resultados dos novos testes. Nesta versão, as atividades interativas completas estão limitadas ao áudio e à mensagem de texto do WhatsApp; as demais tarefas usam tutorial e, quando indicado, reconhecimento ilustrado.
