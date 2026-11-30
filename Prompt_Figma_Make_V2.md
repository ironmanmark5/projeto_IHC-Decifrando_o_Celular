cat > ~/Downloads/Prompt_Figma_Make_V2.md <<'PROMPT'
# Decifrando o Celular — Refinamento do protótipo V2

## 1. Contexto e objetivo

O Decifrando o Celular é um aplicativo educacional destinado a pessoas idosas que apresentam dificuldades para utilizar smartphones Android e aplicativos cotidianos.

O objetivo é promover autonomia, confiança e independência digital por meio de instruções acessíveis, orientações passo a passo, recursos visuais, narração e atividades práticas.

Este projeto foi desenvolvido para a disciplina de Interação Humano-Computador (IHC) da Universidade Federal de Lavras (UFLA).

A atualização deverá representar uma evolução fundamentada nos resultados das avaliações realizadas com usuários reais.

O objetivo acadêmico não é entregar um aplicativo comercial completo, mas demonstrar a aplicação de princípios de IHC, design centrado no usuário, acessibilidade e design iterativo.

Trabalhe diretamente sobre o código existente. Não reconstrua a aplicação do zero.

## 2. Contexto técnico do projeto existente

A aplicação utiliza:

- React 19.
- TypeScript.
- Vite 8.
- Tailwind CSS 4.
- Lucide React.
- pnpm.
- Web Speech API para leitura em voz alta.
- LocalStorage para persistência da preferência de tamanho do texto.

Arquivos principais:

- `src/App.tsx`: componente principal, navegação, estados, controles de acessibilidade e fluxos dos tutoriais.
- `src/StepVisual.tsx`: representações visuais das interfaces ensinadas.
- `src/tutorials.ts`: dados dos aplicativos, tarefas e etapas.
- `src/index.css`: estilos, componentes, tokens visuais e responsividade.
- `src/main.tsx`: inicialização da aplicação.
- `src/assets/`: recursos gráficos e fontes existentes.

Leia os arquivos relevantes antes de implementar alterações.

Preserve a configuração do ambiente Figma Make, incluindo Vite, Tailwind e os recursos existentes.

Não introduza um novo framework, biblioteca de componentes ou arquitetura desnecessariamente complexa.

### Estrutura de navegação existente

O tipo `View`, localizado em `App.tsx`, atualmente representa as telas:

- home
- apps
- tasks
- tutorial
- finish
- closed

A seleção de uma tarefa utiliza `app`, `taskIndex`, `stepIndex` e `origin`.

Expanda essa estrutura de maneira tipada para comportar ajuda geral, seleção de modo de aprendizagem e simulação, quando necessário.

Não implemente um segundo sistema de navegação independente.

### Componentes existentes

Reutilize, sempre que adequado:

- `Option`
- `AppMark`
- `Disclosure`
- `StepVisual`
- Controles de áudio existentes.
- Diálogo de confirmação de saída.
- Estrutura de navegação.
- Classes CSS e variáveis do design system.

### Identidade visual existente

Preserve:

- Fonte Roboto.
- Paleta predominantemente verde.
- Fundo claro.
- Layout responsivo em coluna.
- Cards grandes.
- Ícones acompanhados de texto.
- Identidade visual Decifrando o Celular.

Utilize os tokens CSS existentes, incluindo:

- `--surface`
- `--text`
- `--muted`
- `--green`
- `--green-dark`
- `--green-tint`
- `--line`
- `--reading-scale`
- `--gutter`

A classe `.text-enlarged` já modifica a escala de leitura. Preserve e amplie esse comportamento quando necessário.

## 3. Resultados das avaliações

Foram realizados dois métodos de avaliação.

### Avaliação Heurística

Três avaliadores independentes utilizaram as dez heurísticas de Jakob Nielsen.

Foram registradas 33 ocorrências de problemas:

- 11 problemas cosméticos.
- 20 problemas de pequena severidade.
- 2 problemas graves.
- Nenhum problema catastrófico.

Esses valores representam ocorrências registradas, não necessariamente problemas únicos.

### Teste de Usabilidade

Quatro usuários participaram de testes por observação direta.

Ao final, foi aplicado o System Usability Scale (SUS).

Resultados:

- Média: 80,63 pontos.
- Desvio padrão: aproximadamente 10,97.
- Número de respostas: 4.

Apesar da percepção global positiva de usabilidade, foram identificadas dificuldades práticas relevantes.

### Problemas identificados

