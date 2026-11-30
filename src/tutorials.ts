import {
  Banknote,
  CircleHelp,
  ContactRound,
  Images,
  Keyboard,
  LockKeyhole,
  Mic,
  Paperclip,
  Phone,
  Search,
  Send,
  Settings,
  Type,
  Video,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import whatsapp from "./assets/whatsapp.svg";
import google from "./assets/google.svg";
import instagram from "./assets/instagram.svg";
import tiktok from "./assets/tiktok.svg";

type Visual =
  | "chat-list"
  | "mic"
  | "recording-audio"
  | "sent-audio"
  | "paperclip"
  | "write"
  | "send-message"
  | "voice-call"
  | "video-call"
  | "google-mark"
  | { location: string };
export type Step = {
  title: string;
  text: string;
  target: string;
  icon: LucideIcon;
  visual?: Visual;
  note?: string;
};
type Task = { name: string; icon: LucideIcon; steps: Step[]; practice?: string; more?: boolean };
export type LearningApp = {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  tint: string;
  mark: string | LucideIcon;
  tasks: Task[];
};

const step = (
  title: string,
  text: string,
  target: string,
  icon: LucideIcon,
  visual?: Visual,
  note?: string,
): Step => ({ title, text, target, icon, visual, note });
const conversation = (text: string) =>
  step(
    "Abra uma conversa",
    text,
    "Nome da pessoa na lista de conversas",
    ContactRound,
    "chat-list",
  );

export const apps: LearningApp[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    subtitle: "Mensagens e chamadas",
    color: "#176249",
    tint: "#176249",
    mark: whatsapp,
    tasks: [
      {
        name: "Como enviar uma mensagem",
        icon: Send,
        steps: [
          conversation(
            "Abra o WhatsApp. Na lista de conversas, toque no nome de quem vai receber a mensagem.",
          ),
          step(
            "Escreva a mensagem",
            "Toque no campo “Mensagem” e escreva o que quer dizer. Por exemplo: “Olá!”.",
            "Campo Mensagem",
            Keyboard,
            "write",
          ),
          step(
            "Envie a mensagem",
            "Confira o nome da pessoa e o texto. Depois, toque na seta de envio à direita do campo da mensagem.",
            "Seta de envio",
            Send,
            "send-message",
          ),
        ],
      },
      {
        name: "Como enviar um áudio",
        icon: Mic,
        practice:
          "No WhatsApp, escolha uma conversa com alguém de confiança e experimente mandar um áudio curto, como “Olá, estou praticando!”.",
        steps: [
          conversation(
            "Abra o WhatsApp. Na lista de conversas, toque no nome do familiar que deve receber o áudio.",
          ),
          step(
            "Encontre o microfone",
            "Deixe o campo “Mensagem” vazio. O microfone do WhatsApp fica à direita desse campo, na parte de baixo da conversa.",
            "Microfone ao lado de Mensagem",
            Mic,
            "mic",
            "Se aparecer um microfone no teclado, não é esse: procure o botão ao lado do campo da conversa.",
          ),
          step(
            "Segure e fale",
            "Toque no microfone e mantenha o dedo na tela, sem soltar. Fale sua mensagem enquanto segura o botão.",
            "Durante a gravação: contador de tempo",
            Mic,
            "recording-audio",
            "Se o Android pedir acesso ao microfone, escolha permitir durante o uso do app e tente de novo.",
          ),
          step(
            "Solte para enviar",
            "Quando terminar de falar, levante o dedo para enviar. O áudio aparece na conversa.",
            "Depois de soltar: áudio na conversa",
            Mic,
            "sent-audio",
            "Se não quiser enviar, deslize o dedo para a esquerda, sem levantar o dedo, até a gravação ser cancelada.",
          ),
        ],
      },
      {
        name: "Como enviar uma foto",
        icon: Images,
        steps: [
          conversation(
            "Abra o WhatsApp. Na lista de conversas, toque no nome de quem vai receber a foto.",
          ),
          step(
            "Toque no clipe",
            "Na parte de baixo da conversa, toque no desenho de um clipe de papel, junto ao campo “Mensagem”.",
            "Clipe de papel",
            Paperclip,
            "paperclip",
          ),
          step(
            "Escolha uma foto",
            "Escolha “Galeria” e toque na foto que você quer enviar. Confira a imagem antes do envio.",
            "Opção Galeria",
            Images,
            { location: "Menu de anexos da conversa" },
          ),
          step(
            "Envie a foto",
            "Confira a foto e o destinatário. Na prévia da foto, toque na seta de envio.",
            "Seta de envio",
            Send,
            { location: "Prévia da foto na conversa" },
          ),
        ],
      },
      {
        name: "Como fazer uma chamada",
        icon: Phone,
        steps: [
          conversation(
            "Com o celular conectado à internet, abra o WhatsApp e toque no nome da pessoa para quem quer ligar.",
          ),
          step(
            "Toque no telefone",
            "Na parte de cima da conversa, toque no desenho de um telefone. Se o WhatsApp pedir, confirme a chamada.",
            "Telefone no topo da conversa",
            Phone,
            "voice-call",
          ),
          step(
            "Encerre a chamada",
            "Ao terminar de conversar, toque no telefone vermelho para desligar.",
            "Telefone vermelho",
            Phone,
            { location: "Tela da chamada em andamento" },
          ),
        ],
      },
      {
        name: "Como adicionar um contato",
        icon: ContactRound,
        more: true,
        steps: [
          step(
            "Inicie uma conversa",
            "Na lista de conversas do WhatsApp, toque no botão de nova conversa, na parte de baixo da tela.",
            "Botão de nova conversa",
            ContactRound,
            { location: "Parte de baixo da lista de conversas" },
          ),
          step(
            "Escolha Novo contato",
            "Na lista que abrir, toque em “Novo contato”. Se solicitado, permita que o WhatsApp acesse seus contatos.",
            "Opção Novo contato",
            ContactRound,
            { location: "Lista para escolher um contato" },
          ),
          step(
            "Salve o contato",
            "No WhatsApp, preencha o nome e o telefone com DDD. Confira os dados e toque em “Salvar”.",
            "Opção Salvar",
            ContactRound,
            { location: "Tela de cadastro do contato" },
          ),
        ],
      },
      {
        name: "Como fazer uma videochamada",
        icon: Video,
        more: true,
        steps: [
          conversation(
            "Com o celular conectado à internet, abra o WhatsApp e toque no nome da pessoa.",
          ),
          step(
            "Toque na câmera de vídeo",
            "Na parte de cima da conversa, toque no desenho de uma câmera de vídeo. Se solicitado, permita o uso da câmera e do microfone.",
            "Câmera de vídeo no topo da conversa",
            Video,
            "video-call",
          ),
          step(
            "Encerre a chamada",
            "Quando terminar de falar, toque no telefone vermelho para desligar.",
            "Telefone vermelho",
            Phone,
            { location: "Tela da videochamada em andamento" },
          ),
        ],
      },
    ],
  },
  {
    id: "telefone",
    name: "Telefone",
    subtitle: "Ligações pelo celular",
    color: "#24518f",
    tint: "#e7effc",
    mark: Phone,
    tasks: [
      {
        name: "Como fazer uma ligação",
        icon: Phone,
        steps: [
          step(
            "Abra o Telefone",
            "Na tela inicial do Android, encontre o aplicativo com o desenho de um telefone e toque nele.",
            "Ícone do Telefone",
            Phone,
            { location: "Tela inicial ou lista de apps do Android" },
          ),
          step(
            "Digite o número",
            "Abra o teclado numérico. Digite o número com DDD e confira antes de ligar.",
            "Teclado numérico",
            Keyboard,
            { location: "Tela de discagem do Telefone" },
          ),
          step(
            "Toque no telefone",
            "Toque no botão de ligar, com o símbolo de um telefone. Para desligar quando terminar, toque no telefone vermelho.",
            "Botão de ligar",
            Phone,
            { location: "Tela de discagem, depois de digitar o número" },
          ),
        ],
      },
    ],
  },
  {
    id: "google",
    name: "Internet",
    subtitle: "Pesquisas no Google",
    color: "#2d5397",
    tint: "#eaf1fc",
    mark: google,
    tasks: [
      {
        name: "Como pesquisar na internet",
        icon: Search,
        steps: [
          step(
            "Abra o Google",
            "Conecte o celular à internet. Encontre o aplicativo Google, com a letra G colorida, e toque nele.",
            "Aplicativo Google",
            Search,
            "google-mark",
          ),
          step(
            "Escreva o que quer saber",
            "Toque no campo de busca e digite o que você procura. Por exemplo: “previsão do tempo”.",
            "Campo de busca",
            Search,
            { location: "Tela inicial do aplicativo Google" },
          ),
          step(
            "Escolha um resultado",
            "Toque na lupa do teclado para pesquisar. Nos resultados, procure o nome de um site conhecido antes de abrir uma página.",
            "Lupa do teclado",
            Search,
            { location: "Teclado que aparece ao escrever a pesquisa" },
            "Evite anúncios desconhecidos e não informe senhas em páginas que você não reconhece.",
          ),
        ],
      },
    ],
  },
  {
    id: "configuracoes",
    name: "Configurações",
    subtitle: "Letras e ajustes do Android",
    color: "#3e5162",
    tint: "#e9eef3",
    mark: Settings,
    tasks: [
      {
        name: "Como aumentar as letras do celular",
        icon: Type,
        steps: [
          step(
            "Abra as Configurações",
            "No Android, toque no aplicativo “Configurações”, representado por uma engrenagem.",
            "Engrenagem de Configurações",
            Settings,
            { location: "Tela inicial ou lista de apps do Android" },
          ),
          step(
            "Busque o tamanho da fonte",
            "Toque na lupa das Configurações e procure por “tamanho da fonte”. O nome do ajuste pode variar de um celular para outro.",
            "Lupa das Configurações",
            Search,
            { location: "Tela principal de Configurações" },
          ),
          step(
            "Escolha um tamanho",
            "Abra o ajuste. Encoste o dedo no controle e deslize em direção à letra maior. Use a prévia para escolher um tamanho confortável.",
            "Controle de tamanho da fonte",
            Type,
            { location: "Tela de ajuste e prévia das letras" },
          ),
        ],
      },
    ],
  },
  {
    id: "instagram",
    name: "Instagram",
    subtitle: "Encontre perfis",
    color: "#892550",
    tint: "#f9eaf0",
    mark: instagram,
    tasks: [
      {
        name: "Como procurar um perfil",
        icon: Search,
        steps: [
          step(
            "Procure a lupa",
            "Abra o Instagram. Na barra de navegação, procure a lupa para pesquisar.",
            "Lupa de pesquisa",
            Search,
            { location: "Barra de navegação do Instagram" },
          ),
          step(
            "Digite o nome",
            "Toque no campo de busca e digite o nome da pessoa ou organização que você procura.",
            "Campo de busca",
            Keyboard,
            { location: "Tela de pesquisa do Instagram" },
          ),
          step(
            "Confira o perfil",
            "Nos resultados, compare o nome e a foto antes de abrir um perfil. Se houver perfis parecidos, confirme com a pessoa qual é o certo.",
            "Nome e foto do perfil",
            ContactRound,
            { location: "Lista de resultados da pesquisa" },
          ),
        ],
      },
    ],
  },
  {
    id: "tiktok",
    name: "TikTok",
    subtitle: "Pesquise vídeos",
    color: "#242924",
    tint: "#ecefeb",
    mark: tiktok,
    tasks: [
      {
        name: "Como pesquisar um vídeo",
        icon: Search,
        steps: [
          step(
            "Procure a lupa",
            "Abra o TikTok e encontre a lupa de pesquisa na parte de cima da tela inicial.",
            "Lupa de pesquisa",
            Search,
            { location: "Parte de cima da tela inicial do TikTok" },
          ),
          step(
            "Digite um assunto",
            "No campo de busca, escreva o que quer ver. Por exemplo: “cuidados com plantas”.",
            "Campo de busca",
            Keyboard,
            { location: "Tela de pesquisa do TikTok" },
          ),
          step(
            "Escolha um vídeo",
            "Depois de pesquisar, toque na imagem de um vídeo dos resultados para assistir.",
            "Imagem do vídeo nos resultados",
            Video,
            { location: "Lista de vídeos encontrados" },
          ),
        ],
      },
    ],
  },
  {
    id: "banco",
    name: "Banco e Pix",
    subtitle: "Use o banco com segurança",
    color: "#744d1b",
    tint: "#f8eedf",
    mark: Banknote,
    tasks: [
      {
        name: "Como acessar o banco com segurança",
        icon: LockKeyhole,
        practice:
          "Use apenas o app oficial. Em caso de dúvida, procure um canal de atendimento do seu banco que você já conhece.",
        steps: [
          step(
            "Confira o aplicativo",
            "Use apenas o app oficial indicado pelo banco na Play Store. Não instale por links recebidos em mensagens.",
            "Aplicativo oficial do banco",
            Banknote,
            { location: "Página do aplicativo na Play Store" },
          ),
          step(
            "Proteja suas senhas",
            "Siga as instruções apenas no app oficial. Nunca passe senhas ou códigos a outras pessoas. Este tutorial não solicita esses dados.",
            "Senha e códigos são pessoais",
            LockKeyhole,
            { location: "Tela de acesso do aplicativo oficial" },
          ),
          step(
            "Saia do app do banco",
            "Ao terminar, procure a opção “Sair” ou “Encerrar sessão”. Se não encontrar, consulte o atendimento oficial do banco.",
            "Opção de sair do banco",
            X,
            { location: "Menu do aplicativo oficial do banco" },
          ),
        ],
      },
      {
        name: "Como conferir um Pix antes de enviar",
        icon: Banknote,
        practice:
          "Ao fazer um Pix no seu banco, revise o destinatário e o valor. Se houver dúvida ou pressão para pagar, não confirme.",
        steps: [
          step(
            "Abra a área Pix",
            "No app oficial do banco, procure a área Pix. O nome e a posição das opções podem variar entre bancos.",
            "Área Pix do banco",
            Banknote,
            { location: "Menu do aplicativo oficial do banco" },
          ),
          step(
            "Confira os dados",
            "Antes de confirmar, leia o nome do destinatário e o valor. Se não reconhecer o destinatário, interrompa o pagamento.",
            "Nome do destinatário e valor",
            ContactRound,
            { location: "Tela de revisão do Pix, antes de confirmar" },
            "Este tutorial não faz pagamentos nem pede chaves Pix ou outros dados.",
          ),
          step(
            "Em caso de dúvida, não confirme",
            "Se o nome ou o valor estiver errado, volte e corrija ou cancele. Se alguém estiver apressando você, confirme o pedido por um contato conhecido antes de pagar.",
            "Revisão antes da confirmação",
            CircleHelp,
            { location: "Tela de revisão do Pix, antes de confirmar" },
          ),
        ],
      },
    ],
  },
];
