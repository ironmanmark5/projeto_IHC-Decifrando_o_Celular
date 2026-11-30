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

export default function StepVisual({ step, app }: { step: Step; app: LearningApp }) {
  const { visual } = step;
  const [answer, setAnswer] = useState<boolean | null>(null);
  const scene = typeof visual === "object" ? visual.scene : visual;
  const guidance =
    scene === "chat-list"
      ? "Procure o nome Ana na lista de conversas."
      : scene === "mic"
        ? "Procure o botão com o desenho de um microfone."
        : scene === "send-message"
          ? "Procure a seta de envio ao lado de Mensagem."
          : scene === "search-key"
            ? "Procure a tecla com o desenho de uma lupa."
            : scene === "font-size"
              ? "Procure a barra entre as duas letras A."
              : scene === "dial-call"
                ? "Procure o botão Ligar, com o desenho de um telefone."
                : null;
  const onAnswer = guidance ? setAnswer : undefined;
  const whatsappThread = typeof visual === "string" && visual !== "google-mark";
  const location =
    typeof visual === "object" ? visual.location : "Tela inicial ou lista de apps do Android";

  return (
    <figure className="step-visual">
      <div className="visual-callout">
        <ArrowDown aria-hidden="true" size={20} />
        <strong>{step.target}</strong>
      </div>
      {!whatsappThread && <p className="reference-location">Onde procurar: {location}</p>}
      {guidance && (
        <p className="visual-prompt">
          Experimente na ilustração:{" "}
          {scene === "chat-list" ? "toque na conversa de Ana." : "toque no controle indicado."}
        </p>
      )}
      {whatsappThread ? (
        <>
          <div className="wa-example" aria-hidden={guidance ? undefined : true}>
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
                    ) : onAnswer ? (
                      <VisualChoice name="Campo Mensagem" className="wa-field" onAnswer={onAnswer}>
                        <span>{visual === "send-message" ? "Olá!" : "Mensagem"}</span>
                      </VisualChoice>
                    ) : (
                      <div className={`wa-field${visual === "write" ? " target-outline" : ""}`}>
                        <Smile size={18} />
                        <span>{visual === "send-message" ? "Olá!" : "Mensagem"}</span>
                        {visual !== "send-message" && (
                          <>
                            <span className={visual === "paperclip" ? "target-outline" : ""}>
                              <Paperclip size={18} />
                            </span>
                            <Camera size={18} />
                          </>
                        )}
                      </div>
                    )}
                    <VisualChoice
                      name={visual === "send-message" ? "Seta de envio" : "Microfone"}
                      className={`wa-send${visual === "mic" || visual === "send-message" ? " target-outline" : ""}`}
                      correct
                      onAnswer={onAnswer}
                    >
                      {visual === "send-message" ? <Send size={22} /> : <Mic size={22} />}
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
      {guidance && (
        <p className="visual-feedback" role="status" aria-live="polite">
          {answer === true
            ? "Isso mesmo! É esse o controle que você deve procurar no seu celular."
            : answer === false
              ? guidance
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