1. Confusão entre o guia de aprendizagem e os aplicativos reais.
2. Expectativa de interagir diretamente com as funcionalidades apresentadas nas ilustrações.
3. Dificuldade para retornar à tela inicial.
4. Excesso relativo de texto.
5. Ausência de ilustrações representativas em determinadas etapas.
6. Necessidade de maior interatividade.
7. Necessidade de dicas e detalhes auxiliares.
8. Feedback visual de áudio insuficientemente perceptível.
9. Inconsistência no destaque dos mecanismos de navegação.
10. Possibilidade de perder o progresso ao abandonar um tutorial.
11. Dificuldade para acessar determinadas tarefas e etapas.
12. Ausência de uma explicação inicial suficientemente clara sobre o funcionamento do aplicativo.

### Feedback qualitativo

Os participantes demonstraram interesse em:

- Mais imagens.
- Menos texto.
- Mais interação.
- Detalhes auxiliares.
- Maior proximidade entre o ambiente de aprendizagem e os aplicativos reais.

Alguns usuários tentaram executar diretamente ações que eram apresentadas apenas como instruções.

Não ignore esse comportamento. Utilize-o como fundamento para evoluir o modelo conceitual da aplicação.

## 4. Requisitos prioritários de usabilidade

### Learnability — Facilidade de aprendizagem

O usuário deve compreender:

- Para que serve o aplicativo.
- Como iniciar uma atividade.
- Como escolher um aplicativo e uma tarefa.
- Como avançar, retornar e repetir.
- Como utilizar recursos de acessibilidade.
- Quando está em um tutorial.
- Quando está em uma simulação educacional.

Priorize reconhecimento em vez de memorização.

### Efficiency — Eficiência

Reduza:

- Cliques desnecessários.
- Navegação excessivamente profunda.
- Menus ocultos.
- Repetições desnecessárias.
- Dependência de leitura extensa.
- Esforço para localizar controles.

### Safety — Segurança no uso

Permita que os usuários experimentem e aprendam sem medo de consequências reais.

Garanta:

- Prevenção de erros.
- Recuperação de erros.
- Proteção do progresso.
- Clareza das consequências de cada ação.
- Controle sobre a navegação.
- Ausência de operações externas reais nas simulações.

## 5. Evolução do modelo conceitual

A versão atual funciona predominantemente como um guia de aprendizagem baseado em instruções e ilustrações.

Os testes indicaram que parte dos usuários espera aprender realizando diretamente as ações apresentadas.

A evolução proposta consiste em transformar gradualmente o aplicativo em um ambiente que combine:

1. Orientação passo a passo.
2. Experimentação guiada.
3. Prática em interfaces simuladas.
4. Feedback educativo.
5. Aplicação posterior do conhecimento no aplicativo real.

A versão ideal futura poderá possuir simuladores educacionais dos diferentes aplicativos ensinados.

Entretanto, não é necessário implementar simuladores completos de todos os módulos nesta entrega acadêmica.

Implemente melhorias gerais na interface e uma prova de conceito funcional de aprendizagem por simulação, priorizando o WhatsApp.

Diferencie claramente as funcionalidades implementadas das possibilidades futuras.

## 6. Tela inicial e ajuda geral

Preserve a estrutura atual da tela inicial.

Mantenha o título:

"O que você quer aprender?"

Substitua a descrição excessivamente genérica por uma explicação breve:

"Aprenda a usar os aplicativos do seu celular com orientações simples e atividades práticas."

Inclua uma opção claramente visível:

"Como usar este guia"

A ajuda deve explicar:

1. Escolha um aplicativo.
2. Escolha o que deseja aprender.
3. Siga as instruções.
4. Pratique em uma simulação, quando disponível.
5. Repita quantas vezes precisar.

Utilize linguagem simples, pequenas ilustrações e ícones acompanhados de texto.

Não transforme essa ajuda em uma introdução obrigatória.

O usuário deve conseguir acessar os módulos imediatamente.

Preserve os aplicativos principais:

- WhatsApp.
- Telefone.
- Internet.

Preserve também a opção "Outros aplicativos" e os demais módulos existentes.

Não adicione novos módulos desnecessariamente.

## 7. Seleção de tarefas e clareza dos rótulos

Atualmente, os nomes das tarefas são definidos em `src/tutorials.ts` e exibidos por `taskList()` em `App.tsx`.

Altere os nomes para comunicar explicitamente a finalidade educacional.

Exemplos:

- "Enviar uma mensagem" → "Como enviar uma mensagem".
- "Enviar um áudio" → "Como enviar um áudio".
- "Enviar uma foto" → "Como enviar uma foto".
- "Fazer uma chamada" → "Como fazer uma chamada".
- "Pesquisar na internet" → "Como pesquisar na internet".

