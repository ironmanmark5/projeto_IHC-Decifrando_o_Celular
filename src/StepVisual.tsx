import {
  ArrowDown,
  ArrowLeft,
  Camera,
  CheckCheck,
  ChevronLeft,
  EllipsisVertical,
  Mic,
  Paperclip,
  Phone,
  Play,
  Search,
  Send,
  Smile,
  Video,
} from "lucide-react";
import { useState } from "react";
import ReferenceExample from "./ReferenceExample";
import VisualChoice from "./VisualChoice";
import { Avatar, VoiceWave } from "./WhatsAppArtwork";
import type { LearningApp, Step } from "./tutorials";

type VisualScene = Exclude<Step["visual"], object> | Extract<Step["visual"], object>["scene"];
type Exercise = { hint: string; success?: string; prompt?: string };

const exercises: Partial<Record<VisualScene, Exercise>> = {
  "chat-list": {
    hint: "Procure o nome Ana na lista de conversas.",
    prompt: "Toque na conversa de Ana.",
  },
  write: {
    hint: "Procure o campo com a palavra Mensagem.",
    success: "É aqui que você escreve a mensagem.",
  },
  mic: { hint: "Procure o botão com o desenho de um microfone." },
  "send-message": { hint: "Procure a seta de envio ao lado de Mensagem." },
  paperclip: {
    hint: "Procure o desenho de um clipe de papel ao lado de Mensagem.",
    success: "No WhatsApp, esse clipe abre o menu de anexos.",
  },
  attachments: {
    hint: "Procure a opção Galeria no menu de anexos.",
    success: "É na Galeria que você escolhe a foto.",
  },
  "photo-preview": {
    hint: "Depois de conferir a foto, procure a seta de envio ao lado do nome Ana.",
    success: "No WhatsApp, essa seta envia a foto para a pessoa escolhida.",
  },
  "search-key": { hint: "Procure a tecla com o desenho de uma lupa." },
  "font-size": { hint: "Procure a barra entre as duas letras A." },
  "dial-call": { hint: "Procure o botão Ligar, com o desenho de um telefone." },
};

