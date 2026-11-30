import {
  Banknote,
  Camera,
  CircleHelp,
  ContactRound,
  House,
  Image,
  Images,
  LockKeyhole,
  MessageCircle,
  Mic,
  Phone,
  PhoneOff,
  Play,
  Plus,
  Search,
  Send,
  Settings,
  UserRound,
  Volume2,
  Wifi,
  X,
} from "lucide-react";
import VisualChoice from "./VisualChoice";
import { Avatar } from "./WhatsAppArtwork";
import type { LearningApp, Step } from "./tutorials";

export default function ReferenceExample({
  app,
  step,
  onAnswer,
}: {
  app: LearningApp;
  step: Step;
  onAnswer?: (correct: boolean) => void;
}) {
  const { visual, icon: Cue } = step;
  const scene = typeof visual === "object" ? visual.scene : "app-grid";
  const appName = app.id === "google" ? "Google" : app.name;
  const Mark = app.mark;

  return (
    <div className="visual-reference" aria-hidden={onAnswer ? undefined : true}>
      <p className="reference-app">{scene === "app-grid" ? "Aplicativos" : appName}</p>
      {scene === "app-grid" && (
        <div className="mock-grid">
          <span>
            <Camera />
            Câmera
          </span>
          <span className="target-outline">
            {typeof Mark === "string" ? <img alt="" src={Mark} width={26} height={26} /> : <Mark />}
            {appName}
          </span>
          <span>
            <Images />
            Galeria
          </span>
        </div>
      )}
      {scene === "attachments" && (
        <div className="mock-grid">
          <VisualChoice name="Câmera" className="mock-attachment" onAnswer={onAnswer}>
            <Camera aria-hidden="true" />
            Câmera
          </VisualChoice>
          <VisualChoice
            name="Galeria"
            className="mock-attachment target-outline"
            correct
            onAnswer={onAnswer}
          >
            <Images aria-hidden="true" />
            Galeria
          </VisualChoice>
          <VisualChoice name="Contato" className="mock-attachment" onAnswer={onAnswer}>
            <ContactRound aria-hidden="true" />
            Contato
          </VisualChoice>
        </div>
      )}
      {scene === "photo-preview" && (
        <>
          <PhotoExample onAnswer={onAnswer} />
          <div className="mock-actions">
            <span>Ana</span>
            <VisualChoice
              name="Enviar foto"
              className="mock-pill target-outline"
              correct
              onAnswer={onAnswer}
            >
              <Send size={20} aria-hidden="true" />
              Enviar
            </VisualChoice>
          </div>
        </>
      )}
      {scene === "end-call" && (
        <>
          <p className="mock-row">
            <Avatar /> Ana · Chamada em andamento
          </p>
          <div className="mock-actions">
            <Mic size={20} />
            <Volume2 size={20} />
            <span className="mock-pill mock-hangup target-outline">
              <PhoneOff size={20} />
              Desligar
            </span>
          </div>
        </>
      )}
      {scene === "new-chat" && (
        <>
          <p className="mock-row">
            <Avatar /> Ana
          </p>
          <p className="mock-row">
            <Avatar /> Carlos
          </p>
          <div className="mock-actions">
            <span className="mock-pill target-outline">
              <MessageCircle size={20} />
              Nova conversa
            </span>
          </div>
        </>
      )}
      {scene === "new-contact" && (
        <>
          <p className="mock-row target-outline">
            <Plus size={20} />
            Novo contato
          </p>
          <p className="mock-row">
            <Avatar />
            Ana
          </p>
        </>
      )}
      {scene === "save-contact" && (
        <>
          <p className="mock-row">
            <UserRound size={20} />
            Nome
          </p>
          <p className="mock-row">
            <Phone size={20} />
            DDD e telefone
          </p>
          <div className="mock-actions">
            <span className="mock-pill target-outline">Salvar</span>
          </div>
        </>
      )}
      {(scene === "dial-pad" || scene === "dial-call") && (
        <>
          <VisualChoice className="mock-row" name="Número digitado" onAnswer={onAnswer}>
            <Phone size={20} aria-hidden="true" />
            {scene === "dial-call" ? "(00) 00000-0000" : "Digite o número"}
          </VisualChoice>
          <div
            className={`mock-dial${scene === "dial-pad" ? " target-outline" : ""}`}
            aria-hidden="true"
          >
            {"123456789*0#".split("").map((key) => (
              <span key={key}>{key}</span>
            ))}
          </div>
          <div className="mock-actions">
            <VisualChoice
              className={`mock-pill${scene === "dial-call" ? " target-outline" : ""}`}
              name="Ligar"
              correct
              onAnswer={onAnswer}
            >
              <Phone size={20} aria-hidden="true" />
              Ligar
            </VisualChoice>
          </div>
        </>
      )}
      {scene === "search-field" && (
        <p className="mock-row target-outline">
          <Search size={22} />
          Pesquisar
        </p>
      )}
      {scene === "search-key" && (
        <>
          <p className="mock-row">
            <Search size={20} aria-hidden="true" />
            previsão do tempo
          </p>
          <div className="mock-keyboard">
            <div aria-hidden="true">
              {["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((row) => (
                <p key={row}>
                  {row.split("").map((letter) => (
                    <span key={letter}>{letter}</span>
                  ))}
                </p>
              ))}
            </div>
            <div className="mock-keyboard-actions">
              <VisualChoice name="Barra de espaço" className="mock-pill" onAnswer={onAnswer}>
                Espaço
              </VisualChoice>
              <VisualChoice
                name="Tecla da lupa"
                className="mock-pill target-outline"
                correct
                onAnswer={onAnswer}
              >
                <Search size={22} aria-hidden="true" />
              </VisualChoice>
            </div>
          </div>
        </>
      )}
      {scene === "settings-search" && (
        <>
          <p className="mock-row target-outline">
            <Search size={22} />
            Pesquisar configurações
          </p>
          <p className="mock-row">
            <Wifi size={20} />
            Rede e internet
          </p>
          <p className="mock-row">
            <Volume2 size={20} />
            Som
          </p>
        </>
      )}
      {scene === "font-size" && (
        <>
          <VisualChoice
            name="Prévia do texto"
            className="mock-row mock-font-preview"
            onAnswer={onAnswer}
          >
            Prévia do texto
          </VisualChoice>
          <VisualChoice
            name="Controle de tamanho da fonte"
            className="mock-row target-outline mock-font-control"
            correct
            onAnswer={onAnswer}
          >
            <span aria-hidden="true">A</span>
            <span className="mock-slider" aria-hidden="true" />
            <strong aria-hidden="true">A</strong>
          </VisualChoice>
        </>
      )}
      {scene === "social-search" && (
        <>
          {app.id === "tiktok" && (
            <p className="mock-row target-outline">
              <Search size={22} />
              Pesquisar
            </p>
          )}
          <PhotoExample />
          {app.id === "instagram" && (
            <div className="mock-actions">
              <House size={20} />
              <span className="mock-pill target-outline">
                <Search size={22} />
                Pesquisar
              </span>
              <UserRound size={20} />
            </div>
          )}
        </>
      )}
      {scene === "social-field" && (
        <p className="mock-row target-outline">
          <Search size={22} />
          {app.id === "tiktok" ? "Buscar vídeos" : "Buscar perfis"}
        </p>
      )}
      {scene === "profile-results" && (
        <>
          <p className="mock-row target-outline">
            <Avatar />
            Horta da Ana
          </p>
          <p className="mock-row">
            <Avatar />
            Ana no Jardim
          </p>
        </>
      )}
      {scene === "video-results" && (
        <div className="mock-video target-outline">
          <PhotoExample />
          <p className="mock-row">
            <Play size={20} />
            Como cuidar de plantas
          </p>
        </div>
      )}
      {scene === "store" && (
        <>
          <p className="mock-row">
            <Play size={20} />
            Play Store
          </p>
          <p className="mock-row target-outline">
            <Banknote size={22} />
            Nome do app e do desenvolvedor
          </p>
        </>
      )}
      {scene === "bank-access" && (
        <>
          <p className="mock-row target-outline">
            <LockKeyhole size={22} />
            Senha ••••
          </p>
          <p className="mock-row">
            <CircleHelp size={20} />
            Ajuda
          </p>
        </>
      )}
      {(scene === "bank-exit" || scene === "pix") && (
        <>
          <p className={`mock-row${scene === "pix" ? " target-outline" : ""}`}>
            <Banknote size={22} />
            Pix
          </p>
          <p className="mock-row">
            <Settings size={20} />
            Configurações
          </p>
          <p className={`mock-row${scene === "bank-exit" ? " target-outline" : ""}`}>
            <X size={22} />
            Sair
          </p>
        </>
      )}
      {(scene === "pix-review" || scene === "pix-cancel") && (
        <>
          <p>Revisão do Pix</p>
          <div className={`mock-review${scene === "pix-review" ? " target-outline" : ""}`}>
            <strong>Destinatário:</strong> Ana (exemplo)
            <br />
            <strong>Valor:</strong> R$ 10,00
          </div>
          <div className="mock-actions">
            <span className={`mock-pill${scene === "pix-cancel" ? " target-outline" : ""}`}>
              Cancelar
            </span>
          </div>
        </>
      )}
    </div>
  );
}

function PhotoExample({ onAnswer }: { onAnswer?: (correct: boolean) => void }) {
  return (
    <VisualChoice name="Prévia da foto" className="mock-photo" onAnswer={onAnswer}>
      <Image size={42} aria-hidden="true" />
    </VisualChoice>
  );
}