Aplique essa convenção aos demais módulos.

Evite rótulos que pareçam comandos para executar imediatamente ações em aplicativos reais.

### Visibilidade das tarefas

O módulo WhatsApp utiliza atualmente o agrupamento `more` para esconder algumas tarefas dentro de "Mais tarefas".

Revise esse comportamento.

As tarefas importantes devem estar diretamente acessíveis.

Considere apresentar todas as tarefas do WhatsApp em uma lista simples, sem ocultar atividades essenciais.

Não crie uma quantidade excessiva de categorias adicionais.

Atualize também a leitura em voz alta da tela de tarefas, removendo referências a menus que deixarem de existir.

### Identificação de atividades práticas

Somente atividades que possuam uma simulação funcional devem apresentar a indicação:

"Prática interativa disponível"

Não apresente simuladores inexistentes como funcionalidades prontas.

## 8. Padronização da navegação

Atualmente, o botão `Início` utiliza `.button-back`, que não possui borda nem preenchimento permanente.

Já o botão `Sair` utiliza `.button-exit`, com destaque visual superior.

Essa diferença pode induzir usuários a selecionar a ação errada.

Crie uma classe ou variante específica para o botão de início, reutilizando o design system existente.

O botão deve:

- Possuir ícone de casa.
- Apresentar o texto "Início".
- Possuir borda ou preenchimento contrastante.
- Possuir área de interação grande.
- Permanecer em uma posição previsível nas telas internas.
- Ter destaque visual suficiente em comparação com "Sair".

Preserve a distinção entre:

- Início.
- Voltar aos aplicativos.
- Voltar às tarefas.
- Passo anterior.
- Próximo passo.
- Sair.

Evite utilizar um único botão "Voltar" com consequências diferentes.

### Tela de conclusão

A tela `finish` já permite repetir o tutorial e voltar às tarefas.

Adicione um botão explícito e suficientemente destacado:

"Voltar ao início"

Não dependa apenas do botão de navegação superior.

## 9. Proteção do progresso

Atualmente, `goHome()` e `tasks()` alteram diretamente o estado de navegação.

O diálogo existente protege a ação de sair, mas não necessariamente o abandono de um tutorial através dos outros controles.

Implemente uma proteção centralizada para navegações que possam descartar progresso.

Quando o usuário estiver em uma atividade em andamento, apresente uma confirmação antes de:

- Voltar ao início.
- Voltar às tarefas.
- Encerrar a sessão.
- Abandonar uma simulação.

Exemplo:

"Você deseja voltar ao início? Sua atividade atual será encerrada."

Opções:

- "Continuar aprendendo".
- "Voltar ao início".

Adapte a mensagem à ação solicitada.

Reutilize o diálogo HTML nativo existente, quando adequado.

Uma possibilidade é armazenar uma ação de navegação pendente e executá-la somente após confirmação.

Ao cancelar, preserve:

- A etapa atual.
- O aplicativo selecionado.
- A tarefa selecionada.
- O estado da simulação.

Mantenha o foco inicial na opção segura.

Não solicite confirmações para operações comuns e reversíveis, como avançar ou voltar uma etapa.

Evite confirmação quando não houver progresso significativo a perder.

## 10. Refinamento dos tutoriais

Preserve os dados existentes em `tutorials.ts`.

Não remova conteúdos educacionais.

Organize cada etapa em:

1. Contexto da atividade.
2. Indicador de progresso.
3. Instrução principal.
4. Ilustração.
5. Dica auxiliar.
6. Controle de áudio.
7. Controles de navegação.

### Instruções

Utilize uma ação principal por etapa.

Prefira frases curtas, respeitosas e diretas.

Exemplo:

"Segure o botão do microfone enquanto fala."

Evite linguagem técnica desnecessária.

Não infantilize os usuários.

### Ilustrações

O componente `StepVisual.tsx` possui representações específicas do WhatsApp, mas os demais módulos utilizam principalmente referências genéricas de localização.

Amplie progressivamente a variedade de representações visuais.

Priorize:

1. WhatsApp.
2. Internet e Google.
3. Telefone.
4. Configurações do Android.
5. Demais módulos.

Reutilize componentes visuais em vez de criar grandes imagens estáticas para cada etapa.

Quando possível, utilize HTML, CSS e SVG para representar:

- Campos de pesquisa.
- Teclados.
- Botões de envio.
- Listas de conversas.
- Controles de configuração.
- Menus.
- Ícones relevantes.

Mantenha as representações reconhecíveis, mas não declare que são reproduções oficiais ou exatas de todas as versões dos aplicativos.

