import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Gamepad2,
  House,
  LayoutGrid,
  List,
  RotateCcw,
  Smartphone,
  Square,
  Type,
  Volume2,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import StepVisual from "./StepVisual";
import { apps } from "./tutorials";
import type { LearningApp } from "./tutorials";

type AppSelection = { app: LearningApp; origin: "home" | "apps" };
type LeaveDestination = { screen: "home" | "closed" } | ({ screen: "tasks" } & AppSelection);
type View =
  | LeaveDestination
  | { screen: "help" | "apps" }
  | {
      screen: "tutorial" | "finish";
      app: LearningApp;
      origin: "home" | "apps";
      taskIndex: number;
      stepIndex: number;
      visited: number[];
    };

type AudioState = "idle" | "loading" | "playing";
const textSizeKey = "decifrando-celular:large-text";
const homeDescription =
  "Aprenda a usar os aplicativos do seu celular com orientações simples e atividades práticas.";
const guideSteps = [
  { icon: Smartphone, text: "Escolha um aplicativo." },
  { icon: List, text: "Escolha o que deseja aprender." },
  { icon: BookOpen, text: "Siga as instruções." },
  { icon: Gamepad2, text: "Pratique em uma simulação, quando disponível." },
  { icon: RotateCcw, text: "Repita quantas vezes precisar." },
];
const guideNote =
  "Os tutoriais mostram como fazer. Na simulação, você pode praticar sem alterar nada no seu celular.";
const leaveCopy = {
  home: { title: "Quer voltar ao início?", action: "Voltar ao início" },
  tasks: { title: "Quer voltar às tarefas?", action: "Voltar às tarefas" },
  closed: { title: "Quer sair do aplicativo?", action: "Sair do aplicativo" },
};

function readTextPreference() {
  try {
    return window.localStorage.getItem(textSizeKey) === "true";
  } catch {
    return false;
  }
}

