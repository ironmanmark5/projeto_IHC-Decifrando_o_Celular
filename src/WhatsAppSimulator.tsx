import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent, MouseEvent, PointerEvent, ReactNode } from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  CircleHelp,
  Gamepad2,
  House,
  List,
  Mic,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { Avatar, VoiceWave } from "./WhatsAppArtwork";
import type { Simulation } from "./tutorials";

type Recording = { kind: "recording"; startedAt: number } & (
  | { method: "gesture"; pointerId: number; startX: number; button: HTMLButtonElement }
  | { method: "alternative" }
);
type Stage =
  | { kind: "conversations" | "locate-mic" | "ready" | "write" | "complete" }
  | Recording
  | { kind: "sent-audio"; duration: number }
  | { kind: "sent-message"; text: string };

const contacts = [
  { name: "Ana", preview: "Oi! Como você está?" },
  { name: "Carlos", preview: "Bom dia!" },
] as const;
const practiceLabel = "Ambiente de prática";
const practiceNotice = "Nenhuma mensagem será enviada de verdade.";
const conversationInstruction = "Toque na conversa de Ana para começar.";
const locateInstruction = "Encontre o botão do microfone ao lado do campo Mensagem.";
const gestureInstruction = "Segure o microfone por um instante. Depois, solte para enviar.";
const micHint = "Procure o botão redondo com o desenho do microfone, à direita de Mensagem.";
const alternativeHint = "Se preferir, use os botões abaixo sem precisar segurar o microfone.";
const shortHold = "Para enviar um áudio, mantenha o botão pressionado por um instante.";
const writeInstruction = "Toque no campo Mensagem e escreva uma frase de teste, como “Olá!”.";
const privacyNote = "Use apenas texto de teste, sem informações pessoais.";
const fieldHint = "Procure o campo Mensagem na parte de baixo da conversa.";
const sendHint = "A seta de envio fica ao lado do campo Mensagem.";
const sendInstruction = "Quando terminar, toque na seta de envio.";
const practiceCopy = {
  "whatsapp-audio": {
    sent: "Você conseguiu enviar um áudio na simulação!",
    notice: "Nenhum áudio foi enviado de verdade.",
    complete: "Agora você já praticou como enviar um áudio pelo WhatsApp.",
  },
  "whatsapp-message": {
    sent: "Você conseguiu enviar uma mensagem na simulação!",
    notice: "Nenhuma mensagem foi enviada de verdade.",
    complete: "Agora você já praticou como enviar uma mensagem pelo WhatsApp.",
  },
};
const minimumHoldMs = 800;
const cancelDistance = 52;