Preserve o aviso de que as interfaces reais podem variar.

### Destaque visual

Revise `.target-outline` e os componentes relacionados.

Os elementos relevantes devem possuir:

- Contorno perceptível.
- Contraste adequado.
- Rótulo textual.
- Indicação visual de localização.
- Tamanho suficiente para reconhecimento.

Não dependa exclusivamente de cor.

### Dicas auxiliares

Reaproveite o campo `note` de cada objeto `Step`.

Apresente-o como uma dica auxiliar claramente identificada.

Evite transformar a dica em um segundo bloco de instruções muito extenso.

Preserve a ajuda "Se a tela estiver diferente".

## 11. Microinterações nas ilustrações

Atualmente, `.wa-example` possui `aria-hidden="true"` e representa interfaces estáticas.

Não transforme indiscriminadamente todos os elementos ilustrativos em controles.

Implemente interações apenas quando elas possuírem um objetivo educacional claro.

Exemplos:

- Tocar no microfone ilustrado.
- Identificar a conversa correta.
- Tocar na lupa de pesquisa.
- Identificar o botão de envio.
- Reconhecer o controle de ampliação de fonte.

Utilize elementos HTML semânticos, como `button`, nas áreas realmente interativas.

Não mantenha controles interativos dentro de uma região marcada com `aria-hidden="true"`.

As ilustrações puramente decorativas podem continuar ocultas de leitores de tela, desde que as instruções equivalentes estejam acessíveis.

### Feedback positivo

Ao selecionar corretamente um elemento:

"Isso mesmo! É nesse botão que você deve tocar no seu celular."

### Feedback de orientação

Quando uma ação diferente for selecionada:

"Procure o botão com o desenho de um microfone."

Evite:

- Mensagens punitivas.
- Alertas agressivos.
- Pontuações negativas.
- Contadores de erros visíveis.
- Avanço automático inesperado.

O usuário deve controlar o próprio ritmo.

Utilize `aria-live="polite"` para feedback educativo quando apropriado.

## 12. Prova de conceito: simulador educacional do WhatsApp

Esta é a principal evolução conceitual do projeto.

Desenvolva um simulador funcional, simplificado e integrado ao Decifrando o Celular.

A atividade prioritária será:

"Como enviar um áudio pelo WhatsApp"

A atividade opcional será:

"Como enviar uma mensagem pelo WhatsApp"

Priorize a qualidade da primeira atividade antes de implementar a segunda.

### 12.1. Arquitetura técnica sugerida

Crie um componente separado, por exemplo:

`src/WhatsAppSimulator.tsx`

Caso seja útil, extraia componentes menores para:

- Lista de conversas.
- Interface de conversa.
- Campo de mensagem.
- Controle de microfone.
- Orientação contextual.
- Feedback educativo.
- Tela de conclusão.

Reutilize as classes `.wa-example`, `.wa-top`, `.wa-thread`, `.wa-chat`, `.wa-bubble`, `.wa-compose` e `.wa-send` quando forem adequadas.

Adapte essas classes para suportar controles reais e áreas de toque acessíveis.

Não altere o comportamento das ilustrações estáticas existentes de maneira que prejudique outros tutoriais.

Expanda o tipo `View` de `App.tsx` para incluir as telas necessárias ao simulador.

Utilize estados React locais e tipos TypeScript explícitos.

Adicione identificadores estáveis às tarefas que possuem simulação, evitando depender exclusivamente do texto exibido ao usuário.

Uma possibilidade é adicionar um campo opcional `simulation` ao tipo `Task`.

Adapte a solução à arquitetura real do código.

Não introduza um backend.

### 12.2. Seleção do modo de aprendizagem

Nas tarefas que possuem simulação funcional, apresente duas opções:

"Aprender passo a passo"

Descrição:

"Veja as instruções e as imagens de cada etapa."

"Praticar em uma simulação"

Descrição:

"Experimente realizar a atividade em um ambiente seguro."

Preserve o fluxo original do tutorial.

Nas tarefas sem simulação, mantenha o acesso direto ao tutorial.

### 12.3. Introdução à simulação

Antes de iniciar:

"Você vai praticar em uma simulação do WhatsApp. Nenhuma mensagem será enviada de verdade. Você pode experimentar sem medo de errar."

Botão:

"Começar a praticar"

A explicação deve ser curta.

Evite várias telas de introdução.

### 12.4. Identificação permanente

Durante toda a atividade, apresente:

"Ambiente de prática"

ou:

"Simulação para aprendizagem"

Inclua, quando pertinente:

"Nenhuma mensagem será enviada de verdade."