export default function StepVisual({ step, app }: { step: Step; app: LearningApp }) {
  const { visual } = step;
  const [answer, setAnswer] = useState<boolean | null>(null);
  const scene = typeof visual === "object" ? visual.scene : visual;
  const exercise = exercises[scene];
  const onAnswer = exercise ? setAnswer : undefined;
  const whatsappThread = typeof visual === "string" && visual !== "google-mark";
  const picksMessageField = visual === "write";
  const picksSend = visual === "send-message";
  const picksComposerButton = visual === "mic" || picksSend;
  const location =
    typeof visual === "object" ? visual.location : "Tela inicial ou lista de apps do Android";

  return (
    <figure className="step-visual">
      <div className="visual-callout">
        <ArrowDown aria-hidden="true" size={20} />
        <strong>{step.target}</strong>
      </div>
      {!whatsappThread && <p className="reference-location">Onde procurar: {location}</p>}
      {exercise && (
        <p className="visual-prompt">
          Experimente na ilustração. {exercise.prompt ?? "Toque no controle indicado."}
        </p>
      )}
      {whatsappThread ? (
        <>
          <div className="wa-example" aria-hidden={exercise ? undefined : true}>
            {visual === "chat-list" ? (
              <>
                <div className="wa-top" aria-hidden="true">
                  <strong>WhatsApp</strong>
                  <Search size={19} />
                  <EllipsisVertical size={20} />
                </div>
                <VisualChoice
                  className="wa-thread target-outline"
                  name="Conversa de Ana"
                  correct
                  onAnswer={onAnswer}
                >
                  <Avatar />
                  <span>
                    <strong>Ana</strong>
                    <small>Oi! Como você está?</small>
                  </span>
                </VisualChoice>
                <VisualChoice className="wa-thread" name="Conversa de Carlos" onAnswer={onAnswer}>
                  <Avatar />
                  <span>
                    <strong>Carlos</strong>
                    <small>Bom dia!</small>
                  </span>
                </VisualChoice>
              </>
            ) : (
              <>
                <div className="wa-top wa-call" aria-hidden="true">
                  <ArrowLeft size={18} />
                  <Avatar />
                  <strong>Ana</strong>
                  <span className={visual === "video-call" ? "target-outline" : ""}>
                    <Video size={20} />
                  </span>
                  <span className={visual === "voice-call" ? "target-outline" : ""}>
                    <Phone size={19} />
                  </span>
                  <EllipsisVertical size={19} />
                </div>
                <div className="wa-chat" aria-hidden="true">
                  <div className="wa-bubble">Oi! Como você está?</div>
                  {visual === "sent-audio" && (
                    <div className="wa-bubble wa-voice target-outline">
                      <Play size={19} fill="currentColor" />
                      <VoiceWave duration="0:04" />
                      <CheckCheck size={18} />
                    </div>
                  )}
                </div>
                {visual !== "voice-call" && visual !== "video-call" && (
                  <div className="wa-compose">
                    {visual === "recording-audio" ? (
                      <div className="wa-field wa-recording">
                        <strong className="wa-timer target-outline">
                          <Mic size={16} />
                          0:03
                        </strong>
                        <span>
                          <ChevronLeft size={16} />
                          Deslize para cancelar
                        </span>
                      </div>
                    ) : visual === "paperclip" ? (
                      <div className="wa-field wa-attachment-field">
                        <VisualChoice
                          name="Campo Mensagem"
                          className="wa-message-choice"
                          onAnswer={onAnswer}
                        >
                          <Smile size={18} aria-hidden="true" />
                          <span>Mensagem</span>
                        </VisualChoice>
                        <VisualChoice
                          name="Clipe de papel"
                          className="wa-clip target-outline"
                          correct
                          onAnswer={onAnswer}
                        >
                          <Paperclip size={22} aria-hidden="true" />
                        </VisualChoice>
                        <Camera size={18} aria-hidden="true" />
                      </div>
                    ) : onAnswer ? (
                      <VisualChoice
                        name="Campo Mensagem"
                        className={`wa-field${picksMessageField ? " target-outline" : ""}`}
                        correct={picksMessageField}
                        onAnswer={onAnswer}
                      >
                        {picksMessageField && <Smile size={18} aria-hidden="true" />}
                        <span>{picksSend ? "Olá!" : "Mensagem"}</span>
                        {picksMessageField && <Paperclip size={18} aria-hidden="true" />}
                        {picksMessageField && <Camera size={18} aria-hidden="true" />}
                      </VisualChoice>
                    ) : (
                      <div className="wa-field">
                        <Smile size={18} />
                        <span>Mensagem</span>
                        <Paperclip size={18} />
                        <Camera size={18} />
                      </div>
                    )}
                    <VisualChoice
                      name={picksSend ? "Seta de envio" : "Microfone"}
                      className={`wa-send${picksComposerButton ? " target-outline" : ""}`}
                      correct={picksComposerButton}
                      onAnswer={onAnswer}
                    >
                      {picksSend ? (
                        <Send size={22} aria-hidden="true" />
                      ) : (
                        <Mic size={22} aria-hidden="true" />
                      )}
                    </VisualChoice>
                  </div>
                )}
              </>
            )}
          </div>
        </>
      ) : (
        <ReferenceExample app={app} step={step} onAnswer={onAnswer} />
      )}
      {exercise && (
        <p className="visual-feedback" role="status" aria-live="polite">
          {answer === true
            ? `Isso mesmo! ${exercise.success ?? "É esse o controle que você deve procurar no seu celular."}`
            : answer === false
              ? exercise.hint
              : ""}
        </p>
      )}
      <figcaption>
        {app.id === "whatsapp"
          ? "Ilustração do WhatsApp no Android. Pode variar conforme a versão."
          : "Ilustração educativa. A tela real pode variar conforme o celular e a versão do aplicativo."}
      </figcaption>
    </figure>
  );
}