function formatDuration(ms: number) {
  const seconds = Math.floor(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function releasePointer(recording: Recording) {
  if (recording.method === "gesture" && recording.button.hasPointerCapture(recording.pointerId)) {
    recording.button.releasePointerCapture(recording.pointerId);
  }
}

export default function WhatsAppSimulator({
  simulation,
  onProgressChange,
  onStepChange,
  onTasks,
  onHome,
  renderReadingControls,
  reading,
}: {
  simulation: Simulation;
  onProgressChange: (inProgress: boolean) => void;
  onStepChange: () => void;
  onTasks: () => void;
  onHome: () => void;
  renderReadingControls: (narration: string) => ReactNode;
  reading: boolean;
}) {
  const [stage, setStage] = useState<Stage>({ kind: "conversations" });
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [draft, setDraft] = useState("");
  // Pointer events can arrive before React renders the next stage. This ref owns
  // the active grab so releasing or cancelling it can only happen once.
  const activeRecording = useRef<Recording | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const mic = useRef<HTMLButtonElement>(null);
  const alternative = useRef<HTMLButtonElement>(null);
  const choosing = stage.kind === "conversations";
  const complete = stage.kind === "complete";
  const hasDraft = draft.trim().length > 0;
  const inProgress = !complete && (!choosing || hasDraft);
  const recording = stage.kind === "recording" ? stage : null;
  const sent = stage.kind === "sent-audio" || stage.kind === "sent-message" ? stage : null;
  const locating = stage.kind === "locate-mic";
  const ready = stage.kind === "ready";
  const writing = stage.kind === "write";
  const inChat = !choosing && !complete && !sent;
  const copy = practiceCopy[simulation];
  const hint = writing ? (hasDraft ? sendHint : fieldHint) : micHint;
  const title = choosing
    ? "Escolha uma conversa"
    : complete
      ? "Prática concluída"
      : sent
        ? copy.sent
        : "Conversa com Ana";
  const instruction = choosing
    ? conversationInstruction
    : complete
      ? copy.complete
      : sent
        ? copy.notice
        : writing
          ? writeInstruction
          : locating
            ? locateInstruction
            : gestureInstruction;
  const recordingStatus = recording
    ? `Gravação simulada${recording.method === "alternative" ? " por botões" : ""}. Sua voz não está sendo gravada.`
    : "";
  const narration = [
    `${practiceLabel}.`,
    `${title}.`,
    instruction,
    sent || complete ? "" : practiceNotice,
    writing ? `${privacyNote} ${sendInstruction}` : "",
    showHint && !recording ? hint : "",
    recordingStatus || feedback,
    locating ? "Toque no microfone para identificá-lo." : "",
    ready ? alternativeHint : "",
    sent ? "Toque em Concluir prática." : "",
    complete ? "Você pode praticar novamente, voltar às tarefas ou ao início." : "",
  ]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    onProgressChange(inProgress);
  }, [inProgress, onProgressChange]);

  useEffect(() => {
    onStepChange();
  }, [stage.kind, onStepChange]);

  useEffect(() => {
    heading.current?.focus();
  }, [title]);

  useEffect(() => {
    if (!recording) return;
    const timer = window.setInterval(() => {
      setElapsed(performance.now() - recording.startedAt);
    }, 200);
    return () => window.clearInterval(timer);
  }, [recording]);

  const cancelRecording = useCallback((moveFocus = false) => {
    const active = activeRecording.current;
    if (!active) return;
    activeRecording.current = null;
    releasePointer(active);
    setStage({ kind: "ready" });
    setFeedback("Gravação cancelada. Você pode tentar novamente.");
    if (moveFocus) (active.method === "alternative" ? alternative : mic).current?.focus();
  }, []);

  useEffect(() => {
    function interrupt() {
      cancelRecording();
    }
    function onVisibilityChange() {
      if (document.hidden) interrupt();
    }
    window.addEventListener("blur", interrupt);
    window.addEventListener("pagehide", interrupt);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("blur", interrupt);
      window.removeEventListener("pagehide", interrupt);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [cancelRecording]);

  function chooseConversation(name: (typeof contacts)[number]["name"]) {
    if (name !== "Ana") {
      setFeedback("Nesta atividade, procure a conversa de Ana. Você pode tentar de novo.");
      return;
    }
    setFeedback("");
    setStage({ kind: simulation === "whatsapp-message" ? "write" : "locate-mic" });
  }

  function showConversations() {
    setFeedback("");
    setShowHint(false);
    setStage({ kind: "conversations" });
  }

  function resetPractice() {
    setDraft("");
    showConversations();
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!writing) return;
    if (!hasDraft) {
      setFeedback("Escreva uma mensagem de teste antes de enviar.");
      return;
    }
    setShowHint(false);
    setFeedback("");
    setStage({ kind: "sent-message", text: draft.trim() });
    setDraft("");
  }

  function identifyMic(event: MouseEvent<HTMLButtonElement>) {
    if (locating) {
      setStage({ kind: "ready" });
      setFeedback("Você encontrou o microfone.");
    } else if (ready && event.detail === 0) {
      setFeedback(alternativeHint);
    }
  }

  function startRecording(active: Recording) {
    activeRecording.current = active;
    setElapsed(0);
    setFeedback("");
    setStage(active);
  }

  function finishRecording(active: Recording) {
    activeRecording.current = null;
    releasePointer(active);
    const duration = performance.now() - active.startedAt;
    if (active.method === "gesture" && duration < minimumHoldMs) {
      setStage({ kind: "ready" });
      setFeedback(shortHold);
      return;
    }
    setShowHint(false);
    setStage({ kind: "sent-audio", duration: Math.max(1000, duration) });
  }

  function holdMic(event: PointerEvent<HTMLButtonElement>) {
    if (!ready || activeRecording.current || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    const button = event.currentTarget;
    button.focus({ preventScroll: true });
    button.setPointerCapture(event.pointerId);
    startRecording({
      kind: "recording",
      method: "gesture",
      pointerId: event.pointerId,
      startX: event.clientX,
      button,
      startedAt: performance.now(),
    });
  }

  function releaseMic(event: PointerEvent<HTMLButtonElement>) {
    const active = activeRecording.current;
    if (active?.method === "gesture" && active.pointerId === event.pointerId)
      finishRecording(active);
  }

  function cancelMic(event: PointerEvent<HTMLButtonElement>) {
    const active = activeRecording.current;
    if (active?.method === "gesture" && active.pointerId === event.pointerId) cancelRecording();
  }

  function slideMic(event: PointerEvent<HTMLButtonElement>) {
    const active = activeRecording.current;
    if (
      active?.method === "gesture" &&
      active.pointerId === event.pointerId &&
      active.startX - event.clientX >= cancelDistance
    )
      cancelRecording();
  }

  function toggleAlternative() {
    const active = activeRecording.current;
    if (active?.method === "alternative") finishRecording(active);
    else if (ready && !active)
      startRecording({ kind: "recording", method: "alternative", startedAt: performance.now() });
  }

  return (
    <div className="simulator">
      <div className="intro">
        <p className="simulation-badge" id="practice-label">
          <Gamepad2 size={22} aria-hidden="true" />
          {practiceLabel}
        </p>
        <h1 ref={heading} tabIndex={-1} aria-describedby="practice-label">
          {title}
        </h1>
        {!sent && !complete && <p>{practiceNotice}</p>}
        <p className={`simulation-instruction${reading ? " narrated-instruction" : ""}`}>
          {instruction}
        </p>
        {writing && <p id="message-privacy">{privacyNote}</p>}
      </div>

      {choosing && (
        <section className="wa-example sim-phone" aria-label="Conversas fictícias do WhatsApp">
          <div className="wa-top">
            <strong>WhatsApp</strong> Contatos de teste
          </div>
          <ul className="sim-threads" role="list">
            {contacts.map((contact) => (
              <li key={contact.name}>
                <button
                  type="button"
                  className="wa-thread"
                  onClick={() => chooseConversation(contact.name)}
                >
                  <Avatar />
                  <span>
                    <strong>{contact.name}</strong>
                    <small>{contact.preview}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(inChat || sent) && (
        <section className="wa-example sim-phone" aria-label="Conversa de teste com Ana">
          <div className="wa-top">
            <Avatar />
            <strong>Ana</strong> Contato de teste
          </div>
          <div className="wa-chat">
            <p className="wa-bubble">{contacts[0].preview}</p>
            {sent?.kind === "sent-audio" && (
              <div className="wa-bubble wa-voice sim-sent">
                <Mic size={20} aria-hidden="true" />
                <VoiceWave duration={formatDuration(sent.duration)} />
                <CheckCheck size={20} aria-hidden="true" />
                <span>Áudio simulado enviado</span>
              </div>
            )}
            {sent?.kind === "sent-message" && (
              <div className="wa-bubble wa-voice sim-sent">
                <p className="sim-message-text">{sent.text}</p>
                <span>
                  <CheckCheck size={20} aria-hidden="true" />
                  Mensagem simulada enviada
                </span>
              </div>
            )}
          </div>
          {writing && (
            <form className="wa-compose" onSubmit={sendMessage}>
              <label htmlFor="practice-message" className="sr-only">
                Mensagem de teste
              </label>
              <input
                id="practice-message"
                type="text"
                className={`wa-field sim-message-input${showHint && !hasDraft ? " target-outline" : ""}`}
                placeholder="Mensagem"
                aria-describedby="message-privacy"
                autoComplete="off"
                value={draft}
                onChange={(event) => {
                  setDraft(event.target.value);
                  setFeedback("");
                }}
              />
              <button
                type="submit"
                className={`wa-send${showHint && hasDraft ? " target-outline" : ""}`}
                aria-label="Enviar mensagem simulada"
              >
                <Send size={22} aria-hidden="true" />
              </button>
            </form>
          )}
          {inChat && !writing && (
            <div className="wa-compose">
              {recording ? (
                <span className="wa-field sim-timer" role="timer" aria-label="Duração simulada">
                  {formatDuration(elapsed)}
                </span>
              ) : (
                <span className="wa-field">Mensagem</span>
              )}
              <button
                type="button"
                ref={mic}
                className={`wa-send sim-mic${showHint && !recording ? " target-outline" : ""}`}
                aria-label="Microfone"
                aria-disabled={recording?.method === "alternative" || undefined}
                data-recording={Boolean(recording)}
                onClick={identifyMic}
                onPointerDown={holdMic}
                onPointerUp={releaseMic}
                onPointerCancel={cancelMic}
                onLostPointerCapture={cancelMic}
                onPointerMove={slideMic}
                onContextMenu={(event) => event.preventDefault()}
              >
                <Mic size={24} aria-hidden="true" />
              </button>
            </div>
          )}
          <div role="status" className="sim-recording-status">
            {recording && <p>{recordingStatus}</p>}
          </div>
          {recording?.method === "gesture" && <p>Deslize para a esquerda para cancelar.</p>}
        </section>
      )}

      <p className="sim-feedback" role="status" aria-live="polite">
        {feedback}
      </p>

      {inChat && (
        <div className="sim-actions lesson-actions">
          {locating && <p>Toque no microfone para identificá-lo.</p>}
          {writing && <p>{sendInstruction}</p>}
          {!recording && (
            <>
              <button
                type="button"
                className="button button-secondary"
                aria-expanded={showHint}
                aria-controls="practice-hint"
                onClick={() => setShowHint(!showHint)}
              >
                <CircleHelp size={22} aria-hidden="true" />
                {showHint ? "Ocultar dica" : "Mostrar dica"}
              </button>
              <p id="practice-hint" className="context-note" hidden={!showHint}>
                <strong>Dica:</strong> {hint}
              </p>
            </>
          )}
          {(ready || recording) && (
            <>
              {ready && <p>{alternativeHint}</p>}
              {recording?.method !== "gesture" && (
                <button
                  type="button"
                  ref={alternative}
                  className="button button-secondary"
                  onClick={toggleAlternative}
                >
                  {recording ? "Finalizar gravação simulada" : "Simular gravação"}
                </button>
              )}
            </>
          )}
          {recording ? (
            <button
              type="button"
              className="button button-secondary"
              onClick={() => cancelRecording(true)}
            >
              <X size={22} aria-hidden="true" /> Cancelar gravação
            </button>
          ) : (
            <button type="button" className="button button-back" onClick={showConversations}>
              <ArrowLeft size={22} aria-hidden="true" /> Voltar às conversas
            </button>
          )}
        </div>
      )}

      {renderReadingControls(narration)}

      {sent && (
        <button
          type="button"
          className="button button-primary sim-confirm"
          onClick={() => setStage({ kind: "complete" })}
        >
          <Check size={22} aria-hidden="true" /> Concluir prática
        </button>
      )}
      {complete && (
        <div className="lesson-actions">
          <button type="button" className="button button-primary" onClick={resetPractice}>
            <RotateCcw size={22} aria-hidden="true" /> Praticar novamente
          </button>
          <button type="button" className="button button-secondary" onClick={onTasks}>
            <List size={22} aria-hidden="true" /> Voltar às tarefas
          </button>
          <button type="button" className="button button-home" onClick={onHome}>
            <House size={22} aria-hidden="true" /> Voltar ao início
          </button>
        </div>
      )}
    </div>
  );
}