A identificação não deve desaparecer ao navegar entre as etapas.

Utilize exclusivamente dados fictícios.

Não solicite contatos, números de telefone ou informações pessoais.

### 12.5. Fluxo de envio de áudio

#### Etapa 1 — Escolher uma conversa

Apresente uma lista simplificada de conversas, inspirada no WhatsApp.

Reaproveite os contatos fictícios já existentes nas ilustrações, como Ana e Carlos.

Identifique-os como contatos de teste.

Orientação:

"Toque na conversa de Ana para começar."

O usuário deve conseguir selecionar a conversa.

Se selecionar outra conversa, apresente uma orientação amigável.

#### Etapa 2 — Encontrar o microfone

Apresente:

- Cabeçalho da conversa.
- Nome do contato fictício.
- Pequeno histórico fictício.
- Campo de mensagem vazio.
- Botão de microfone.

Orientação:

"Encontre o botão do microfone ao lado do campo Mensagem."

Disponibilize:

"Mostrar dica"

A dica deve destacar o elemento esperado.

#### Etapa 3 — Segurar e falar

O usuário deve praticar o gesto de manter pressionado o botão de microfone.

Implemente o gesto utilizando Pointer Events, compatíveis com toque e mouse.

Considere:

- `onPointerDown`
- `onPointerUp`
- `onPointerCancel`
- Captura de ponteiro quando apropriada.
- Controle de duração com temporizadores.
- Limpeza dos temporizadores ao sair da tela.

Ao pressionar o microfone:

- Altere seu estado visual.
- Mostre "Gravação simulada".
- Apresente um contador de tempo.
- Informe que a voz não está sendo gravada.

Orientação:

"Segure o microfone por um instante. Depois, solte para enviar."

Se o usuário realizar apenas um toque rápido:

"Para enviar um áudio, mantenha o botão pressionado por um instante."

Não solicite permissão de microfone.

Não utilize MediaRecorder ou getUserMedia.

A gravação deverá ser inteiramente fictícia.

Disponibilize uma alternativa acessível ao gesto de manter pressionado, quando necessário.

Exemplo:

"Simular gravação"

seguido de:

"Finalizar gravação simulada"

Deixe claro quando essa alternativa estiver sendo utilizada.

#### Etapa 4 — Simular o envio

Ao concluir corretamente o gesto, adicione uma mensagem de áudio fictícia à conversa.

A mensagem deve conter:

- Ícone de áudio.
- Representação de onda sonora.
- Duração simulada.
- Indicador visual de envio.

Reaproveite a representação `.wa-voice` existente, quando possível.

Apresente:

"Você conseguiu enviar um áudio na simulação!"

Reforce:

"Nenhum áudio foi enviado de verdade."

Não apresente um botão de reprodução que aparente funcionar se não houver comportamento implementado.

#### Etapa 5 — Cancelamento e recuperação

Se viável, permita praticar o cancelamento da gravação simulada.

O usuário deve poder cancelar antes de enviar.

Não deixe o sistema preso no estado de gravação.

Em caso de cancelamento de ponteiro, mudança de tela ou interrupção da interação, encerre o temporizador corretamente.

#### Etapa 6 — Conclusão

Apresente:

"Agora você já praticou como enviar um áudio pelo WhatsApp."

Disponibilize:

- Praticar novamente.
- Voltar às tarefas.
- Voltar ao início.

Ao repetir a atividade, reinicialize adequadamente o estado da simulação.

Não apresente mensagens exageradas de conquista.

### 12.6. Estados da simulação

Utilize estados coerentes, por exemplo:

- Seleção de conversa.
- Localização do microfone.
- Aguardando gravação.
- Gravação simulada em andamento.
- Áudio simulado enviado.
- Atividade concluída.

Esses estados são sugestões de implementação.

Evite combinações contraditórias, como:

- Cronômetro ativo após sair.
- Áudio enviado antes de iniciar a interação.
- Botão desabilitado permanentemente.
- Mensagens duplicadas ao soltar o microfone.
- Simulação concluída antes da ação esperada.

Não permita que os controles de navegação deixem o estado interno inconsistente.

### 12.7. Simulação opcional de mensagem

Somente após concluir o fluxo de áudio, implemente, se viável:

1. Seleção de contato fictício.
2. Abertura da conversa.
3. Identificação do campo Mensagem.
4. Digitação de texto de teste.
5. Identificação do botão de envio.
6. Envio exclusivamente simulado.
7. Feedback educativo.

Utilize estado React local para o texto e as mensagens.

Não envie mensagens pela internet.