export default function App() {
  const [view, setView] = useState<View>({ screen: "home" });
  const previousView = useRef(view);
  const [largeText, setLargeText] = useState(readTextPreference);
  const [audio, setAudio] = useState<AudioState>("idle");
  const [heard, setHeard] = useState(false);
  const [notice, setNotice] = useState("");
  const [pendingLeave, setPendingLeave] = useState<LeaveDestination | null>(null);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const exitDialog = useRef<HTMLDialogElement>(null);
  const safeExitChoice = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const pageBody = useRef<HTMLDivElement>(null);
  const { screen } = view;
  const app = "app" in view ? view.app : null;
  const task = "taskIndex" in view ? view.app.tasks[view.taskIndex] : null;
  const stepIndex = "stepIndex" in view ? view.stepIndex : 0;
  const step = task?.steps[stepIndex];
  const progress = task ? `Passo ${stepIndex + 1} de ${task.steps.length}` : "";
  const hasProgress = screen === "tutorial" && view.visited.length > 1;
  const leave = pendingLeave && leaveCopy[pendingLeave.screen];
  const title =
    screen === "home"
      ? "O que você quer aprender?"
      : screen === "apps"
        ? "Outros aplicativos"
        : screen === "tasks"
          ? "O que você quer aprender?"
          : screen === "tutorial"
            ? (step?.title ?? "")
            : screen === "finish"
              ? "Fim do tutorial"
              : screen === "help"
                ? "Como usar este guia"
                : "Sessão encerrada";
  const practice =
    task?.practice ??
    `Quando quiser praticar, abra ${app?.id === "configuracoes" ? "as Configurações do Android" : `o aplicativo ${app?.id === "google" ? "Google" : app?.name}`} no celular e siga os passos com calma.`;
  const audioLabel =
    audio !== "idle"
      ? "Parar áudio"
      : screen === "tutorial"
        ? heard
          ? "Ouvir novamente"
          : "Ouvir instrução"
        : "Ouvir tela";

  const stopAudio = useCallback(() => {
    utterance.current = null;
    window.speechSynthesis?.cancel();
    setAudio("idle");
  }, []);

  useEffect(() => {
    if (previousView.current === view) return;
    previousView.current = view;
    stopAudio();
    setHeard(false);
    setNotice("");
    window.scrollTo(0, 0);
    pageBody.current?.scrollTo(0, 0);
    heading.current?.focus();
  }, [view, stopAudio]);

  useEffect(() => {
    if (!pendingLeave) return;
    exitDialog.current?.showModal();
    safeExitChoice.current?.focus({ preventScroll: true });
  }, [pendingLeave]);

  useEffect(() => {
    try {
      window.localStorage.setItem(textSizeKey, String(largeText));
    } catch {
      // The text setting still works for the open session.
    }
  }, [largeText]);

  useEffect(
    () => () => {
      utterance.current = null;
      window.speechSynthesis?.cancel();
    },
    [],
  );

  function read(text: string) {
    const engine = window.speechSynthesis;
    stopAudio();
    setNotice("");
    if (!engine || !("SpeechSynthesisUtterance" in window)) {
      setNotice(
        "A leitura em voz alta não está disponível neste navegador. Você pode continuar pelo texto.",
      );
      return;
    }
    const voice = new SpeechSynthesisUtterance(text);
    const brazilianVoice = engine
      .getVoices()
      .find((candidate) => /^pt[-_]br$/i.test(candidate.lang));
    if (brazilianVoice) voice.voice = brazilianVoice;
    voice.lang = "pt-BR";
    voice.rate = 0.85;
    voice.onstart = () => {
      if (utterance.current === voice) {
        setAudio("playing");
        setHeard(true);
      }
    };
    voice.onend = () => {
      if (utterance.current !== voice) return;
      utterance.current = null;
      setAudio("idle");
    };
    voice.onerror = () => {
      if (utterance.current !== voice) return;
      utterance.current = null;
      setAudio("idle");
      setNotice("Não foi possível ler em voz alta. Você pode tentar de novo ou seguir pelo texto.");
    };
    utterance.current = voice;
    setAudio("loading");
    engine.speak(voice);
  }

  function readScreen() {
    if (screen === "tutorial" && step) {
      const reference =
        typeof step.visual === "object"
          ? `Onde procurar: ${step.visual.location}. ${step.target}.`
          : `Na ilustração: ${step.target}.`;
      read(
        `Tutorial passo a passo. ${progress}. ${step.title}. ${step.text} ${reference} ${step.note ? `Dica: ${step.note}` : ""}`,
      );
      return;
    }
    const content =
      screen === "home"
        ? `${homeDescription} Escolha WhatsApp, Telefone, Internet ou Outros aplicativos. Para saber como começar, abra Como usar este guia.`
        : screen === "apps"
          ? "Escolha Configurações, Instagram, TikTok ou Banco e Pix. Você também pode abrir a lista dos aplicativos da tela inicial."
          : screen === "tasks"
            ? `${app?.name}. ${app?.tasks.map((t) => t.name).join(". ")}.`
            : screen === "finish"
              ? `${task?.name}. ${practice} Você pode repetir o tutorial, voltar às tarefas ou ao início.`
              : screen === "help"
                ? `${guideSteps.map(({ text }) => text).join(" ")} ${guideNote}`
                : "Toque em Abrir novamente para voltar à tela inicial.";
    read(`${title} ${content}`);
  }

  function tasks() {
    if ("app" in view) requestLeave({ screen: "tasks", app: view.app, origin: view.origin });
  }

  function goHome() {
    requestLeave({ screen: "home" });
  }

  function choose(selected: LearningApp, origin: "home" | "apps") {
    setView({ screen: "tasks", app: selected, origin });
  }

  function requestLeave(destination: LeaveDestination) {
    if (!hasProgress && destination.screen !== "closed") {
      setView(destination);
      return;
    }
    stopAudio();
    setNotice("");
    setPendingLeave(destination);
  }

  function goToStep(index: number) {
    if (screen !== "tutorial" || index === stepIndex) return;
    setView({
      ...view,
      stepIndex: index,
      visited: view.visited.includes(index) ? view.visited : [...view.visited, index],
    });
  }

  const taskList = () =>
    app &&
    screen === "tasks" && (
      <ul className="option-list">
        {app.tasks.map((item, index) => (
          <li key={item.name}>
            <Option
              label={item.name}
              icon={item.icon}
              onClick={() =>
                setView({
                  ...view,
                  screen: "tutorial",
                  taskIndex: index,
                  stepIndex: 0,
                  visited: [0],
                })
              }
            />
          </li>
        ))}
      </ul>
    );
  const appList = (items: LearningApp[], origin: "home" | "apps") =>
    items.map((item) => (
      <li key={item.id}>
        <Option
          label={item.name}
          subtitle={item.subtitle}
          app={item}
          onClick={() => choose(item, origin)}
        />
      </li>
    ));

  const readingControls = (
    <div className="reading-controls">
      <div className="access-tools" role="group" aria-label="Opções de leitura">
        <button
          type="button"
          className={`button button-audio${audio !== "idle" ? " is-speaking" : ""}`}
          onClick={audio === "idle" ? readScreen : stopAudio}
        >
          {audio === "idle" ? (
            <Volume2 size={22} aria-hidden="true" />
          ) : (
            <Square size={18} aria-hidden="true" />
          )}
          {audioLabel}
        </button>
        <button
          type="button"
          className="button button-text"
          aria-pressed={largeText}
          onClick={() => setLargeText((value) => !value)}
        >
          {largeText ? (
            <Check size={21} aria-hidden="true" />
          ) : (
            <Type size={21} aria-hidden="true" />
          )}
          {largeText ? "Texto aumentado — ativo" : "Aumentar texto"}
        </button>
      </div>
      {largeText && (
        <p className="text-size-hint">Toque novamente para voltar ao tamanho padrão.</p>
      )}
      <div role="status" aria-live="polite" aria-atomic="true">
        {(notice || audio !== "idle") && (
          <p className={`feedback${notice ? " feedback-error" : ""}`}>
            {!notice && <AudioLines size={21} aria-hidden="true" />}
            {notice ||
              (audio === "loading" ? "Preparando a leitura..." : "Lendo a instrução em voz alta")}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div
      className={`app-shell${screen === "tutorial" ? " tutorial-shell" : ""}${largeText ? " text-enlarged" : ""}`}
    >
      <div ref={pageBody} className="app-body">
        <header className="app-header">
          <div className="brand">
            <span className="brand-mark">
              <Smartphone size={25} aria-hidden="true" />
            </span>
            <span>
              Decifrando
              <br />o Celular
            </span>
          </div>
          {screen !== "closed" && (
            <button
              type="button"
              className="button button-exit"
              onClick={() => requestLeave({ screen: "closed" })}
            >
              <X size={22} aria-hidden="true" />
              Sair
            </button>
          )}
        </header>

        <main className="content">
          {screen !== "home" && screen !== "closed" && (
            <nav className="page-navigation" aria-label="Navegação entre telas">
              <button type="button" className="button button-home" onClick={goHome}>
                <House size={21} aria-hidden="true" />
                Início
              </button>
              {screen === "tutorial" && (
                <button type="button" className="button button-back" onClick={tasks}>
                  <List size={22} aria-hidden="true" />
                  Voltar às tarefas
                </button>
              )}
              {screen === "finish" && (
                <button
                  type="button"
                  className="button button-back"
                  onClick={() => setView({ ...view, screen: "tutorial" })}
                >
                  <ArrowLeft size={22} aria-hidden="true" />
                  Voltar ao tutorial
                </button>
              )}
              {screen === "tasks" && view.origin === "apps" && (
                <button
                  type="button"
                  className="button button-back"
                  onClick={() => setView({ screen: "apps" })}
                >
                  <ArrowLeft size={22} aria-hidden="true" />
                  Voltar aos aplicativos
                </button>
              )}
            </nav>
          )}

          <div className="intro">
            {screen === "tasks" && app && (
              <p className="section-label">
                <AppMark app={app} compact />
                {app.name}
              </p>
            )}
            {screen === "tutorial" && task && (
              <div id="instruction-context">
                <div id="instruction-description">
                  <p className="tutorial-label">Tutorial passo a passo</p>
                  <p className="section-label">
                    {app?.name} <span aria-hidden="true">/</span> {task.name}
                  </p>
                  <p className="progress-summary">{progress}</p>
                </div>
                <div className="progress">
                  <nav className="progress-track" aria-label="Escolher um passo do tutorial">
                    {task.steps.map((item, i) => {
                      const current = i === stepIndex;
                      const visited = view.visited.includes(i);
                      return (
                        <button
                          type="button"
                          key={item.title}
                          aria-current={current ? "step" : undefined}
                          aria-label={`Passo ${i + 1}: ${item.title}${!current ? (visited ? " (visitado)" : " (a visitar)") : ""}`}
                          data-visited={visited}
                          onClick={() => goToStep(i)}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </nav>
                  <p className="progress-key">Atual: preenchido. A visitar: borda tracejada.</p>
                </div>
              </div>
            )}
            {screen === "finish" && (
              <span className="completion-mark">
                <Check size={32} aria-hidden="true" />
              </span>
            )}
            <h1
              ref={heading}
              tabIndex={-1}
              aria-describedby={screen === "tutorial" ? "instruction-description" : undefined}
            >
              {title}
            </h1>
            {screen === "home" && <p>{homeDescription}</p>}
            {screen === "apps" && <p>Escolha um aplicativo para aprender.</p>}
            {screen === "tasks" && <p>Escolha uma tarefa para ver o passo a passo.</p>}
          </div>

          {screen !== "tutorial" && readingControls}

          {screen === "home" && (
            <ul className="option-list">
              {appList(apps.slice(0, 3), "home")}
              <li>
                <Option
                  label="Outros aplicativos"
                  subtitle="Ver mais opções"
                  icon={LayoutGrid}
                  onClick={() => setView({ screen: "apps" })}
                />
              </li>
              <li>
                <Option
                  label="Como usar este guia"
                  subtitle="Veja como aprender e praticar"
                  icon={CircleHelp}
                  onClick={() => setView({ screen: "help" })}
                />
              </li>
            </ul>
          )}

          {screen === "help" && (
            <>
              <ol className="guide-steps" role="list">
                {guideSteps.map(({ icon: Icon, text }, index) => (
                  <li key={text}>
                    <span className="app-mark fallback">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <span>
                      <strong>{index + 1}.</strong> {text}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="guide-note">{guideNote}</p>
            </>
          )}

          {screen === "apps" && (
            <>
              <ul className="option-list">{appList(apps.slice(3), "apps")}</ul>
              <Disclosure label="Aplicativos da tela inicial">
                <ul className="option-list">{appList(apps.slice(0, 3), "apps")}</ul>
              </Disclosure>
            </>
          )}

          {screen === "tasks" && taskList()}

          {screen === "tutorial" && task && step && (
            <>
              <section aria-label="Instrução deste passo" className="instruction">
                <p className={audio === "playing" ? "narrated-instruction" : undefined}>
                  {step.text}
                </p>
                <StepVisual key={stepIndex} step={step} app={view.app} />
                {step.note && (
                  <p className="context-note">
                    <strong>Dica:</strong> {step.note}
                  </p>
                )}
              </section>
              {readingControls}
              <Disclosure key={stepIndex} label="Se a tela estiver diferente">
                <p>
                  A posição dos botões pode mudar conforme o celular ou a versão do aplicativo.
                  Procure pelo nome ou pelo símbolo mostrado neste passo. Se tiver dúvida, volte ao
                  passo anterior e tente novamente.
                </p>
              </Disclosure>
            </>
          )}

          {screen === "finish" && task && (
            <>
              <section className="practice">
                <h2>{task.name}</h2>
                <p>{practice}</p>
              </section>
              <div className="lesson-actions">
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() =>
                    setView({ ...view, screen: "tutorial", stepIndex: 0, visited: [0] })
                  }
                >
                  <RotateCcw size={22} aria-hidden="true" />
                  Repetir tutorial
                </button>
                <button type="button" className="button button-secondary" onClick={tasks}>
                  <List size={22} aria-hidden="true" />
                  Voltar às tarefas
                </button>
                <button type="button" className="button button-home" onClick={goHome}>
                  <House size={22} aria-hidden="true" />
                  Voltar ao início
                </button>
              </div>
            </>
          )}

          {screen === "closed" && (
            <div className="lesson-actions">
              <p>Você pode fechar esta aba ou voltar à tela inicial do protótipo.</p>
              <button type="button" className="button button-primary" onClick={goHome}>
                Abrir novamente
              </button>
            </div>
          )}
        </main>

        {screen === "home" && (
          <footer className="app-footer">
            Projeto acadêmico de IHC · Universidade Federal de Lavras
          </footer>
        )}
      </div>

      {screen === "tutorial" && task && (
        <nav className="step-buttons" aria-label="Navegação entre passos">
          {stepIndex > 0 && (
            <button
              type="button"
              className="button button-secondary"
              onClick={() => goToStep(stepIndex - 1)}
            >
              <ArrowLeft size={22} aria-hidden="true" />
              <span>Passo anterior</span>
            </button>
          )}
          <button
            type="button"
            className="button button-primary"
            onClick={() => {
              if (stepIndex + 1 < task.steps.length) goToStep(stepIndex + 1);
              else setView({ ...view, screen: "finish" });
            }}
          >
            <span>{stepIndex + 1 < task.steps.length ? "Próximo passo" : "Concluir tutorial"}</span>
            {stepIndex + 1 < task.steps.length ? (
              <ArrowRight size={22} aria-hidden="true" />
            ) : (
              <Check size={22} aria-hidden="true" />
            )}
          </button>
        </nav>
      )}

      <dialog
        ref={exitDialog}
        className="exit-dialog"
        aria-labelledby="exit-title"
        aria-describedby="exit-description"
        onClose={() => setPendingLeave(null)}
      >
        <h2 id="exit-title">{leave?.title}</h2>
        <p id="exit-description">
          {hasProgress
            ? "Sua atividade atual será encerrada se você confirmar. Para ficar onde está, escolha Continuar aprendendo."
            : "Sair encerra a sessão deste protótipo. O navegador continua aberto."}
        </p>
        <div className="lesson-actions">
          <button
            type="button"
            ref={safeExitChoice}
            className="button button-primary"
            onClick={() => exitDialog.current?.close()}
          >
            Continuar aprendendo
          </button>
          <button
            type="button"
            className={`button ${pendingLeave?.screen === "closed" ? "button-exit" : "button-secondary"}`}
            onClick={() => {
              exitDialog.current?.close();
              if (pendingLeave) setView(pendingLeave);
            }}
          >
            {leave?.action}
          </button>
        </div>
      </dialog>
    </div>
  );
}

function AppMark({ app, compact = false }: { app: LearningApp; compact?: boolean }) {
  const Mark = app.mark;
  return (
    <span
      className={`app-mark${compact ? " compact" : ""}`}
      style={{ color: app.color, background: app.tint }}
    >
      {typeof Mark === "string" ? (
        <img alt="" src={Mark} width={28} height={28} />
      ) : (
        <Mark size={28} aria-hidden="true" />
      )}
    </span>
  );
}

function Option({
  label,
  subtitle,
  app,
  icon: Icon,
  onClick,
}: {
  label: string;
  subtitle?: string;
  app?: LearningApp;
  icon?: LucideIcon;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`option${app || subtitle ? " option-app" : ""}`}
      onClick={onClick}
    >
      {app ? (
        <AppMark app={app} />
      ) : (
        Icon && (
          <span className="app-mark fallback">
            <Icon size={25} aria-hidden="true" />
          </span>
        )
      )}
      <span className="option-copy">
        <span className="option-title">{label}</span>
        {subtitle && <span className="option-subtitle">{subtitle}</span>}
      </span>
      <ChevronRight size={22} aria-hidden="true" />
    </button>
  );
}

function Disclosure({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details className="disclosure">
      <summary>
        {label}
        <ChevronDown size={22} aria-hidden="true" />
      </summary>
      <div className="disclosure-content">{children}</div>
    </details>
  );
}
