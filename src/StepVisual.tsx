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
  UserRound,
  Video,
} from "lucide-react";
import google from "./assets/google.svg";
import type { LearningApp, Step } from "./tutorials";

export default function StepVisual({ step, app }: { step: Step; app: LearningApp }) {
  const { visual, icon: Cue } = step;
  const whatsapp = typeof visual === "string" && visual !== "google-mark";
  const location =
    typeof visual === "object" ? visual.location : "Tela inicial ou lista de apps do Android";

  return (
    <figure className="step-visual">
      {whatsapp ? (
        <>
          <div className="visual-callout">
            <ArrowDown aria-hidden="true" size={20} />
            <strong>{step.target}</strong>
          </div>
          <div className="wa-example" aria-hidden="true">
            {visual === "chat-list" ? (
              <>
                <div className="wa-top">
                  <strong>WhatsApp</strong>
                  <Search size={19} />
                  <EllipsisVertical size={20} />
                </div>
                <div className="wa-thread target-outline">
                  <Avatar />
                  <div>
                    <strong>Ana</strong>
                    <small>Oi! Como você está?</small>
                  </div>
                </div>
                <div className="wa-thread">
                  <Avatar />
                  <div>
                    <strong>Carlos</strong>
                    <small>Bom dia!</small>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="wa-top wa-call">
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
                <div className="wa-chat">
                  <div className="wa-bubble">Oi! Como você está?</div>
                  {visual === "sent-audio" && (
                    <div className="wa-bubble wa-voice target-outline">
                      <Play size={19} fill="currentColor" />
                      <span className="wa-wave">
                        <span className="wa-bars">
                          {[0.35, 0.65, 0.45, 0.8, 1, 0.65, 0.9, 0.5, 0.7, 0.36, 0.56, 0.32].map(
                            (size, i) => (
                              <span key={i} style={{ blockSize: `${size}rem` }} />
                            ),
                          )}
                        </span>
                        <small>0:04</small>
                      </span>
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
                    <span
                      className={`wa-send${visual === "mic" || visual === "send-message" ? " target-outline" : ""}`}
                    >
                      {visual === "send-message" ? <Send size={22} /> : <Mic size={22} />}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </>
      ) : (
        <div className="visual-reference">
          <p className="reference-app">{app.id === "google" ? "Google" : app.name}</p>
          <p className="reference-location">Onde procurar: {location}</p>
          <p className="reference-target target-outline">
            {visual === "google-mark" ? (
              <img alt="" src={google} width={28} height={28} />
            ) : (
              <Cue size={24} aria-hidden="true" />
            )}
            <strong>{step.target}</strong>
          </p>
        </div>
      )}
      <figcaption>
        {whatsapp
          ? "Ilustração do WhatsApp no Android. Pode variar conforme a versão."
          : "Guia de localização, não é uma captura da tela."}
      </figcaption>
    </figure>
  );
}

function Avatar() {
  return (
    <span className="wa-avatar">
      <UserRound size={18} />
    </span>
  );
}