Não armazene textos digitados após o encerramento da simulação.

Oriente o usuário a utilizar apenas mensagens de teste e não inserir informações pessoais.

### 12.8. Experiência pedagógica

A prática deve permitir:

- Errar sem consequências.
- Receber orientações contextualizadas.
- Repetir ações.
- Solicitar dicas.
- Retornar ou reiniciar.
- Identificar o resultado de cada ação.

Não transforme a simulação em uma sequência de telas que avance independentemente das ações realizadas.

A interação deve ter significado educacional.

## 13. Leitura em voz alta

Preserve a implementação existente em `App.tsx`.

Atualmente, o código já utiliza:

- `SpeechSynthesisUtterance`.
- `speechSynthesis`.
- Estados `idle`, `loading` e `playing`.
- `stopAudio()`.
- Eventos `onstart`, `onend` e `onerror`.
- Preferência por voz pt-BR.
- Velocidade de leitura reduzida.
- Feedback textual.
- Cancelamento do áudio ao mudar de tela.

Não recrie essa estrutura sem necessidade.

Melhore a visibilidade dos estados.

Quando estiver preparando a leitura:

"Preparando a leitura..."

Quando estiver reproduzindo:

"Lendo a instrução em voz alta"

Quando estiver ativo, o botão deve apresentar:

"Parar áudio"

Utilize contraste e ícones perceptíveis.

Se utilizar animações, respeite `prefers-reduced-motion`.

A animação não deve ser o único indicador do estado.

Se possível, destaque a instrução atualmente narrada.

Não prometa sincronização palavra por palavra se o navegador não oferecer suporte confiável.

Adapte `readScreen()` para as novas telas de ajuda e simulação.

Cancele a narração anterior ao iniciar outra atividade ou mudar de etapa.

Preserve mensagens de erro e a alternativa textual quando a leitura não estiver disponível.

## 14. Ampliação de texto

Preserve o estado `largeText`, a classe `.text-enlarged` e a persistência existente no LocalStorage.

Melhore os rótulos do botão.

Estado normal:

"Aumentar texto"

Estado ativo:

"Texto aumentado — ativo"

Disponibilize uma maneira clara de retornar ao tamanho padrão.

Preserve `aria-pressed`.

Garanta que a ampliação também afete as novas telas, incluindo:

- Ajuda geral.
- Seleção de modos.
- Simulação.
- Mensagens de feedback.
- Diálogos.
- Tela de conclusão.

Revise larguras fixas e componentes que não acompanhem `--reading-scale`.

Não permita:

- Sobreposição.
- Cortes de texto.
- Controles inacessíveis.
- Rolagem horizontal desnecessária.
- Desaparecimento de informações.

## 15. Indicador de progresso

Atualmente, `.progress-track` utiliza elementos `span` estáticos.

Transforme o indicador em uma navegação numerada e acessível nos tutoriais tradicionais.

Preserve o texto:

"Passo 2 de 4"

Adicione controles numerados quando houver espaço adequado.

Utilize:

- Elementos `button`.
- Rótulos acessíveis.
- Indicação da etapa atual.
- Foco visível.
- Áreas de interação suficientes.

Não dependa exclusivamente de cores.

Distinga etapa atual, etapas visitadas e etapas futuras.

Não confunda uma etapa visitada com uma tarefa efetivamente aprendida.

Se necessário, registre as etapas visitadas separadamente da posição atual.

Na simulação, permita saltos entre etapas apenas quando forem compatíveis com o estado interno.

Não permita que o usuário chegue a uma gravação simulada sem ter aberto uma conversa.

Não sacrifique a coerência da simulação para tornar todos os passos clicáveis.

## 16. Acessibilidade e responsividade

Preserve as boas práticas já existentes.

### Tipografia

- Fonte Roboto ou a família existente.
- Instruções principais com aproximadamente 18 px ou mais.
- Títulos maiores.
- Hierarquia visual clara.
- Espaçamento confortável entre linhas.
- Evitar fontes excessivamente finas.

### Contraste

Utilize como metas:

- 4,5:1 para textos comuns.
- 3:1 para textos grandes.
- 3:1 para componentes visuais essenciais.

Não dependa exclusivamente de cores.

Não declare conformidade integral com WCAG sem avaliação específica.

### Áreas de interação

Utilize como meta pelo menos 48 × 48 pixels lógicos para controles importantes.

O tamanho visual do ícone pode ser menor, desde que a área de interação seja suficiente.

Revise especialmente `.wa-send`, que atualmente possui dimensões reduzidas nas ilustrações estáticas.

Não reutilize essas dimensões diretamente em botões reais do simulador.

### Semântica e acessibilidade

- Utilize HTML semântico.
- Preserve nomes acessíveis para botões.
- Mantenha foco visível.
- Preserve a navegação por teclado.
- Utilize `aria-live` adequadamente.
- Evite elementos interativos ocultos de tecnologias assistivas.
- Preserve o gerenciamento de foco existente.
- Mantenha português brasileiro nos textos e na configuração de idioma.

### Responsividade

Teste larguras de tela como:

- 320 px.
- 360 px.
- 390 px.
- 412 px.
- 768 px.

Teste também com texto ampliado.

A aplicação possui `.app-shell` com largura máxima de 32rem e tratamento específico para `.tutorial-shell`.

Preserve a organização geral.

Adapte as simulações a telas pequenas sem criar uma moldura de celular excessivamente estreita dentro de outra interface.

Não utilize uma interface simulada que se torne ilegível em smartphones reais.

Permita rolagem vertical quando necessária.

Garanta que os controles inferiores não cubram o conteúdo.

Considere as áreas seguras do dispositivo.

## 17. Princípios de IHC

Todas as alterações devem ser orientadas pelos conceitos abaixo.

### Don Norman

- Affordances.
- Significantes.
- Feedback.
- Mapeamento.
- Restrições.
- Modelo conceitual.

### Heurísticas de Nielsen

- Visibilidade do estado do sistema.
- Correspondência com o mundo real.
- Controle e liberdade do usuário.
- Consistência e padronização.
- Prevenção de erros.
- Reconhecimento em vez de memorização.
- Flexibilidade e eficiência.
- Estética e design minimalista.
- Reconhecimento e recuperação de erros.
- Ajuda e documentação.

### Outros princípios

- Lei de Fitts.
- Lei de Hick-Hyman.
- Gestalt: proximidade, similaridade e região comum.
- Redução da carga cognitiva.
- Divulgação progressiva de informações.
- Design inclusivo.
- Aprendizagem por experimentação.
- Design centrado no usuário.

Aplique esses princípios nas decisões práticas.

Não inclua terminologia acadêmica desnecessária nas telas destinadas aos usuários finais.

## 18. Restrições técnicas

O projeto deverá continuar sendo um protótipo acadêmico funcional.

Não implemente:

- Backend desnecessário.
- Cadastro.
- Autenticação.
- Banco de dados remoto.
- Integrações reais com WhatsApp.
- Envio externo de mensagens.
- Gravação real de áudio.
- Acesso aos contatos.
- Acesso à câmera.
- Operações financeiras.
- Coleta de informações pessoais.
- Serviços de análise comportamental.
- Publicidade.
- Funcionalidades comerciais.

Utilize dados fictícios e estado local.

Não adicione dependências sem necessidade.

Preserve a compatibilidade com TypeScript em modo estrito.

Evite utilizar `any` desnecessariamente.

Preserve o funcionamento do ambiente Figma Make.

Não modifique os plugins internos de `vite.config.ts` sem uma necessidade demonstrável.

Não remova funcionalidades que já estavam funcionando.

## 19. Ordem de implementação

### Fase 1 — Correções essenciais

1. Clareza do modelo conceitual.
2. Ajuda geral.
3. Rótulos instrucionais.
4. Destaque do botão Início.
5. Proteção do progresso.
6. Navegação da tela de conclusão.
7. Feedback visual de áudio.
8. Estado explícito da ampliação de texto.

Verifique os fluxos existentes antes de continuar.

### Fase 2 — Refinamento educacional

1. Maior visibilidade das tarefas.
2. Ilustrações mais representativas.
3. Dicas auxiliares.
4. Microinterações nas ilustrações.
5. Indicadores de progresso interativos.
6. Melhorias de responsividade.

Verifique novamente as funcionalidades existentes.

### Fase 3 — Simulador de áudio

1. Seleção do modo de aprendizagem.
2. Introdução à simulação.
3. Lista de conversas fictícias.
4. Interface de conversa.
5. Controle interativo de microfone.
6. Cronômetro simulado.
7. Feedback contextual.
8. Simulação de envio.
9. Reinicialização da prática.
10. Conclusão.

Priorize um fluxo completo e estável.

### Fase 4 — Expansão opcional

Somente após concluir as fases anteriores:

- Simulação de mensagens.
- Outras pequenas interações educativas.

Não implemente simuladores completos de todos os aplicativos nesta etapa.

## 20. Critérios de aceitação

Verifique os seguintes comportamentos antes de considerar a atualização concluída.

### Navegação

- [ ] A finalidade do aplicativo está clara na tela inicial.
- [ ] A ajuda geral funciona.
- [ ] Todos os módulos existentes continuam acessíveis.
- [ ] Todas as tarefas existentes continuam disponíveis.
- [ ] Os títulos comunicam a finalidade educacional.
- [ ] O botão Início possui destaque suficiente.
- [ ] O usuário consegue retornar ao início após concluir uma atividade.
- [ ] Os controles de retorno possuem consequências previsíveis.
- [ ] O cancelamento de uma confirmação preserva o progresso.
- [ ] O abandono confirmado leva ao destino correto.

### Tutoriais

- [ ] O usuário consegue avançar e retornar.
- [ ] As instruções permanecem compreensíveis.
- [ ] As ilustrações ajudam a identificar os elementos.
- [ ] As dicas auxiliares são contextualizadas.
- [ ] Os controles interativos respondem às ações.
- [ ] A navegação entre etapas não apresenta inconsistências.
- [ ] É possível repetir um tutorial.

### Acessibilidade

- [ ] O áudio possui feedback visual perceptível.
- [ ] O áudio anterior é interrompido ao navegar.
- [ ] Falhas de áudio não bloqueiam a aprendizagem.
- [ ] O tamanho do texto pode ser ampliado e reduzido.
- [ ] O texto ampliado não causa sobreposições.
- [ ] Os controles possuem nomes acessíveis.
- [ ] O foco permanece perceptível.
- [ ] A interface funciona em telas pequenas.

### Simulação

- [ ] A simulação está permanentemente identificada.
- [ ] O usuário consegue selecionar uma conversa fictícia.
- [ ] O microfone responde à interação.
- [ ] O gesto de manter pressionado possui feedback.
- [ ] O cronômetro inicia e termina corretamente.
- [ ] Um toque rápido apresenta orientação adequada.
- [ ] O cancelamento não deixa a gravação ativa.
- [ ] O áudio fictício é exibido após a ação correta.
- [ ] Nenhum áudio real é gravado.
- [ ] Nenhuma mensagem real é enviada.
- [ ] Nenhuma informação pessoal é solicitada.
- [ ] É possível repetir a prática.
- [ ] É possível sair da simulação com segurança.
- [ ] O estado é reinicializado corretamente.
- [ ] Não há botões que apenas aparentam funcionar.

### Verificação técnica

- [ ] O projeto compila.
- [ ] Não existem erros relevantes no console.
- [ ] Não existem imports inválidos.
- [ ] Os tipos TypeScript são coerentes.
- [ ] O servidor de desenvolvimento continua funcionando.
- [ ] As alterações não quebram os fluxos anteriores.

Execute as verificações disponíveis no ambiente.

Utilize `pnpm build` para verificar a compilação.

Quando possível, utilize `pnpm exec tsc --noEmit` para verificar os tipos, observando eventuais limitações preexistentes do ambiente.

Não declare que executou testes que não foram realizados.

## 21. Documentação das modificações

Ao finalizar, apresente um resumo contendo:

- Problema identificado.
- Modificação implementada.
- Arquivo ou componente alterado.
- Tela afetada.
- Requisito de usabilidade beneficiado.
- Comportamento esperado.
- Verificação realizada.
- Limitações restantes.

Organize os resultados em três categorias:

1. Melhorias efetivamente implementadas.
2. Provas de conceito ou implementações parciais.
3. Recomendações para desenvolvimento futuro.

Identifique as principais telas modificadas, facilitando a obtenção das capturas para o relatório acadêmico.

Não declare que as alterações resolveram definitivamente os problemas de usabilidade.

Os benefícios esperados ainda precisam ser confirmados em avaliações posteriores.

Não utilize o SUS de 80,63 como resultado da versão refinada, pois a pontuação pertence à versão anteriormente avaliada.

## 22. Resultado esperado

Entregar uma versão refinada e funcional do Decifrando o Celular, preservando o trabalho existente e demonstrando a evolução do projeto a partir das avaliações.

A aplicação deverá ser:

- Mais clara.
- Mais acessível.
- Mais previsível.
- Mais interativa.
- Menos dependente de textos extensos.
- Mais adequada às expectativas observadas nos usuários.

A principal evolução conceitual será a transição de um guia predominantemente instrucional para uma experiência que combine orientação e prática segura.

Não transforme o projeto em um produto comercial completo.

O foco continua sendo a qualidade da interação humano-computador e a demonstração de um processo de design iterativo fundamentado em evidências.

Implemente as alterações diretamente no projeto existente, priorize os fluxos essenciais e verifique o funcionamento antes de concluir.
PROMPT
