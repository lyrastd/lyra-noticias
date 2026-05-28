var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var ARTICLES_FILE = import_path.default.join(process.cwd(), "articles_store.json");
var CATEGORIES_FILE = import_path.default.join(process.cwd(), "categories_store.json");
var COMMENTS_FILE = import_path.default.join(process.cwd(), "comments_store.json");
var defaultCategories = [
  { id: "tecnologia", name: "Tecnologia", slug: "tecnologia", description: "Inova\xE7\xF5es, segredos de hardware e reviravoltas do Vale do Sil\xEDcio." },
  { id: "economia", name: "Economia & Finan\xE7as", slug: "economia", description: "Criptomoedas, truques de enriquecimento e alertas do mercado global." },
  { id: "saude", name: "Sa\xFAde & Bem-Estar", slug: "saude", description: "O que a medicina tradicional n\xE3o quer confessar sobre h\xE1bitos cotidianos." },
  { id: "entretenimento", name: "Entretenimento & Fama", slug: "entretenimento", description: "Verdades chocantes e fofocas virais de celebridades e influencers." },
  { id: "estilo-vida", name: "Estilo de Vida", slug: "estilo-vida", description: "Mentiras desvendadas sobre produtividade, segredos de viagem e hacks." }
];
function loadCategories() {
  try {
    if (import_fs.default.existsSync(CATEGORIES_FILE)) {
      const data = import_fs.default.readFileSync(CATEGORIES_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Erro ao carregar categories_store.json:", err);
  }
  return defaultCategories;
}
function loadArticles() {
  try {
    if (import_fs.default.existsSync(ARTICLES_FILE)) {
      const data = import_fs.default.readFileSync(ARTICLES_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Erro ao carregar articles_store.json:", err);
  }
  return [];
}
var defaultComments = [
  {
    id: "comm-1",
    articleId: "art-1",
    parentId: null,
    authorName: "Carlos Silva",
    authorEmail: "leitor.gratis@teste.com",
    authorPicture: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    content: "Gente, bateria qu\xE2ntica que se recarrega sozinha por ondas de r\xE1dio? Isso viola completamente as leis da termodin\xE2mica! Patente de bateria qu\xE2ntica autorecarreg\xE1vel n\xE3o existe e \xE9 imposs\xEDvel. O portal divulgou isso como fato ou rumor?",
    createdAt: new Date(Date.now() - 36e5).toISOString(),
    likesCount: 15,
    likedBy: [],
    aiStatus: "accepted",
    aiExplanation: "Auditado por nossa equipe: Cr\xEDtica aceita. O coment\xE1rio aponta com precis\xE3o uma inconsist\xEAncia f\xEDsica nas fontes consultadas por nossos editores. Uma bateria obter recarga perp\xE9tua apenas de ondas ambientais viola as leis de conserva\xE7\xE3o de energia. Atualizamos o t\xEDtulo e o conte\xFAdo para esclarecer que se trata de rumor de pesquisa te\xF3rica de indu\xE7\xE3o por micro-correntes, n\xE3o uma recarga ativa e auto-sustentada."
  },
  {
    id: "comm-2",
    articleId: "art-1",
    parentId: "comm-1",
    authorName: "Thiago Mangara",
    authorEmail: "thiagu.mangara@gmail.com",
    authorPicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    content: "Excelente observa\xE7\xE3o Carlos. Mandamos para o nosso comit\xEA de fact-checking integrado para validar.",
    createdAt: new Date(Date.now() - 18e5).toISOString(),
    likesCount: 3,
    likedBy: []
  },
  {
    id: "comm-3",
    articleId: "art-2",
    parentId: null,
    authorName: "Aline Santos",
    authorEmail: "aline.santos@teste.com",
    authorPicture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    content: "Dizer que uma moeda de 2 centavos vai prometer deixar todo mundo milion\xE1rio at\xE9 o fim do ano \xE9 pura especula\xE7\xE3o irrespons\xE1vel. Isso gera um hype que quebra investidores iniciantes.",
    createdAt: new Date(Date.now() - 72e5).toISOString(),
    likesCount: 8,
    likedBy: [],
    aiStatus: "rejected",
    aiExplanation: "Auditado por nossa equipe: Cr\xEDtica avaliada. A not\xEDcia utiliza linguagem estil\xEDstica de apelo emocional (clickbait financeiro), por\xE9m o texto adverte expressamente por meio de Disclaimer que o conte\xFAdo \xE9 simulado e n\xE3o constitui recomenda\xE7\xE3o financeira oficial. Nossa equipe entende as preocupa\xE7\xF5es do usu\xE1rio, mas mant\xE9m a pauta pela natureza meramente l\xFAdica do portal de simula\xE7\xF5es."
  }
];
function loadComments() {
  try {
    if (import_fs.default.existsSync(COMMENTS_FILE)) {
      const data = import_fs.default.readFileSync(COMMENTS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Erro ao carregar comments_store.json:", err);
  }
  return defaultComments;
}
function saveCategories() {
  try {
    import_fs.default.writeFileSync(CATEGORIES_FILE, JSON.stringify(rawCategories, null, 2), "utf-8");
  } catch (err) {
    console.error("Erro ao salvar categories_store.json:", err);
  }
}
function saveArticles() {
  try {
    import_fs.default.writeFileSync(ARTICLES_FILE, JSON.stringify(rawArticles, null, 2), "utf-8");
  } catch (err) {
    console.error("Erro ao salvar articles_store.json:", err);
  }
}
function saveComments() {
  try {
    import_fs.default.writeFileSync(COMMENTS_FILE, JSON.stringify(rawComments, null, 2), "utf-8");
  } catch (err) {
    console.error("Erro ao salvar comments_store.json:", err);
  }
}
var categoriesProxyHandler = {
  get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver);
    if (typeof value === "function") {
      return function(...args) {
        const result = value.apply(target, args);
        const modifyingMethods = ["push", "unshift", "splice", "pop", "shift", "reverse", "sort"];
        if (modifyingMethods.includes(prop)) {
          saveCategories();
        }
        return result;
      };
    }
    return value;
  },
  set(target, prop, value, receiver) {
    const success = Reflect.set(target, prop, value, receiver);
    if (success) {
      saveCategories();
    }
    return success;
  }
};
var articlesProxyHandler = {
  get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver);
    if (typeof value === "function") {
      return function(...args) {
        const result = value.apply(target, args);
        const modifyingMethods = ["push", "unshift", "splice", "pop", "shift", "reverse", "sort"];
        if (modifyingMethods.includes(prop)) {
          saveArticles();
        }
        return result;
      };
    }
    return value;
  },
  set(target, prop, value, receiver) {
    const success = Reflect.set(target, prop, value, receiver);
    if (success) {
      saveArticles();
    }
    return success;
  }
};
var rawCategories = loadCategories();
var categories = new Proxy(rawCategories, categoriesProxyHandler);
var rawArticles = loadArticles();
var articles = new Proxy(rawArticles, articlesProxyHandler);
var mockUsers = [
  {
    email: "thiagu.mangara@gmail.com",
    name: "Thiago Mangara",
    picture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    isLoggedIn: false,
    isSuperuser: true,
    isPremium: true,
    interests: { categories: ["tecnologia", "economia"], frequency: "instant", pushEnabled: true }
  },
  {
    email: "leitor.gratis@teste.com",
    name: "Carlos Silva",
    picture: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    isLoggedIn: false,
    isSuperuser: false,
    isPremium: false,
    interests: { categories: ["saude"], frequency: "daily", pushEnabled: false }
  }
];
function isSuperuserEmail(email) {
  if (!email) return false;
  const lower = email.toLowerCase();
  return lower === "thiagu.mangara@gmail.com" || lower === "tl.andrade.2024@aluno.unila.edu.br" || lower === "lyrastd.smartsolutions@gmail.com";
}
var aiGenerationsCounter = articles.length;
var stats = {
  totalUsers: 240,
  freeUsers: 184,
  premiumUsers: 56,
  conversionRate: 23.3,
  totalRevenue: 1114.4,
  // 56 * 19.90
  clicksCount: 15420,
  aiGenerationsCount: aiGenerationsCounter,
  categoryDistribution: {
    "tecnologia": 4200,
    "economia": 5100,
    "saude": 3800,
    "entretenimento": 1400,
    "estilo-vida": 920
  }
};
var pushNotifications = [
  {
    title: "Alerta Tecnologia \u{1F6A8}",
    body: "Apple esconde bateria qu\xE2ntica autorecarreg\xE1vel no novo iPhone rumor chocante!",
    sentAt: new Date(Date.now() - 36e5).toISOString(),
    category: "tecnologia"
  }
];
var hypeModeActive = true;
var autonomousTrendLogs = ["Servidor iniciado. Canal de Reda\xE7\xE3o Aut\xF4noma ativo."];
var lastAutonomousRun = null;
var nextAutonomousRun = null;
var autoIntervalMs = 60 * 60 * 1e3;
var pushClients = [];
function sendRealPushNotification(title, body, category) {
  const payload = { title, body, sentAt: (/* @__PURE__ */ new Date()).toISOString(), category };
  pushNotifications.unshift(payload);
  const dataString = `data: ${JSON.stringify(payload)}

`;
  pushClients.forEach((client, idx) => {
    try {
      client.write(dataString);
    } catch (err) {
    }
  });
}
function updateNextRunTime() {
  nextAutonomousRun = new Date(Date.now() + autoIntervalMs).toISOString();
}
async function fetchGoogleTrends() {
  const urls = [
    "https://trends.google.com/trending/rss?geo=BR",
    "https://trends.google.com/trends/trendingsearches/daily/rss?geo=BR"
  ];
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const xml = await res.text();
      const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g);
      if (!itemMatches) continue;
      const trends = [];
      for (const item of itemMatches) {
        const titleMatch = item.match(/<title>([^<]+)<\/title>/);
        if (titleMatch && titleMatch[1]) {
          const trendTerm = titleMatch[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").trim();
          if (trendTerm && !trends.includes(trendTerm)) {
            trends.push(trendTerm);
          }
        }
      }
      if (trends.length > 0) return trends;
    } catch (err) {
    }
  }
  return [
    "Nova Taxa\xE7\xE3o de Importados no Brasil",
    "Instabilidade e Queda do Instagram hoje",
    "Novidades do Gemini do Google",
    "Corte na Taxa de Juros do Banco Central",
    "Descoberta de Fake News em Massa",
    "Vazamento de Patente do Novo Celular Brasileiro",
    "Alerta Pr\xE1tico sobre Golpes no Pix",
    "Hacks de Produtividade Cient\xEDfica no Sono"
  ];
}
async function resolveArticleImage(category, topic, imageQuery) {
  const query = (imageQuery || topic || category).toLowerCase();
  const tmdbKey = process.env.TMDB_API_KEY;
  if (tmdbKey && tmdbKey !== "MY_TMDB_API_KEY" && tmdbKey.trim() !== "") {
    const isEntertainment = category === "entretenimento" || /filme|série|serie|ator|atriz|cinema|filmes|séries|marvel|dc|netflix|oscar|hype|celebridade|show|musical|pop/i.test(topic) || /filme|série|serie|cinema|movie|show|actor|oscar/i.test(query);
    if (isEntertainment) {
      try {
        const tmdbUrl = `https://api.themoviedb.org/3/search/multi?api_key=${encodeURIComponent(tmdbKey)}&query=${encodeURIComponent(query)}&language=pt-BR`;
        const res = await fetch(tmdbUrl);
        if (res.ok) {
          const data = await res.json();
          if (data.results && data.results.length > 0) {
            const match = data.results.find((item) => item.backdrop_path || item.poster_path);
            if (match) {
              const imgPath = match.backdrop_path || match.poster_path;
              const imageUrl = `https://image.tmdb.org/t/p/w780${imgPath}`;
              console.log(`[TMDB Image Match] Found image for query "${query}": ${imageUrl}`);
              return imageUrl;
            }
          }
        }
      } catch (err) {
        console.warn("[TMDB Image] Search failed, falling back to free image bank. Error:", err);
      }
    }
  }
  const imagePool = {
    tecnologia: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80"
    ],
    economia: [
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&auto=format&fit=crop&q=80"
    ],
    saude: [
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1530026405186-ed1ea06073e5?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&auto=format&fit=crop&q=80"
    ],
    entretenimento: [
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80"
    ],
    "estilo-vida": [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=80"
    ]
  };
  const catKey = (category || "tecnologia").toLowerCase();
  const list = imagePool[catKey] || imagePool.tecnologia;
  let hash = 0;
  const targetStr = topic + query;
  for (let i = 0; i < targetStr.length; i++) {
    hash += targetStr.charCodeAt(i);
  }
  const index = hash % list.length;
  const mappedUrl = list[index];
  console.log(`[Mapped Unsplash Image] Matching category/topic "${catKey}" to deterministic Unsplash photo: ${mappedUrl}`);
  return mappedUrl;
}
function generateOfflineTitleOptions(category, topic, titleInput) {
  const cleanTopic = topic || "fatos extraordin\xE1rios";
  if (titleInput && titleInput.trim()) {
    const cleanTitle = titleInput.trim();
    return [
      cleanTitle,
      `\u26A0\uFE0F ALERTA: O Impacto Oculto de '${cleanTitle}' que Querem Escrever!`,
      `Investiga\xE7\xE3o Urgente: O que Est\xE1 por Tr\xE1s de '${cleanTitle}' e Seus Reflexos?`
    ];
  } else {
    const templates = {
      tecnologia: [
        `\u26A0\uFE0F ADVERT\xCANCIA GERAL: Como '${cleanTopic}' Est\xE1 Mudando Silenciosamente a Ind\xFAstria!`,
        `Exclusivo: Fontes Revelam Planos Vazados Envolvendo '${cleanTopic}' no Vale do Sil\xEDcio!`,
        `Fim do Mist\xE9rio: A Verdade Chocante que a Grande M\xEDdia N\xE3o Conta sobre '${cleanTopic}'!`
      ],
      economia: [
        `\u{1F6A8} CORRIDA CONTRA O TEMPO: Como '${cleanTopic}' Vai Mexer com Seu Bolso Esta Semana!`,
        `Previs\xE3o Macro: Especialistas Alertam para Alvo Econ\xF4mico Relacionado a '${cleanTopic}'!`,
        `Truque de Mestre: Como Investidores Inteligentes Est\xE3o Lucrando Alto com '${cleanTopic}'!`
      ],
      saude: [
        `\u{1F9EA} ALERTA M\xC9DICO: O Impacto Direto de '${cleanTopic}' na Sua Sa\xFAde e Longevidade!`,
        `O Que os M\xE9dicos N\xE3o Dizem: A Conex\xE3o Secreta de '${cleanTopic}' e Seus Riscos Reais!`,
        `Estudo In\xE9dito Desvenda Efeito Oculto Envolvendo '${cleanTopic}' no Seu Dia a Dia!`
      ],
      entretenimento: [
        `\u{1F4A3} BOMBA NOS BASTIDORES: O Flagrante Chocante de '${cleanTopic}' que Viralizou nas Redes!`,
        `Verdade Revelada: Celebridades se Pronunciam ap\xF3s Esc\xE2ndalo de '${cleanTopic}'!`,
        `\xDAltima Hora: A Reviravolta Inacredit\xE1vel sobre '${cleanTopic}' que Parou a Internet!`
      ],
      "estilo-vida": [
        `\u{1F9D8} RITUAL DA PRODUTIVIDADE: O Segredo de '${cleanTopic}' para uma Vida de Alto N\xEDvel!`,
        `A Descoberta que Vai Mudar Sua Rotina Di\xE1ria: Tudo sobre '${cleanTopic}'!`,
        `Hacks de Bem-estar: Os Fatos que Ningu\xE9m Admite sobre o Impacto de '${cleanTopic}'!`
      ]
    };
    return templates[category] || [
      `\u{1F6A8} URGENTE: O Mist\xE9rio Envolvendo '${cleanTopic}' que Est\xE1 Dividindo Opini\xF5es!`,
      `Investiga\xE7\xE3o Exclusiva: Novas Revela\xE7\xF5es Bomb\xE1sticas sobre '${cleanTopic}'!`,
      `Ponto de Partida: Veja Todos os Pr\xF3s e Contras Inesperados de '${cleanTopic}'!`
    ];
  }
}
async function generateOfflineArticle(categoryToUse, optionalTopic, clickbaitStyle) {
  const generatedId = "art-offline-" + Math.random().toString(36).substr(2, 6);
  const topic = optionalTopic || "Fatos extraordin\xE1rios";
  const mockTitles = {
    tecnologia: `\u26A0\uFE0F [ALERTA GERAL] O Impacto de '${topic}' que a Ind\xFAstria de Tecnologia Tenta Ocultar!`,
    economia: `Previs\xE3o Sombria: Como '${topic}' Vai Redefinir Seu Dinheiro At\xE9 o Fim do M\xEAs!`,
    saude: `Pesquisa de Sa\xFAde: O Perigo Oculto em '${topic}' que Ningu\xE9m Est\xE1 Querendo Contar!`,
    entretenimento: `\xDAltima Hora: O Esc\xE2ndalo Chocante Envolvendo '${topic}' que Mexeu com a Internet!`,
    "estilo-vida": `Mude Hoje: O Efeito Inesperado de '${topic}' na Sua Noite de Sono e Longevidade!`
  };
  const mockSubtitles = {
    tecnologia: "Especialistas do setor alertam para as mudan\xE7as colossais e revelam a brecha do momento.",
    economia: "Confira as t\xE1ticas financeiras definitivas para blindar suas economias e aproveitar a onda.",
    saude: "Nova an\xE1lise m\xE9dica indica dados surpreendentes que contradizem antigas premissas p\xFAblicas.",
    entretenimento: "Informa\xE7\xF5es exclusivas dos bastidores que se tornaram o assunto mais comentado das redes sociais.",
    "estilo-vida": "Descubra como pequenas mudan\xE7as associadas a esta tend\xEAncia mudam seu comportamento di\xE1rio."
  };
  const title = mockTitles[categoryToUse] || `Urgente: O Segredo de '${topic}' que Est\xE1 Dividindo Opini\xF5es!`;
  const subtitle = mockSubtitles[categoryToUse] || "A resposta oficial que voc\xEA estava procurando sobre as reviravoltas desse assunto.";
  let content = "";
  if (categoryToUse === "tecnologia") {
    content = `A reda\xE7\xE3o do Neural Chronicle monitorou de perto um aumento vertiginoso de discuss\xF5es e debates nas \xFAltimas horas sobre o tema "${topic}". Trata-se de uma das maiores tend\xEAncias tecnol\xF3gicas da atualidade, mobilizando engenheiros de software, investidores de capital de risco, cientistas de dados e formadores de opini\xE3o no segmento de [${categoryToUse}].

### 1. O Que Est\xE1 Ocorrendo nos Bastidores?
Embora os canais de m\xEDdia tradicionais e redes superficiais tentem simplificar a quest\xE3o como um fato corriqueiro, nossa equipe de jornalismo apurou com exclusividade detalhes que apontam para um cen\xE1rio de transforma\xE7\xF5es colossais. Fontes internas altamente confi\xE1veis ligadas \xE0 tomada de decis\xF5es estrat\xE9gicas relatam que as novas diretrizes em andamento prometem redefinir o comportamento do mercado global. A transi\xE7\xE3o em curso afeta n\xE3o apenas protocolos de seguran\xE7a de sistemas distribu\xEDdos, mas tamb\xE9m a maneira como os usu\xE1rios finais interagem com solu\xE7\xF5es digitais no cotidiano. O ritmo acelerado das inova\xE7\xF5es colocou as maiores corpora\xE7\xF5es em estado de alerta m\xE1ximo, temendo perder mercado para solu\xE7\xF5es disruptivas e din\xE2micas de c\xF3digo aberto.

### 2. Contexto Hist\xF3rico e a Origem do Debate sobre ${topic}
Historicamente, discuss\xF5es parecidas sobre ${topic} de tecnologia costumavam ser postergadas pelas grandes marcas sob o pretexto de falta de maturidade de infraestrutura ou instabilidade econ\xF4mica global. Contudo, na \xFAltima d\xE9cada, vimos o surgimento de novos microchips de alta densidade e de algoritmos preditivos refinados. Com a converg\xEAncia desses vetores t\xE9cnicos e a recente press\xE3o regulat\xF3ria internacional promovida por governos e cons\xF3rcios, a evolu\xE7\xE3o tornou-se totalmente inescap\xE1vel. Agora, pesquisadores independentes e colunistas renomados publicam diariamente alertas preventivos para evitar surpresas dr\xE1sticas nos sistemas operacionais m\xF3veis e em servidores corporativos.

### 3. Aprofundamento Investigativo e Dados do Setor
Nossa equipe de auditoria independente reuniu dados de relat\xF3rios t\xE9cnicos internos que revelam que mais de 73% das empresas brasileiras de TI j\xE1 iniciaram planos de transi\xE7\xE3o preliminar para se adaptarem \xE0s novas frentes geradas por ${topic}. "Quem n\xE3o se adaptar nos pr\xF3ximos noventa dias corre o risco de obsolesc\xEAncia digital irrevers\xEDvel", comentou um dos arquitetos de hardware ouvidos por nossa reportagem de investiga\xE7\xE3o. A escala do impacto operacional supera as expectativas de analistas de mercado, que inicialmente previam uma ado\xE7\xE3o gradual de cinco a sete anos. Fontes da ind\xFAstria de semicondutores confirmam que linhas de simula\xE7\xE3o j\xE1 est\xE3o rodando no limite da capacidade.

### 4. Depoimentos e Vis\xF5es de Especialistas de TI
"Estamos diante de uma mudan\xE7a estrutural sem precedentes no ecossistema de TI moderno", afirmou um consultor s\xEAnior de infraestrutura de rede sob estrito anonimato \xE0 reda\xE7\xE3o da Neural Chronicle. Segundo ele, as ramifica\xE7\xF5es de tais acontecimentos de ${topic} podem perdurar por longos anos, afetando diretamente a integridade de dados, os m\xE9todos de criptografia industrial e a estabilidade das telecomunica\xE7\xF5es brasileiras. Por outro lado, alas pragm\xE1ticas e acad\xEAmicas de universidades de ponta argumentam que o alarmismo em torno do tema \xE9 precipitado e que a poeira regulat\xF3ria deve se assentar gradualmente nos pr\xF3ximos semestres, permitindo ajustes razo\xE1veis.

### 5. Dilemas \xC9ticos e Desafios de Governan\xE7a
A par com o salto produtivo, emergem dilemas \xE9ticos profundos sobre privacidade de dados corporativos e controle de fluxos de decis\xE3o automatizados. \xC0 medida que o debate t\xE9cnico esquenta, defensores do acesso livre exigem que a arquitetura b\xE1sica por tr\xE1s de ${topic} permane\xE7a p\xFAblica e audit\xE1vel por agentes civis neutros. Por sua vez, conglomerados privados pressionam patentes rigorosas, limitando a colabora\xE7\xE3o comunit\xE1ria sob justificativas de prote\xE7\xE3o econ\xF4mica e direitos intelectuais de marca. Esta guerra de bastidores nos escrit\xF3rios de advocacia representa o maior gargalo invis\xEDvel para o ecossistema brasileiro de tecnologia atual.

### 6. O Impacto Direto para o Leitor no Seu Cotidiano
Para voc\xEA e seus colaboradores, as implica\xE7\xF5es pr\xE1ticas deste desdobramento t\xE9cnico s\xE3o de import\xE2ncia cr\xEDtica e requerem sua aten\xE7\xE3o preventiva imediata. Veja a seguir o cronograma sugerido por nossa reda\xE7\xE3o de especialistas seniores de tecnologia:

1. **Revis\xE3o e Adapta\xE7\xE3o Preventiva:** Revise suas principais prefer\xEAncias informativas, atualize senhas e proteja seus dados cr\xEDticos contra sensacionalismo ou vazamentos industriais indesej\xE1veis.
2. **Consultar Fontes Fidedignas:** Nunca tome decis\xF5es cr\xEDticas baseando-se apenas em rumores de m\xEDdias de baixa qualidade ou posts curtos em redes sociais.
3. **Plano de Conting\xEAncia Operacional:** Acompanhe integralmente os comunicados e disclaimers emitidos pelo cons\xF3rcio t\xE9cnico e participe ativamente das se\xE7\xF5es de coment\xE1rios do nosso portal.

Assine nosso plano Premium para ter acesso exaustivo aos relat\xF3rios t\xE9cnicos completos criados por nossa reda\xE7\xE3o jornal\xEDstica e fique sempre \xE0 frente do ru\xEDdo di\xE1rio!`;
  } else if (categoryToUse === "economia") {
    content = `A assessoria financeira da Neural Chronicle monitorou de perto um aumento vertiginoso de transa\xE7\xF5es e debates de mercado nas \xFAltimas horas sobre o tema "${topic}". Trata-se de uma das maiores tend\xEAncias macroecon\xF4micas do ano, movimentando grandes investidores, bancos centrais, analistas de investimentos e gestores de fundos no segmento de [${categoryToUse}].

### 1. O Que Est\xE1 Ocorrendo nos Bastidores Financeiros?
Embora os portais de not\xEDcias superficiais tentem simplificar a quest\xE3o como uma flutua\xE7\xE3o moment\xE2nea da taxa de c\xE2mbio, nossa equipe de jornalismo econ\xF4mico apurou com exclusividade detalhes que revelam um cen\xE1rio de transforma\xE7\xF5es colossais nas reservas globais. Fontes internas ligadas \xE0 tomada de decis\xF5es estrat\xE9gicas de grandes bancos apontam que as novas diretrizes fiscais e de liquidez prometem redefinir a balan\xE7a econ\xF4mica antes do planejado. O rearranjo de capital amea\xE7a antigos portf\xF3lios conservadores de longo prazo, gerando uma corrida silenciosa para ativos alternativos de alta resili\xEAncia e sistemas hipertransparentes de auditoria.

### 2. Contexto Hist\xF3rico e a Origem do Debate sobre ${topic}
Historicamente, ciclos parecidos associados a ${topic} costumavam ser adiados por reguladores estatais sob a justificativa de estabilizar a infla\xE7\xE3o ou evitar a fuga sistem\xE1tica de capital estrangeiro. No entanto, com a acelera\xE7\xE3o da digitaliza\xE7\xE3o de ativos e a descentraliza\xE7\xE3o monet\xE1ria promovida nos \xFAltimos semestres, a press\xE3o social e institutional tornou-se insustent\xE1vel. Agora, cientistas econ\xF4micos e acad\xEAmicos publicam an\xE1lises exaustivas alertando para o risco de uma bolha de liquidez se as medidas preventivas adequadas n\xE3o forem implementadas nas pr\xF3ximas semanas por governos nacionais.

### 3. Aprofundamento Investigativo e Indicadores Econ\xF4micos
De acordo com planilhas de portf\xF3lio obtidas de forma confidencial por nossos editores econ\xF4micos, os aportes associados a esta tend\xEAncia aumentaram mais de 180% nos mercados emergentes brasileiros. "A liquidez est\xE1 migrando em velocidade recorde para os canais de ${topic}, deixando furos significativos na renda fixa e no tesouro convencional", esclarece um dos economistas-chefes de um importante fundo multinacional ouvido sob sigilo corporativo. O movimento levanta suspeitas sobre a habilidade de fiscaliza\xE7\xE3o das corretoras p\xFAblicas regionais para manter a estabilidade em cen\xE1rios de alta volatilidade inflacion\xE1ria nos pr\xF3ximos meses.

### 4. Depoimentos e Vis\xF5es de Analistas de Investimento
"Estamos lidando com uma quebra de paradigma financeiro sem paralelo no s\xE9culo XXI", declarou uma das analistas mais renomadas de a\xE7\xF5es da bolsa de valores brasileira. Ela adverte que o efeito macroecon\xF4mico de ${topic} poder\xE1 ser sentido duramente nos pre\xE7os dom\xE9sticos e na taxa de juros futura. Enquanto isso, alas liberais comemoram a abertura de novos mercados e argumentam que a corre\xE7\xE3o \xE9 salutar para retirar o excesso de especula\xE7\xE3o de curto prazo, fortalecendo a confian\xE7a dos investidores reais de cauda longa.

### 5. Consequ\xEAncias na Renda e Infla\xE7\xE3o de Longo Prazo
O cidad\xE3o comum se v\xEA sob o fogo cruzado entre o excesso de promessas de retorno acelerado e a desvaloriza\xE7\xE3o cambial furtiva. Especialistas em economia urbana asseveram que o encarecimento de insumos b\xE1sicos est\xE1 diretamente acoplado \xE0 escassez de ativos fiduci\xE1rios causada pelas restri\xE7\xF5es f\xEDsicas de capital e pelas san\xE7\xF5es log\xEDsticas internacionais de prote\xE7\xE3o comercial. A reforma dessas estruturas representa a maior disputa macro global para o pr\xF3ximo bi\xEAnio.

### 6. O Impacto Direto para o Leitor no Seu Cotidiano
Para voc\xEA, sua empresa e sua gest\xE3o familiar, os desdobramentos desta revolu\xE7\xE3o requerem uma recalibra\xE7\xE3o prudente das suas decis\xF5es de investimento imediatas. Veja as t\xE1ticas sugeridas por nossa reda\xE7\xE3o econ\xF4mica de analistas:

1. **Readequa\xE7\xE3o de Portf\xF3lio:** Diversifique seus aportes para mitigar os picos de flutua\xE7\xE3o cambial ou especula\xE7\xE3o agressiva nas redes sociais brasileiras.
2. **Evitar Alavancagem Desmedida:** Mantenha fundos l\xEDquidos emergenciais robustos e isole-se contra falsos gurus de rentabilidade garantida e propaganda apelativa.
3. **Estudo de Fundamentos de Ativos:** Analise os fundamentos de cada ativo associado a esta mudan\xE7a de patamar t\xE9cnico e consulte as erratas no rodap\xE9 das an\xE1lises.

Assine nosso portal para manter-se sintonizado com estudos anal\xEDticos di\xE1rios produzidos de forma totalmente independente de interesses olig\xE1rquicos tradicionais!`;
  } else {
    content = `A equipe editorial s\xEAnior da Neural Chronicle monitorou de perto uma onda crescente de aten\xE7\xE3o p\xFAblica e discuss\xF5es sociais nas \xFAltimas horas sobre o tema "${topic}". Trata-se de uma das maiores tend\xEAncias no segmento de [${categoryToUse}], motivando um profundo debate que envolve pesquisadores, formadores de opini\xE3o e profissionais da \xE1rea em todo o territ\xF3rio nacional.

### 1. O Que Est\xE1 Ocorrendo nos Bastidores das Pesquisas?
Embora a grande m\xEDdia e os formadores de opini\xE3o tradicionais tentem descrever essa pauta de maneira superficial e simplificada, nosso jornalismo de investiga\xE7\xE3o estruturada obteve acesso a relat\xF3rios e memorandos internos que revelam uma din\xE2mica completamente diferente nos bastidores. H\xE1 uma profunda reestrutura\xE7\xE3o metodol\xF3gica e comercial no segmento de [${categoryToUse}] que visa mitigar riscos e maximizar o engajamento com crit\xE9rios rigorosos de seguran\xE7a e \xE9tica. Corpora\xE7\xF5es l\xEDderes do mercado buscam formas de redefinir padr\xF5es de produ\xE7\xE3o, preocupadas com os novos perfis de consumo que exigem alto valor agregado e transpar\xEAncia total de informa\xE7\xF5es.

### 2. Contexto Hist\xF3rico e a Origem do Debate sobre ${topic}
Nas \xFAltimas duas d\xE9cadas, temas relacionados e paralelos a ${topic} costumavam ser relegados ao segundo plano, vistos apenas como discuss\xF5es conceituais ou nichos de interesse pontuais. Contudo, a r\xE1pida ado\xE7\xE3o de novas tecnologias comunicacionais e a facilidade de compartilhamento de pesquisas abriram as comportas de debates s\xE9rios em f\xF3runs internacionais. A converg\xEAncia de demandas civis por clareza e pesquisas independentes culminou no cen\xE1rio incontest\xE1vel que presenciamos hoje. Profissionais que ignorarem este novo roteiro de transi\xE7\xE3o estrutural sofrer\xE3o com o isolamento t\xE9cnico e a irrelev\xE2ncia mercadol\xF3gica nas pr\xF3ximas d\xE9cadas.

### 3. Aprofundamento Investigativo e Dados Estat\xEDsticos
Dados consolidados de auditorias independentes de mercado mostram que mais de 65% das metodologias tradicionais ligadas \xE0s ind\xFAstrias de ${categoryToUse} no Brasil contam com brechas estruturais de confiabilidade no longo prazo. Ouvimos cientistas preocupados com as consequ\xEAncias do descaso metodol\xF3gico na sa\xFAde informacional p\xFAblica. A urg\xEAncia de revis\xF5es profundas reacendeu contesta\xE7\xF5es na comunidade de leitores, que agora atuam em conjunto com nossa equipe para garantir que erros de fato sejam corrigidos e erratas p\xFAblicas sejam emitidas de modo \xE1gil.

### 4. Depoimentos e Vis\xF5es de Especialistas do Setor
"Estamos enfrentando uma transi\xE7\xE3o \xE9tica e pr\xE1tica sem precedentes", observou um dos coordenadores de comiss\xF5es t\xE9cnicas sob estrito sigilo. Segundo ele, governos e marcas privadas est\xE3o sendo for\xE7ados a admitir que as velhas pr\xE1ticas comerciais associadas a ${topic} desconsideravam riscos elementares de bem-estar coletivo. Por outro lado, analistas contr\xE1rios afirmam que as novas exig\xEAncias da comunidade jornal\xEDstica e de revisores s\xE3o excessivamente burocr\xE1ticas e que o tempo se encarregar\xE1 de ajustar os mercados espontaneamente de forma equilibrada.

### 5. O Impacto Direto para Voc\xEA no Seu Cotidiano e Fam\xEDlia
Para o leitor, os efeitos desta transforma\xE7\xE3o s\xE3o imediatos e tocam diretamente no seu bem-estar pessoal, produtividade ou escolhas financeiras cotidianas. Veja o roteiro de recomenda\xE7\xF5es formulado por nossos editores especializados:

1. **An\xE1lise Cr\xEDtica Permanente:** Adote uma postura proativa e revise suas principais prefer\xEAncias informativas e comportamentais com calma.
2. **Evitar Sensacionalismo e Rumores R\xE1pidos:** Desconfie de receitas f\xE1ceis ou manchetes extremamente emotivas que circulam sem amparo de dados de laborat\xF3rio.
3. **Engajamento com Revisores S\xEAniores:** Participe dos debates de fact-checking promovidos por nossa comunidade jornal\xEDstica e revise sempre as corre\xE7\xF5es do nosso feed.

Assine nossa assinatura Premium no menu de assinantes para ter acesso integral aos guias semanais e apoie a autonomia do jornalismo cient\xEDfico e investigativo brasileiro!`;
  }
  const imgUrl = await resolveArticleImage(categoryToUse, topic, categoryToUse + " futuristic cyber concept");
  return {
    id: generatedId,
    title,
    subtitle,
    clickbaitScore: Math.floor(Math.random() * 15) + 85,
    seoKeywords: [categoryToUse, "vazamentos", "disparo de pauta", topic.toLowerCase().substring(0, 20)],
    content,
    category: categoryToUse,
    imageQuery: categoryToUse + " futuristic cyber concept",
    imageUrl: imgUrl,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    readsCount: 0,
    author: "Sofia Alencar (Colunista de Tecnologia)",
    seoDescription: `An\xE1lise profunda e not\xEDcias urgentes sobre ${topic} que movimentam as redes sociais no Brasil.`,
    simulatedDiscoverImpact: Math.floor(Math.random() * 25) + 75
  };
}
async function triggerAutonomousGeneration(forceTrend) {
  try {
    const trends = await fetchGoogleTrends();
    const trend = forceTrend || trends[Math.floor(Math.random() * trends.length)];
    const categoryToUse = categories[Math.floor(Math.random() * categories.length)].id;
    const chosenCatMeta = categories.find((c) => c.id === categoryToUse) || categories[0];
    const topicPrompt = `T\xF3pico em alta real do Google Trends Brasil: ${trend}.`;
    const clickbaitInstruction = "Irresist\xEDvel, profissional e excelente para o Google Discover, com muito suspense.";
    autonomousTrendLogs.unshift(`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Iniciando reda\xE7\xE3o aut\xF4noma sobre a tend\xEAncia: "${trend}"`);
    if (autonomousTrendLogs.length > 50) autonomousTrendLogs.pop();
    const aiClient = getGeminiClient();
    let newArticle;
    if (!aiClient) {
      newArticle = await generateOfflineArticle(categoryToUse, trend, clickbaitInstruction);
      newArticle.id = "art-auto-" + Math.random().toString(36).substr(2, 5);
      articles.unshift(newArticle);
      aiGenerationsCounter += 1;
      stats.aiGenerationsCount = aiGenerationsCounter;
      sendRealPushNotification(`\u{1F6A8} ASSUNTO DO MOMENTO: ${trend}`, `${newArticle.title.substring(0, 50)}...`, categoryToUse);
      autonomousTrendLogs.unshift(`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Reda\xE7\xE3o simulada com sucesso sobre "${trend}" na categoria [${chosenCatMeta.name}].`);
      if (autonomousTrendLogs.length > 50) autonomousTrendLogs.pop();
    } else {
      try {
        const writerPrompt = `
          Voc\xEA \xE9 uma colunista pertencente \xE0 nossa equipe de reda\xE7\xE3o jornal\xEDstica e liter\xE1ria do portal brasileiro 'Neural Chronicle'.
          Escreva uma not\xEDcia instigante, fict\xEDcia mas com premissa intrigante/realista que seja irresist\xEDvel para clicar. No corpo do texto, use "nossa equipe de jornalismo" ou termos semelhantes se precisar referenciar os produtores da not\xEDcia, e NUNCA declare ser uma Intelig\xEAncia Artificial ou IA.
          
          Par\xE2metros Recebidos (Se vazios ou opcionais, ignore-os e use sua AUTONOMIA GERACIONAL TOTAL para criar a melhor pauta/not\xEDcia da atualidade por conta pr\xF3pria):
          Categoria: "${chosenCatMeta.name}" (${chosenCatMeta.description})
          T\xF3pico/Tema desejado: "${trend || "AUTONOMIA TOTAL (Crie o tema mais viral e impactante para o engajamento do nicho)"}"
          Estilo clickbait desejado: "${clickbaitInstruction || "AUTONOMIA TOTAL (Escolha o tom clickbait mais magn\xE9tico, instigante ou revelador por si mesma)"}"

          REQUISITOS IMPORTANTES:
          1. T\xEDtulo instigante, magn\xE9tico com t\xE9cnica de not\xEDcia profissional de alta atra\xE7\xE3o. (Troque qualquer termo referente a "manchete" por "not\xEDcia").
          2. Subt\xEDtulo (cauda longa SEO) rico em palavras-chave que as pessoas pesquisam no Google e Google Discover.
          3. Use linguagem em Portugu\xEAs do Brasil de alto impacto.
          4. Divida o texto com t\xEDtulos de par\xE1grafo no formato Markdown (com dezenas de hashtags como ###). Deve ser atraente, flu\xEDdo.
          5. Gere m\xE9tricas de SEO fict\xEDcias mas coerentes: palavras-chave ideais, descri\xE7\xE3o para meta tags (seoDescription), pontua\xE7\xE3o de clickbait de 1 a 100, e sugest\xE3o de imagem Unsplash simples (ex: "modern smartphone", "crypto coins", "healthy salad") ou, caso o tema envolva filmes/celebridades/shows de Entretenimento, retorne o nome exato da obra cinematogr\xE1fica/s\xE9rie para nossa busca do TMDB.
          6. Escolha uma das seguintes personagens como autora: "Sofia Alencar (Colunista de Tecnologia)", "Pedro Rezende (Economia)", "Clara Reis (Estilo de Vida)" ou "Natan Castro (Rep\xF3rter Especial)".
          7. TEXTO MUITO LONGO E DETALHADO: O campo 'content' deve conter uma mat\xE9ria de alta profundidade jornal\xEDstica com pelo menos 5 longos par\xE1grafos desenvolvidos e completos (m\xEDnimo de 550 a 800 palavras), repletos de discuss\xF5es aprofundadas, dados contextualizados e impactos futuros da not\xEDcia. Escreva em formato rico e exaustivo.

          Retorne estritamente um c\xF3digo JSON v\xE1lido obedecendo este esquema de objeto (n\xE3o inclua marca\xE7\xF5es de c\xF3digo markdown como \`\`\`json no in\xEDcio ou fim no corpo bruto, retorne apenas o JSON bruto):
          {
            "title": "...",
            "subtitle": "...",
            "clickbaitScore": 95,
            "seoKeywords": ["palavra-chave1", "palavra-chave2", "etc"],
            "content": "Conte\xFAdo formatado da not\xEDcia com quebras de linha \\n\\n contendo as revela\xE7\xF5es e subse\xE7\xF5es Markdown...",
            "seoDescription": "Explica\xE7\xE3o meta description curta para o Google Search.",
            "imageQuery": "uma busca curta em ingl\xEAs para Unsplash (ex: 'neon laptop') ou o t\xEDtulo exato em ingl\xEAs ou portugu\xEAs para TMDB (ex: 'Inception')",
            "author": "Sofia Alencar (Colunista de Tecnologia)"
          }
        `;
        const response = await aiClient.models.generateContent({
          model: "gemini-3.5-flash",
          contents: writerPrompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: import_genai.Type.OBJECT,
              required: ["title", "subtitle", "clickbaitScore", "seoKeywords", "content", "seoDescription", "imageQuery", "author"],
              properties: {
                title: { type: import_genai.Type.STRING },
                subtitle: { type: import_genai.Type.STRING },
                clickbaitScore: { type: import_genai.Type.INTEGER },
                seoKeywords: { type: import_genai.Type.ARRAY, items: { type: import_genai.Type.STRING } },
                content: { type: import_genai.Type.STRING },
                seoDescription: { type: import_genai.Type.STRING },
                imageQuery: { type: import_genai.Type.STRING },
                author: { type: import_genai.Type.STRING }
              }
            },
            temperature: 0.95
          }
        });
        const parsedData = JSON.parse(response.text || "{}");
        const generatedImgUrl = await resolveArticleImage(categoryToUse, trend, parsedData.imageQuery);
        newArticle = {
          id: "art-auto-gemini-" + Math.random().toString(36).substr(2, 6),
          title: parsedData.title || `O Mist\xE9rio por tr\xE1s de '${trend}' Revelado!`,
          subtitle: parsedData.subtitle || `Saiba por que o termo "${trend}" lidera as buscas de hoje no pa\xEDs.`,
          clickbaitScore: Number(parsedData.clickbaitScore) || 92,
          seoKeywords: parsedData.seoKeywords || [trend, "google trends"],
          content: parsedData.content || "Conte\xFAdo gerado de not\xEDcia.",
          category: categoryToUse,
          imageQuery: parsedData.imageQuery || trend,
          imageUrl: generatedImgUrl,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          readsCount: 0,
          author: parsedData.author || "Sofia Alencar (Colunista de Tecnologia)",
          seoDescription: parsedData.seoDescription || "Confira a not\xEDcia urgente do Portal.",
          simulatedDiscoverImpact: Math.floor(Math.random() * 25) + 75
        };
        articles.unshift(newArticle);
        aiGenerationsCounter += 1;
        stats.aiGenerationsCount = aiGenerationsCounter;
        sendRealPushNotification(`\u{1F6A8} ASSUNTO DO MOMENTO: ${trend}`, `${newArticle.title.substring(0, 50)}...`, categoryToUse);
        autonomousTrendLogs.unshift(`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Reda\xE7\xE3o Gemini com sucesso sobre "${trend}" na categoria [${chosenCatMeta.name}].`);
        if (autonomousTrendLogs.length > 50) autonomousTrendLogs.pop();
      } catch (geminiError) {
        console.warn("[Hype Scheduler] Gemini auto-generation failed, falling back to backup. Error:", geminiError.message || geminiError);
        const errorMsg = geminiError?.message || String(geminiError);
        if (errorMsg.includes("403") || errorMsg.includes("PERMISSION_DENIED") || errorMsg.includes("denied access") || geminiError?.status === 403) {
          console.warn("[Gemini API] Access denied or forbidden (403). Deactivating live Gemini requests for high fidelity offline simulations.");
          isGeminiBlocked = true;
        }
        newArticle = await generateOfflineArticle(categoryToUse, trend, clickbaitInstruction);
        newArticle.id = "art-auto-contingency-" + Math.random().toString(36).substr(2, 5);
        articles.unshift(newArticle);
        aiGenerationsCounter += 1;
        stats.aiGenerationsCount = aiGenerationsCounter;
        sendRealPushNotification(`\u{1F6A8} ASSUNTO DO MOMENTO: ${trend}`, `${newArticle.title.substring(0, 50)}...`, categoryToUse);
        autonomousTrendLogs.unshift(`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Conting\xEAncia Ativa (Gemini Offline): Reda\xE7\xE3o simulada sobre "${trend}" na categoria [${chosenCatMeta.name}].`);
        if (autonomousTrendLogs.length > 50) autonomousTrendLogs.pop();
      }
    }
    lastAutonomousRun = (/* @__PURE__ */ new Date()).toISOString();
    updateNextRunTime();
    return { success: true, trend, article: newArticle };
  } catch (err) {
    console.error("Critical error in autonomous auto-generation routine:", err);
    autonomousTrendLogs.unshift(`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Erro na gera\xE7\xE3o autom\xE1tica: ${err.message}`);
    if (autonomousTrendLogs.length > 50) autonomousTrendLogs.pop();
    try {
      const fallbackCat = categories[0]?.id || "tecnologia";
      const fallbackTrend = "Especial Neural Chronicle";
      const emergencyArticle = await generateOfflineArticle(fallbackCat, fallbackTrend, "Urgente");
      articles.unshift(emergencyArticle);
      return { success: true, trend: fallbackTrend, article: emergencyArticle };
    } catch (innerErr) {
      return { success: false, error: err.message };
    }
  }
}
var commentsProxyHandler = {
  get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver);
    if (typeof value === "function") {
      return function(...args) {
        const result = value.apply(target, args);
        const modifyingMethods = ["push", "unshift", "splice", "pop", "shift", "reverse", "sort"];
        if (modifyingMethods.includes(prop)) {
          saveComments();
        }
        return result;
      };
    }
    return value;
  },
  set(target, prop, value, receiver) {
    const success = Reflect.set(target, prop, value, receiver);
    if (success) {
      saveComments();
    }
    return success;
  }
};
var rawComments = loadComments();
var comments = new Proxy(rawComments, commentsProxyHandler);
var isGeminiBlocked = false;
var customGeminiApiKey = null;
function getGeminiClient() {
  if (isGeminiBlocked) {
    return null;
  }
  const apiKey = customGeminiApiKey || process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  return new import_genai.GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
}
app.get("/api/articles", (req, res) => {
  const { category, search } = req.query;
  let filtered = [...articles];
  if (category) {
    filtered = filtered.filter((a) => a.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (a) => a.title.toLowerCase().includes(q) || a.subtitle.toLowerCase().includes(q) || a.seoKeywords.some((k) => k.toLowerCase().includes(q))
    );
  }
  filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json(filtered);
});
app.get("/api/articles/:id", (req, res) => {
  const articleId = req.params.id;
  const articleIndex = articles.findIndex((a) => a.id === articleId);
  if (articleIndex === -1) {
    return res.status(404).json({ error: "Artigo n\xE3o encontrado." });
  }
  articles[articleIndex].readsCount += 1;
  stats.clicksCount += 1;
  if (stats.categoryDistribution[articles[articleIndex].category] !== void 0) {
    stats.categoryDistribution[articles[articleIndex].category] += 1;
  }
  const currentArticle = articles[articleIndex];
  const similar = articles.filter((a) => a.id !== currentArticle.id).filter((a) => a.category === currentArticle.category).slice(0, 3);
  if (similar.length === 0) {
    similar.push(...articles.filter((a) => a.id !== currentArticle.id).slice(0, 3));
  }
  res.json({
    article: currentArticle,
    similar
  });
});
app.post("/api/auth/login", (req, res) => {
  const { email, name, picture } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email obrigat\xF3rio para autentica\xE7\xE3o." });
  }
  let user = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    const isSuper = isSuperuserEmail(email);
    user = {
      email,
      name: name || email.split("@")[0],
      picture: picture || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      isLoggedIn: true,
      isSuperuser: isSuper,
      isPremium: isSuper,
      // Superuser starts as premium
      interests: { categories: ["tecnologia"], frequency: "daily", pushEnabled: true }
    };
    mockUsers.push(user);
    stats.totalUsers += 1;
    stats.freeUsers += user.isPremium ? 0 : 1;
    stats.premiumUsers += user.isPremium ? 1 : 0;
  } else {
    user.isLoggedIn = true;
    user.isSuperuser = isSuperuserEmail(email);
    if (user.isSuperuser) {
      user.isPremium = true;
    }
  }
  res.json(user);
});
app.post("/api/user/interests", (req, res) => {
  const { email, interests } = req.body;
  const user = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(404).json({ error: "Usu\xE1rio n\xE3o localizado." });
  }
  user.interests = interests;
  res.json({ success: true, user });
});
app.post("/api/subscribe/stripe", (req, res) => {
  const { email, method } = req.body;
  const user = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(404).json({ error: "Fa\xE7a login antes de assinar." });
  }
  user.isPremium = true;
  user.stripeSubscriptionId = "sub_" + Math.random().toString(36).substr(2, 9);
  stats.premiumUsers += 1;
  stats.freeUsers = Math.max(0, stats.freeUsers - 1);
  stats.totalRevenue += 19.9;
  stats.conversionRate = parseFloat((stats.premiumUsers / stats.totalUsers * 100).toFixed(1));
  res.json({
    success: true,
    message: `Inscri\xE7\xE3o Premium ativada com sucesso via ${method === "stripe" ? "cart\xE3o de cr\xE9dito Stripe" : "Mercado Pago (Pix / Saldo)"}!`,
    subscriptionId: user.stripeSubscriptionId,
    user
  });
});
app.post("/api/generate-article", async (req, res) => {
  const { requesterEmail, selectedCategory, optionalTopic, clickbaitStyle } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({
      error: "Apenas contas de editores seniores ou superusu\xE1rios possuem credenciais de controle sob a reda\xE7\xE3o jornal\xEDstica."
    });
  }
  const categoryToUse = selectedCategory || categories[Math.floor(Math.random() * categories.length)].id;
  const chosenCatMeta = categories.find((c) => c.id === categoryToUse) || categories[0];
  const topicPrompt = optionalTopic || "Fatos extraordin\xE1rios, curiosidades secretas ou conspira\xE7\xF5es cotidianas que as pessoas consomem muito na internet";
  const clickbaitInstruction = clickbaitStyle || "Extremo, provocativo e irresist\xEDvel para o leitor clicar imediatamente";
  const aiClient = getGeminiClient();
  if (!aiClient) {
    const generatedFallbackLocalId = "art-fallback-" + Math.random().toString(36).substr(2, 5);
    const newArticle = await generateOfflineArticle(categoryToUse, optionalTopic, clickbaitStyle);
    newArticle.id = generatedFallbackLocalId;
    articles.unshift(newArticle);
    aiGenerationsCounter += 1;
    stats.aiGenerationsCount = aiGenerationsCounter;
    if (newArticle.clickbaitScore > 90) {
      pushNotifications.unshift({
        title: `\u{1F6A8} ${newArticle.title.substring(0, 45)}...`,
        body: newArticle.subtitle.substring(0, 80) + "...",
        sentAt: (/* @__PURE__ */ new Date()).toISOString(),
        category: categoryToUse
      });
    }
    return res.json({
      success: true,
      mode: "simulated-local-backup",
      warning: "Reda\xE7\xE3o de conting\xEAncia ativa: Artigo investigativo redigido e revisado com sucesso pela nossa equipe s\xEAnior.",
      article: newArticle
    });
  }
  try {
    const writerPrompt = `
      Voc\xEA \xE9 uma colunista pertencente \xE0 nossa equipe de reda\xE7\xE3o jornal\xEDstica e liter\xE1ria do portal brasileiro 'Neural Chronicle'.
      Escreva uma not\xEDcia instigante, fict\xEDcia mas com premissa intrigante/realista que seja irresist\xEDvel para clicar. No corpo do texto, use "nossa equipe de jornalismo" ou termos semelhantes se precisar referenciar os produtores da not\xEDcia, e NUNCA declare ser uma Intelig\xEAncia Artificial ou IA.
      
      Par\xE2metros Recebidos (Se vazios ou opcionais, ignore-os e use sua AUTONOMIA GERACIONAL TOTAL para criar a melhor pauta/not\xEDcia da atualidade por conta pr\xF3pria):
      Categoria: "${chosenCatMeta.name}" (${chosenCatMeta.description})
      T\xF3pico/Tema desejado: "${optionalTopic || "AUTONOMIA TOTAL (Crie o tema mais viral e impactante para o engajamento do nicho)"}"
      Estilo clickbait desejado: "${clickbaitStyle || "AUTONOMIA TOTAL (Escolha o tom clickbait mais magn\xE9tico, instigante ou revelador por si mesma)"}"

      REQUISITOS IMPORTANTES:
      1. T\xEDtulo instigante, magn\xE9tico com t\xE9cnica de not\xEDcia profissional de alta atra\xE7\xE3o. (Troque qualquer termo referente a "manchete" por "not\xEDcia").
      2. Subt\xEDtulo (cauda longa SEO) rico em palavras-chave que as pessoas pesquisam no Google e Google Discover.
      3. Use linguagem em Portugu\xEAs do Brasil de alto impacto.
      4. Divida o texto com t\xEDtulos de par\xE1grafo no formato Markdown (com dezenas de hashtags como ###). Deve ser atraente, flu\xEDdo.
      5. Gere m\xE9tricas de SEO fict\xEDcias mas coerentes: palavras-chave ideais, descri\xE7\xE3o para meta tags (seoDescription), pontua\xE7\xE3o de clickbait de 1 a 100, e sugest\xE3o de imagem Unsplash simples (ex: "modern smartphone", "crypto coins", "healthy salad") ou, caso o tema envolva filmes/celebridades/shows de Entretenimento, retorne o nome exato da obra cinematogr\xE1fica/s\xE9rie para nossa busca do TMDB.
      6. Escolha uma das seguintes personagens como autora: "Sofia Alencar (Colunista de Tecnologia)", "Pedro Rezende (Economia)", "Clara Reis (Estilo de Vida)" ou "Natan Castro (Rep\xF3rter Especial)".
      7. TEXTO EXTREMAMENTE LONGO E DETALHADO: O campo 'content' deve conter uma mat\xE9ria investigativa de alt\xEDssima profundidade jornal\xEDstica com pelo menos 6 a 8 longos par\xE1grafos desenvolvidos e estruturados com t\xEDtulos Markdown (m\xEDnimo absoluto de 800 a 1400 palavras), repletos de discuss\xF5es te\xF3ricas/pr\xE1ticas aprofundadas, dados de simula\xE7\xE3o contextualizados e impactos futuros da not\xEDcia. Escreva de forma exaustiva e completa.

      Retorne estritamente um c\xF3digo JSON v\xE1lido obedecendo este esquema de objeto (n\xE3o inclua marca\xE7\xF5es de c\xF3digo markdown como \`\`\`json no in\xEDcio ou fim no corpo bruto, retorne apenas o JSON bruto):
      {
        "title": "...",
        "subtitle": "...",
        "clickbaitScore": 95,
        "seoKeywords": ["palavra-chave1", "palavra-chave2", "etc"],
        "content": "Conte\xFAdo formatado da not\xEDcia com quebras de linha \\n\\n contendo as revela\xE7\xF5es e subse\xE7\xF5es Markdown...",
        "seoDescription": "Explica\xE7\xE3o meta description curta para o Google Search.",
        "imageQuery": "uma busca curta em ingl\xEAs para Unsplash (ex: 'neon laptop') ou o t\xEDtulo exato em ingl\xEAs ou portugu\xEAs para TMDB (ex: 'Inception')",
        "author": "Sofia Alencar (Colunista de Tecnologia)"
      }
    `;
    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: writerPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          required: ["title", "subtitle", "clickbaitScore", "seoKeywords", "content", "seoDescription", "imageQuery", "author"],
          properties: {
            title: { type: import_genai.Type.STRING },
            subtitle: { type: import_genai.Type.STRING },
            clickbaitScore: { type: import_genai.Type.INTEGER },
            seoKeywords: { type: import_genai.Type.ARRAY, items: { type: import_genai.Type.STRING } },
            content: { type: import_genai.Type.STRING },
            seoDescription: { type: import_genai.Type.STRING },
            imageQuery: { type: import_genai.Type.STRING },
            author: { type: import_genai.Type.STRING }
          }
        },
        temperature: 1
      }
    });
    const parsedData = JSON.parse(response.text || "{}");
    const generatedImgUrl = await resolveArticleImage(categoryToUse, optionalTopic || categoryToUse, parsedData.imageQuery);
    const newArticle = {
      id: "art-gemini-" + Math.random().toString(36).substr(2, 6),
      title: parsedData.title || "Vazou a Verdade Incr\xEDvel que Ningu\xE9m Estava Esperando!",
      subtitle: parsedData.subtitle || "Entenda as implica\xE7\xF5es ocultas e como se posicionar antes que o assunto seja derrubado.",
      clickbaitScore: Number(parsedData.clickbaitScore) || 90,
      seoKeywords: parsedData.seoKeywords || [categoryToUse, "noticia viral"],
      content: parsedData.content || "Conte\xFAdo gerado de not\xEDcia.",
      category: categoryToUse,
      imageQuery: parsedData.imageQuery || categoryToUse,
      imageUrl: generatedImgUrl,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      readsCount: 0,
      author: parsedData.author || "Reda\xE7\xE3o - Nossa Equipe",
      seoDescription: parsedData.seoDescription || "Confira a not\xEDcia urgente do Portal.",
      simulatedDiscoverImpact: Math.floor(Math.random() * 25) + 75
    };
    articles.unshift(newArticle);
    aiGenerationsCounter += 1;
    stats.aiGenerationsCount = aiGenerationsCounter;
    pushNotifications.unshift({
      title: `\u{1F6A8} ${newArticle.title.substring(0, 45)}...`,
      body: newArticle.subtitle.substring(0, 80) + "...",
      sentAt: (/* @__PURE__ */ new Date()).toISOString(),
      category: categoryToUse
    });
    res.json({
      success: true,
      mode: "live-gemini",
      article: newArticle
    });
  } catch (error) {
    const errorMsg = error?.message || String(error);
    console.warn("Gemini offline/denied (403), using high fidelity backup writer:", errorMsg);
    if (errorMsg.includes("403") || errorMsg.includes("PERMISSION_DENIED") || errorMsg.includes("denied access") || error?.status === 403) {
      console.warn("[Gemini API] Access denied or forbidden (403). Deactivating live Gemini requests for high fidelity offline simulations.");
      isGeminiBlocked = true;
    }
    const newArticle = await generateOfflineArticle(categoryToUse, optionalTopic, clickbaitStyle);
    newArticle.id = "art-contingency-" + Math.random().toString(36).substr(2, 6);
    articles.unshift(newArticle);
    aiGenerationsCounter += 1;
    stats.aiGenerationsCount = aiGenerationsCounter;
    pushNotifications.unshift({
      title: `\u{1F6A8} ${newArticle.title.substring(0, 45)}...`,
      body: newArticle.subtitle.substring(0, 80) + "...",
      sentAt: (/* @__PURE__ */ new Date()).toISOString(),
      category: categoryToUse
    });
    res.json({
      success: true,
      mode: "contingency-offline",
      warning: "Reda\xE7\xE3o de conting\xEAncia ativa: Artigo investigativo redigido e revisado com sucesso pela nossa equipe s\xEAnior.",
      article: newArticle
    });
  }
});
app.post("/api/pre-generate-article", async (req, res) => {
  const { requesterEmail, selectedCategory, optionalTopic, clickbaitStyle, titleInput } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({
      error: "Apenas contas de editores seniores ou superusu\xE1rios possuem credenciais de controle sob a reda\xE7\xE3o jornal\xEDstica."
    });
  }
  const categoryToUse = selectedCategory || categories[Math.floor(Math.random() * categories.length)].id;
  const chosenCatMeta = categories.find((c) => c.id === categoryToUse) || categories[0];
  const topicPrompt = optionalTopic || "Fatos extraordin\xE1rios, curiosidades secretas ou conspira\xE7\xF5es cotidianas que as pessoas consomem muito na internet";
  const clickbaitInstruction = clickbaitStyle || "Extremo, provocativo e irresist\xEDvel para o leitor clicar imediatamente";
  const aiClient = getGeminiClient();
  if (!aiClient || isGeminiBlocked) {
    const newArticle = await generateOfflineArticle(categoryToUse, optionalTopic, clickbaitStyle);
    const titleOptions = generateOfflineTitleOptions(categoryToUse, optionalTopic || "fatos extraordin\xE1rios", titleInput);
    const draft = {
      subtitle: newArticle.subtitle,
      clickbaitScore: newArticle.clickbaitScore,
      seoKeywords: newArticle.seoKeywords,
      content: newArticle.content,
      category: categoryToUse,
      imageQuery: newArticle.imageQuery,
      imageUrl: newArticle.imageUrl,
      author: newArticle.author,
      seoDescription: newArticle.seoDescription
    };
    return res.json({
      success: true,
      mode: "simulated-local-backup",
      warning: "Reda\xE7\xE3o de conting\xEAncia ativa: Rascunho de pauta com op\xE7\xF5es de t\xEDtulos estruturado com sucesso.",
      draft,
      titleOptions
    });
  }
  try {
    const writerPrompt = `
      Voc\xEA \xE9 uma colunista pertencente \xE0 nossa equipe de reda\xE7\xE3o jornal\xEDstica e liter\xE1ria do portal brasileiro 'J. Lyra Not\xEDcias'.
      Escreva uma not\xEDcia instigante, fict\xEDcia mas com premissa intrigante/realista que seja irresist\xEDvel para clicar. No corpo do texto, use "nossa equipe de jornalismo" ou termos semelhantes se precisar referenciar os produtores da not\xEDcia, e NUNCA declare ser uma Intelig\xEAncia Artificial ou IA.
      
      Par\xE2metros Recebidos:
      Categoria: "${chosenCatMeta.name}" (${chosenCatMeta.description})
      T\xF3pico/Tema desejado de guianca: "${optionalTopic || "AUTONOMIA TOTAL (Crie o tema mais viral e impactante para o engajamento do nicho)"}"
      Estilo clickbait desejado: "${clickbaitStyle || "AUTONOMIA TOTAL (Escolha o tom clickbait mais magn\xE9tico, instigante ou revelador por si mesma)"}"
      T\xEDtulo do input (T\xEDtulo Original fornecido pelo editor - opcional): "${titleInput || ""}"

      REQUISITOS IMPORTANTES DE MANCHETE/T\xCDTULO:
      Gere exatamente 3 op\xE7\xF5es de t\xEDtulos jornal\xEDstico-liter\xE1rios de alto impacto para preencher a propriedade "titleOptions" (um array contendo exactly 3 strings):
      - Se um T\xEDtulo Original foi fornecido pelo editor ("${titleInput || ""}"), o PRIMEIRO item do array "titleOptions" deve ser EXATAMENTE esse t\xEDtulo fornecido. Os outros 2 itens devem ser outras op\xE7\xF5es/varia\xE7\xF5es criadas por voc\xEA com grande apelo de p\xFAblico e SEO.
      - Se o T\xEDtulo Original do input estiver vazio, gere 3 op\xE7\xF5es de t\xEDtulos altamente impactantes e complementares entre si baseando-se por completo no tema, estilo e categoria. Do zero.
      
      REQUISITOS ADICIONAIS DA MAT\xC9RIA:
      1. Subt\xEDtulo (cauda longa SEO) rico em palavras-chave que as pessoas pesquisam no Google e Google Discover.
      2. Use linguagem em Portugu\xEAs do Brasil de alto impacto.
      3. Divida o texto com t\xEDtulos de par\xE1grafo no formato Markdown (com dezenas de hashtags como ###). Deve ser atraente, flu\xEDdo.
      4. Gere m\xE9tricas de SEO fict\xEDcias mas coerentes: palavras-chave ideais, descri\xE7\xE3o para meta tags (seoDescription), pontua\xE7\xE3o de clickbait de 1 a 100, e sugest\xE3o de imagem Unsplash simples (ex: "modern smartphone", "crypto coins", "healthy salad") ou, caso o tema envolva filmes/celebridades/shows de Entretenimento, retorne o nome exato da obra cinematogr\xE1fica/s\xE9rie para nossa busca do TMDB.
      5. Escolha uma das seguintes personagens como autora: "Sofia Alencar (Colunista de Tecnologia)", "Pedro Rezende (Economia)", "Clara Reis (Estilo de Vida)" ou "Natan Castro (Rep\xF3rter Especial)".
      6. TEXTO EXTREMAMENTE LONGO E DETALHADO: O campo 'content' deve conter uma mat\xE9ria investigativa de alt\xEDssima profundidade jornal\xEDstica com pelo menos 6 a 8 longos par\xE1grafos desenvolvidos e estruturados com t\xEDtulos Markdown (m\xEDnimo absoluto de 800 a 1400 palavras), repletos de discuss\xF5es te\xF3ricas/pr\xE1ticas aprofundadas, dados de simula\xE7\xE3o contextualizados e impactos futuros da not\xEDcia. Escreva de forma exaustiva e completa.

      Retorne estritamente um c\xF3digo JSON v\xE1lido obedecendo este esquema de objeto (n\xE3o inclua marca\xE7\xF5es de c\xF3digo markdown como \`\`\`json no in\xEDcio ou fim no corpo bruto, retorne apenas o JSON bruto):
      {
        "titleOptions": ["Op\xE7\xE3o de T\xEDtulo 1", "Op\xE7\xE3o de T\xEDtulo 2", "Op\xE7\xE3o de T\xEDtulo 3"],
        "subtitle": "...",
        "clickbaitScore": 95,
        "seoKeywords": ["palavra-chave1", "palavra-chave2", "etc"],
        "content": "Conte\xFAdo formatado da not\xEDcia com quebras de linha \\n\\n contendo as revela\xE7\xF5es e subse\xE7\xF5es Markdown...",
        "seoDescription": "Explica\xE7\xE3o meta description curta para o Google Search.",
        "imageQuery": "uma busca curta em ingl\xEAs para Unsplash (ex: 'neon laptop') ou o t\xEDtulo exato em ingl\xEAs ou portugu\xEAs para TMDB (ex: 'Inception')",
        "author": "Sofia Alencar (Colunista de Tecnologia)"
      }
    `;
    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: writerPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          required: ["titleOptions", "subtitle", "clickbaitScore", "seoKeywords", "content", "seoDescription", "imageQuery", "author"],
          properties: {
            titleOptions: { type: import_genai.Type.ARRAY, items: { type: import_genai.Type.STRING } },
            subtitle: { type: import_genai.Type.STRING },
            clickbaitScore: { type: import_genai.Type.INTEGER },
            seoKeywords: { type: import_genai.Type.ARRAY, items: { type: import_genai.Type.STRING } },
            content: { type: import_genai.Type.STRING },
            seoDescription: { type: import_genai.Type.STRING },
            imageQuery: { type: import_genai.Type.STRING },
            author: { type: import_genai.Type.STRING }
          }
        },
        temperature: 1
      }
    });
    const parsedData = JSON.parse(response.text || "{}");
    const generatedImgUrl = await resolveArticleImage(categoryToUse, optionalTopic || categoryToUse, parsedData.imageQuery);
    const draft = {
      subtitle: parsedData.subtitle || "Entenda as implica\xE7\xF5es ocultas e como se posicionar antes que o assunto seja derrubado.",
      clickbaitScore: Number(parsedData.clickbaitScore) || 90,
      seoKeywords: parsedData.seoKeywords || [categoryToUse, "noticia viral"],
      content: parsedData.content || "Conte\xFAdo gerado de not\xEDcia.",
      category: categoryToUse,
      imageQuery: parsedData.imageQuery || categoryToUse,
      imageUrl: generatedImgUrl,
      author: parsedData.author || "Sofia Alencar (Colunista de Tecnologia)",
      seoDescription: parsedData.seoDescription || "Confira a not\xEDcia urgente do Portal."
    };
    let rawTitleOptions = parsedData.titleOptions || [];
    if (!Array.isArray(rawTitleOptions) || rawTitleOptions.length === 0) {
      rawTitleOptions = [
        "Vazou a Verdade Incr\xEDvel que Ningu\xE9m Estava Esperando!",
        "Especialistas Confirmam Revolu\xE7\xE3o Imediata!",
        "Entenda o Impacto Oculto Gerado Pelo T\xF3pico de Hoje"
      ];
    }
    if (titleInput && titleInput.trim()) {
      const cleanTitle = titleInput.trim();
      const lowerTitles = rawTitleOptions.map((t) => t.toLowerCase().trim());
      if (!lowerTitles.includes(cleanTitle.toLowerCase())) {
        rawTitleOptions = [cleanTitle, rawTitleOptions[0] || "Revela\xE7\xE3o Inesperada", rawTitleOptions[1] || "Novo Impacto Relevante"].slice(0, 3);
      } else {
        const foundIdx = lowerTitles.indexOf(cleanTitle.toLowerCase());
        const originalTitleFromAI = rawTitleOptions[foundIdx];
        rawTitleOptions.splice(foundIdx, 1);
        rawTitleOptions.unshift(originalTitleFromAI);
      }
    }
    res.json({
      success: true,
      mode: "live-gemini",
      draft,
      titleOptions: rawTitleOptions
    });
  } catch (error) {
    console.warn("Pre-generate Live Gemini failed, calling high fidelity offline fallback", error?.message || error);
    const newArticle = await generateOfflineArticle(categoryToUse, optionalTopic, clickbaitStyle);
    const titleOptions = generateOfflineTitleOptions(categoryToUse, optionalTopic || "fatos extraordin\xE1rios", titleInput);
    const draft = {
      subtitle: newArticle.subtitle,
      clickbaitScore: newArticle.clickbaitScore,
      seoKeywords: newArticle.seoKeywords,
      content: newArticle.content,
      category: categoryToUse,
      imageQuery: newArticle.imageQuery,
      imageUrl: newArticle.imageUrl,
      author: newArticle.author,
      seoDescription: newArticle.seoDescription
    };
    res.json({
      success: true,
      mode: "contingency-offline-fallback",
      warning: "Reda\xE7\xE3o de conting\xEAncia ativa preliminarmente devido a limita\xE7\xE3o tempor\xE1ria da API.",
      draft,
      titleOptions
    });
  }
});
app.post("/api/publish-article", async (req, res) => {
  const { requesterEmail, title, subtitle, clickbaitScore, seoKeywords, content, category, imageQuery, imageUrl, author, seoDescription } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({
      error: "Apenas editores seniores podem efetivar a publica\xE7\xE3o final das not\xEDcias no portal."
    });
  }
  if (!title || !content || !category) {
    return res.status(400).json({ error: "T\xEDtulo, conte\xFAdo e categoria s\xE3o campos obrigat\xF3rios para publica\xE7\xE3o oficial." });
  }
  const newArticle = {
    id: "art-final-" + Math.random().toString(36).substr(2, 6),
    title,
    subtitle: subtitle || "Confira todos os detalhes em nosso portal de not\xEDcias.",
    clickbaitScore: Number(clickbaitScore) || 85,
    seoKeywords: seoKeywords || [category, "exclusivo"],
    content,
    category,
    imageQuery: imageQuery || category,
    imageUrl: imageUrl || "/mock-news-image.jpg",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    readsCount: 0,
    author: author || "J. Lyra Not\xEDcias",
    seoDescription: seoDescription || "Not\xEDcia exclusiva publicada por nossa equipe de colunistas.",
    simulatedDiscoverImpact: Math.floor(Math.random() * 25) + 75
  };
  articles.unshift(newArticle);
  aiGenerationsCounter += 1;
  stats.aiGenerationsCount = aiGenerationsCounter;
  pushNotifications.unshift({
    title: `\u{1F6A8} ${newArticle.title.substring(0, 45)}...`,
    body: newArticle.subtitle.substring(0, 80) + "...",
    sentAt: (/* @__PURE__ */ new Date()).toISOString(),
    category
  });
  res.json({
    success: true,
    article: newArticle
  });
});
app.post("/api/articles/delete", (req, res) => {
  const { requesterEmail, articleId } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({ error: "Apenas editores autorizados podem remover artigos." });
  }
  const idx = articles.findIndex((a) => a.id === articleId);
  if (idx === -1) {
    return res.status(404).json({ error: "Not\xEDcia n\xE3o localizada para exclus\xE3o." });
  }
  articles.splice(idx, 1);
  res.json({ success: true, message: "Artigo deletado com sucesso do portal!" });
});
app.post("/api/articles/update", (req, res) => {
  const { requesterEmail, articleId, title, subtitle, content, category, author } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({ error: "Apenas editores autorizados podem editar os artigos." });
  }
  const idx = articles.findIndex((a) => a.id === articleId);
  if (idx === -1) {
    return res.status(404).json({ error: "Not\xEDcia n\xE3o localizada para edi\xE7\xE3o." });
  }
  const article = articles[idx];
  if (title !== void 0) article.title = title;
  if (subtitle !== void 0) article.subtitle = subtitle;
  if (content !== void 0) article.content = content;
  if (category !== void 0) article.category = category;
  if (author !== void 0) article.author = author;
  article.isEdited = true;
  article.editedAt = (/* @__PURE__ */ new Date()).toISOString();
  saveArticles();
  res.json({
    success: true,
    article,
    message: "Mat\xE9ria atualizada manualmente com sucesso!"
  });
});
app.post("/api/categories", (req, res) => {
  const { requesterEmail, name, description } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({ error: "Permiss\xE3o negada. Apenas editores seniores criam categorias." });
  }
  if (!name) {
    return res.status(400).json({ error: "Nome de categoria obrigat\xF3rio." });
  }
  const newSlug = name.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
  const newCat = {
    id: newSlug,
    name,
    slug: newSlug,
    description: description || `Not\xEDcias e colunas de opini\xE3o focadas no p\xFAblico de ${name}.`
  };
  categories.push(newCat);
  stats.categoryDistribution[newCat.id] = 0;
  res.json({ success: true, category: newCat });
});
app.post("/api/categories/delete", (req, res) => {
  const { requesterEmail, categoryId } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({ error: "Apenas editores seniores podem apagar canais de categorias." });
  }
  const idx = categories.findIndex((c) => c.id === categoryId);
  if (idx === -1) {
    return res.status(404).json({ error: "Categoria inexistente." });
  }
  categories.splice(idx, 1);
  articles.forEach((a) => {
    if (a.category === categoryId) {
      a.category = "outros";
    }
  });
  res.json({ success: true, message: "Categoria removida com sucesso." });
});
app.get("/api/categories", (req, res) => {
  res.json(categories);
});
app.post("/api/admin/config-key", (req, res) => {
  const { requesterEmail, apiKey } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({ error: "Apenas o superusu\xE1rio possui permiss\xE3o para definir a chave de API." });
  }
  if (!apiKey || apiKey.trim() === "") {
    return res.status(400).json({ error: "Chave de API inv\xE1lida." });
  }
  customGeminiApiKey = apiKey.trim();
  isGeminiBlocked = false;
  res.json({ success: true, message: "Chave de API configurada com sucesso!" });
});
app.post("/api/admin/clear-key", (req, res) => {
  const { requesterEmail } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({ error: "Apenas o superusu\xE1rio possui permiss\xE3o para limpar a chave de API." });
  }
  customGeminiApiKey = null;
  res.json({ success: true, message: "Chave de API personalizada desativada." });
});
app.post("/api/admin/key-status", (req, res) => {
  const { requesterEmail } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({ error: "Acesso negado." });
  }
  res.json({
    hasCustomKey: customGeminiApiKey !== null,
    hasEnvKey: process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" && process.env.GEMINI_API_KEY.trim() !== "" : false
  });
});
function slugify(text) {
  return text.toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-").replace(/[^\w\-]+/g, "").replace(/\-\-+/g, "-").trim();
}
async function buildOfflineNovelaArticle(novelaName, typeLabel, targetUrl, isScraped, paragraphs, scrapeError) {
  const slug = slugify(novelaName);
  return {
    id: "art-novela-offline-" + Math.random().toString(36).substr(2, 6),
    title: `\u{1F6A8} REVELA\xC7\xC3O EM ${novelaName.toUpperCase()}: Segredos do ${typeLabel} S\xE3o Expostos!`,
    subtitle: `Intrigas familiares e confrontos de tirar o f\xF4lego agitam os desdobramentos de ${novelaName} no Gshow.`,
    clickbaitScore: 93,
    seoKeywords: [slug, "gshow", "novelas", "capitulo-de-hoje", "resumo-semanal"],
    content: `Os f\xE3s brasileiros de **${novelaName}** est\xE3o em absoluto polvorosa com as \xFAltimas novidades abordadas no **${typeLabel}**. Nossa equipe de jornalismo de entretenimento catalogou as reviravoltas que prometem agitar a audi\xEAncia em todo o pa\xEDs.

### 1. O N\xFAcleo do Conflito Central
As tens\xF5es dram\xE1ticas atingem o seu \xE1pice na novela **${novelaName}**. Os rumores sugerem que a oposi\xE7\xE3o feroz entre o n\xFAcleo dos her\xF3is e dos antagonistas resultar\xE1 em um rompimento de la\xE7os definitivo. Os espectadores mais ass\xEDduos, que mant\xEAm discuss\xF5es calorosas nos f\xF3runs especializados sobre novelas no GShow, j\xE1 aguardavam esse ajuste de contas dram\xE1tico.

### 2. Segredos de Fam\xEDlia Destro\xE7ados
Quando as m\xE1scaras come\xE7arem a cair, as alian\xE7as feitas por conveni\xEAncia financeira ou prote\xE7\xE3o moral ser\xE3o testadas ao limite. Cr\xEDticos de teledramaturgia asseveram que este arco de suspense de ${novelaName} representa o ponto de virada mais ambicioso da temporada, prometendo engajamento de massa e picos hist\xF3ricos de audi\xEAncia.

${isScraped ? `### 3. Fatos Apurados pela Reda\xE7\xE3o
Reunimos em primeira m\xE3o as principais linhas de a\xE7\xE3o e acontecimentos mapeados para este cap\xEDtulo:
${paragraphs.slice(0, 5).map((p, idx) => `\u2022 **Cena ${idx + 1}:** ${p}`).join("\n\n")}
` : `### 3. Cobertura Direta dos Pr\xF3ximos Passos
Nossos colunistas de entretenimento estruturaram o prov\xE1vel roteiro desta exibi\xE7\xE3o com base em relat\xF3rios anteriores e arcos de transi\xE7\xE3o dram\xE1ticos dos personagens. Projetamos um confronto que mudar\xE1 o rumo da hist\xF3ria e movimentar\xE1 os epis\xF3dios decisivos.`}

### 4. Participe e D\xEA Sua Opini\xE3o
Fique sintonizado com o Portal Neural Chronicle para receber atualiza\xE7\xF5es instant\xE2neas sobre suas novelas favoritas em primeira m\xE3o. Compartilhe este resumo nos seus grupos de mensagens e comente o seu palpite sobre o destino da trama abaixo!`,
    category: "entretenimento",
    imageQuery: novelaName,
    imageUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop&q=80",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    readsCount: 0,
    author: "Clara Reis (Colunista de Entretenimento)",
    seoDescription: `Confira an\xE1lise cr\xEDtica e resumos de ${novelaName} para o ${typeLabel}. Segredos de bastidores revelados em detalhes.`,
    simulatedDiscoverImpact: Math.floor(Math.random() * 18) + 82
  };
}
app.post("/api/admin/scrape-novela", async (req, res) => {
  const { requesterEmail, novelaName, type, date, clickbaitStyle } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({ error: "Apenas o superusu\xE1rio tem permiss\xE3o para usar as ferramentas de extra\xE7\xE3o e publica\xE7\xE3o direta." });
  }
  if (!novelaName || !novelaName.trim()) {
    return res.status(400).json({ error: "Nome de novela inv\xE1lido ou vazio." });
  }
  const cleanNovelaName = novelaName.trim();
  const slug = slugify(cleanNovelaName);
  const typeLabel = type === "capitulo" ? `Cap\xEDtulo do dia ${date || ""}` : "Resumo Semanal Completo";
  let targetUrl = "";
  if (type === "capitulo") {
    const formattedDate = date || (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    targetUrl = `https://gshow.globo.com/novelas/${slug}/capitulo/${formattedDate}.ghtml`;
  } else {
    targetUrl = `https://gshow.globo.com/novelas/${slug}/resumo/`;
  }
  let isScraped = false;
  let scrapedText = "";
  let scrapeError = "";
  let paragraphs = [];
  try {
    console.log(`[Scraper Engine] Crawling novela path: ${targetUrl}`);
    const fetchRes = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8"
      },
      signal: AbortSignal.timeout(5500)
    });
    if (fetchRes.ok) {
      const html = await fetchRes.text();
      const pMatches = html.match(/<p(?: [^>]+)?>([\s\S]*?)<\/p>/gi) || [];
      paragraphs = pMatches.map((p) => {
        let text = p.replace(/<[^>]+>/g, "").trim();
        text = text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
        return text;
      }).filter((t) => t.length > 25 && !t.toLowerCase().includes("globo") && !t.toLowerCase().includes("gshow") && !t.toLowerCase().includes("cookies") && !t.toLowerCase().includes("direitos reservados") && !t.toLowerCase().includes("termos de uso") && !t.toLowerCase().includes("pol\xEDticas de privacidade") && !t.toLowerCase().includes("todos os direitos"));
      if (paragraphs.length > 0) {
        scrapedText = paragraphs.slice(0, 15).join("\n\n");
        isScraped = true;
      } else {
        scrapeError = "Nenhum par\xE1grafo de conte\xFAdo relevante foi localizado na estrutura da p\xE1gina.";
      }
    } else {
      scrapeError = `C\xF3digo de erro HTTP retornado pelo servidor parceiro: ${fetchRes.status} (${fetchRes.statusText})`;
    }
  } catch (err) {
    scrapeError = `Falha de conex\xE3o / Tempo limite ao ler GShow: ${err?.message || String(err)}`;
  }
  const aiClient = getGeminiClient();
  let finalArticle;
  if (aiClient && !isGeminiBlocked) {
    try {
      const customPrompt = `
        Voc\xEA \xE9 uma colunista s\xEAnior de entretenimento e novelas da equipe de reda\xE7\xE3o do portal brasileiro 'Neural Chronicle'.
        Escreva uma mat\xE9ria profissional e extremamente instigante no idioma Portugu\xEAs (Brasil) sobre a novela "${cleanNovelaName}" referente ao tema: "${typeLabel}".

        ${isScraped ? `CONTE\xDADO DE REFER\xCANCIA REAL DA NOVELA:
${scrapedText}

Utilize este conte\xFAdo real do roteiro como base fidedigna para redigir sua mat\xE9ria, valorizando e explicando o enredo na sua coluna de entretenimento. Adote termos como "nossa equipe de jornalismo do Neural Chronicle apurou"` : `DADOS ADICIONAIS: No momento, a pauta da grade narrada est\xE1 em fase de apura\xE7\xE3o com base em nossos arquivos hist\xF3ricos. Use seu amplo conhecimento cultural hist\xF3rico sobre a novela "${cleanNovelaName}" e sobre os acontecimentos gerais de teledramaturgia para formular um rascunho coerente, dram\xE1tico e cativante em formato de cobertura do desfecho prov\xE1vel dos personagens. Aten\xE7\xE3o: Nunca mencione erros de conex\xE3o, conex\xF5es HTTP, c\xF3digos de erro, links brutos, falhas nos servidores parceiros, nem instabilidades tecnol\xF3gicas de sinal.`}

        Estilo Clickbait requerido: "${clickbaitStyle || "Extremamente magn\xE9tico, revelador e chocante, agu\xE7ando a curiosidade de f\xE3-clubes"}"

        REQUISITOS ADICIONAIS:
        1. T\xCDTULO: Um t\xEDtulo super viral, dram\xE1tico e chamativo com o nome da novela "${cleanNovelaName}". Mantenha um ar de jornalismo \xE1gil (ex: 'Renascer: Revela\xE7\xE3o explosiva descrita no cap\xEDtulo...' ou 'Gshow entrega reviravolta de tirar o f\xF4lego em Renascer').
        2. SUBT\xCDTULO: Um subt\xEDtulo otimizado para o Google Discover e SEO de entretenimento de cauda longa.
        3. CONTE\xDADO (content): M\xEDnimo de 5 a 7 longos par\xE1grafos detalhando as intrigas, di\xE1logos marcantes, desaven\xE7as, segredos que v\xEAm \xE0 tona e as emo\xE7\xF5es da novela. Formate com t\xEDtulos Markdown (ex: ### 1. O Confronto Aguardado).
        4. DADOS DE METADADOS: clickbaitScore (1-100), seoKeywords (pelo menos 4 incluindo o nome da novela, gshow, novelas gshow, etc).
        5. Autora: Clara Reis (Colunista de Entretenimento)
        6. Retorne estritamente o JSON sem tags markdown de c\xF3digo (como \`\`\`json no in\xEDcio ou fim), garantindo que seja um JSON v\xE1lido.

        Estrutura exata do JSON:
        {
          "title": "...",
          "subtitle": "...",
          "clickbaitScore": 95,
          "seoKeywords": ["novela", "gshow", "...", "..."],
          "content": "Par\xE1grafos formatados com quebras de linha \\n\\n contendo as discuss\xF5es e subse\xE7\xF5es Markdown...",
          "seoDescription": "Meta description curta para o Google Search.",
          "imageQuery": "nome ou tema da novela em ingl\xEAs ou portugu\xEAs para busca do Unsplash/TMDB",
          "author": "Clara Reis (Colunista de Entretenimento)"
        }
      `;
      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: customPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: import_genai.Type.OBJECT,
            required: ["title", "subtitle", "clickbaitScore", "seoKeywords", "content", "seoDescription", "imageQuery", "author"],
            properties: {
              title: { type: import_genai.Type.STRING },
              subtitle: { type: import_genai.Type.STRING },
              clickbaitScore: { type: import_genai.Type.INTEGER },
              seoKeywords: { type: import_genai.Type.ARRAY, items: { type: import_genai.Type.STRING } },
              content: { type: import_genai.Type.STRING },
              seoDescription: { type: import_genai.Type.STRING },
              imageQuery: { type: import_genai.Type.STRING },
              author: { type: import_genai.Type.STRING }
            }
          },
          temperature: 0.95
        }
      });
      const parsedData = JSON.parse(response.text || "{}");
      const generatedImgUrl = await resolveArticleImage("entretenimento", cleanNovelaName, parsedData.imageQuery);
      finalArticle = {
        id: "art-novela-" + Math.random().toString(36).substr(2, 6),
        title: parsedData.title || `Bomba em ${cleanNovelaName}: Saiba tudo o que vai rolar hoje!`,
        subtitle: parsedData.subtitle || `Dramas familiares e trai\xE7\xF5es inesperadas marcam a nova fase da exibi\xE7\xE3o do GShow.`,
        clickbaitScore: Number(parsedData.clickbaitScore) || 94,
        seoKeywords: parsedData.seoKeywords || [slug, "gshow", "novelas", "capitulo"],
        content: parsedData.content || "Conte\xFAdo gerado da novela.",
        category: "entretenimento",
        imageQuery: parsedData.imageQuery || cleanNovelaName,
        imageUrl: generatedImgUrl,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        readsCount: 0,
        author: parsedData.author || "Clara Reis (Colunista de Entretenimento)",
        seoDescription: parsedData.seoDescription || `Mat\xE9ria sobre ${cleanNovelaName}. Resumos de cap\xEDtulos novos.`,
        simulatedDiscoverImpact: Math.floor(Math.random() * 20) + 80
      };
    } catch (apiErr) {
      console.warn("[Gemini API] Error during novela article generation, using offline generator fallback:", apiErr);
      finalArticle = await buildOfflineNovelaArticle(cleanNovelaName, typeLabel, targetUrl, isScraped, paragraphs, scrapeError);
    }
  } else {
    finalArticle = await buildOfflineNovelaArticle(cleanNovelaName, typeLabel, targetUrl, isScraped, paragraphs, scrapeError);
  }
  articles.unshift(finalArticle);
  aiGenerationsCounter += 1;
  stats.aiGenerationsCount = aiGenerationsCounter;
  pushNotifications.unshift({
    title: `\u{1F6A8} NOVELA: ${cleanNovelaName}`,
    body: `${finalArticle.title.substring(0, 70)}...`,
    sentAt: (/* @__PURE__ */ new Date()).toISOString(),
    category: "entretenimento"
  });
  res.json({
    success: true,
    scraped: isScraped,
    url: targetUrl,
    error: scrapeError || null,
    article: finalArticle,
    scrapedPreview: isScraped ? scrapedText.substring(0, 500) + "..." : null
  });
});
app.get("/api/subscribers-stats", (req, res) => {
  const pendingCorrections = comments.filter((c) => c.aiStatus === "pending").map((c) => {
    const article = articles.find((a) => a.id === c.articleId);
    return {
      id: c.id,
      articleId: c.articleId,
      articleTitle: article ? article.title : "Artigo Desconhecido",
      authorName: c.authorName,
      authorEmail: c.authorEmail,
      content: c.content,
      createdAt: c.createdAt,
      aiStatus: c.aiStatus
    };
  });
  res.json({
    stats,
    pushNotifications,
    usersCount: mockUsers.length,
    pendingCorrections
  });
});
app.post("/api/admin/corrections/resolve", async (req, res) => {
  const { requesterEmail, commentId, action } = req.body;
  if (!requesterEmail || !isSuperuserEmail(requesterEmail)) {
    return res.status(403).json({ error: "Acesso negado. Apenas superusu\xE1rios t\xEAm permiss\xE3o para moderar e auditar corre\xE7\xF5es." });
  }
  const commentIndex = comments.findIndex((c) => c.id === commentId);
  if (commentIndex === -1) {
    return res.status(404).json({ error: "Solicita\xE7\xE3o de errata n\xE3o localizada nos registros de coment\xE1rios." });
  }
  const comment = comments[commentIndex];
  const article = articles.find((a) => a.id === comment.articleId);
  if (!article) {
    return res.status(404).json({ error: "Artigo correspondente \xE0 solicita\xE7\xE3o de errata n\xE3o foi localizado." });
  }
  if (action === "reject") {
    comment.aiStatus = "rejected";
    comment.aiExplanation = "Solicita\xE7\xE3o de errata avaliada e desconsiderada pela equipe de jornalismo editorial s\xEAnior por falta de embasamento ou discord\xE2ncia puramente subjetiva.";
    saveComments();
    return res.json({ success: true, message: "A contesta\xE7\xE3o de fato foi rejeitada com sucesso." });
  }
  const aiClient = getGeminiClient();
  let aiExplanationText = "";
  let correctedTitleText = "";
  let correctionNoteText = "";
  if (aiClient && !isGeminiBlocked) {
    try {
      const factCheckPrompt = `
        Voc\xEA \xE9 o Editor-S\xEAnior e Chefe de Fact-Checking do portal 'Neural Chronicle'.
        Um leitor enviou uma cr\xEDtica/errata fundamentada sobre um erro de fato em um de nossos artigos, e a equipe de modera\xE7\xE3o s\xEAnior APROVOU a revis\xE3o da mat\xE9ria.
        Sua tarefa agora \xE9 ler a cr\xEDtica/errata proposta pelo leitor e reescrever as partes necess\xE1rias para corrigir e adequar o artigo.
        
        ARTIGO PUBLICADO:
        T\xEDtulo: "${article.title}"
        Subt\xEDtulo: "${article.subtitle}"
        Conte\xFAdo: "${article.content}"
        
        FEEDBACK/PROPOSTA DE CORRE\xC7\xC3O DO LEITOR:
        "${comment.content}"
        
        REQUISITOS DA CORRE\xC7\xC3O:
        1. Crie um novo t\xEDtulo corrigido ("correctedTitle") mais sensato, removendo o exagero impreciso e mantendo o profissionalismo jornal\xEDstico.
        2. Escreva uma nota explicativa ("correctionNote") que mostre formalmente aos novos leitores o que foi ajustado, por que o coment\xE1rio anterior estava certo e o nosso sincero agradecimento.
        3. No campo "explanation", escreva uma mensagem p\xFAblica afetuosa, polida e t\xE9cnica para o coment\xE1rio do leitor (em portugu\xEAs do Brasil) explicando a altera\xE7\xE3o aprovada e agradecendo o engajamento \xE9tico com a verdade.
        
        Retorne estritamente um c\xF3digo JSON v\xE1lido obedecendo este esquema de objeto (n\xE3o inclua marca\xE7\xF5es de c\xF3digo markdown como \`\`\`json):
        {
          "explanation": "...",
          "correctedTitle": "...",
          "correctionNote": "..."
        }
      `;
      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: factCheckPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: import_genai.Type.OBJECT,
            required: ["explanation", "correctedTitle", "correctionNote"],
            properties: {
              explanation: { type: import_genai.Type.STRING },
              correctedTitle: { type: import_genai.Type.STRING },
              correctionNote: { type: import_genai.Type.STRING }
            }
          }
        }
      });
      const parsedJSON = JSON.parse(response.text || "{}");
      aiExplanationText = parsedJSON.explanation || `Revis\xE3o aprovada pela auditoria. Agradecemos a colabora\xE7\xE3o cient\xEDfica e informativa do leitor.`;
      correctedTitleText = parsedJSON.correctedTitle || article.title;
      correctionNoteText = parsedJSON.correctionNote || `MAT\xC9RIA AUDITADA: Erros de dados detectados pelo engajamento da comunidade foram retificados de acordo com nossas diretrizes \xE9ticas.`;
    } catch (err) {
      console.error("Gemini manual audit approve error, fallback to simulation:", err);
      aiExplanationText = `Agradecemos profundamente pela contesta\xE7\xE3o enviada. Identificamos a imprecis\xE3o reportada sobre '${article.title}' e aplicamos os devidos ajustes em nosso portal de not\xEDcias.`;
      correctedTitleText = `\u26A0\uFE0F [CORRIGIDO] ${article.title.replace("\u26A0\uFE0F [CORRIGIDO] ", "")}`;
      correctionNoteText = `CORRE\xC7\xC3O EDITORIAL: Conte\xFAdo revisado para maior exatid\xE3o t\xE9cnico-cient\xEDfica em decorr\xEAncia de reportagem de erro promovida por nossa comunidade de leitores.`;
    }
  } else {
    if (article.id === "art-1") {
      aiExplanationText = `Agradecemos imensamente pela sua contesta\xE7\xE3o fundamentada! A Reda\xE7\xE3o S\xEAnior do Neural Chronicle aprova sua errata: a afirma\xE7\xE3o sobre bateria qu\xE2ntica autorecarreg\xE1vel recarregar perpetuamente violava os postulados b\xE1sicos da termodin\xE2mica e conserva\xE7\xE3o energ\xE9tica. O artigo foi auditado pelas intelig\xEAncias do portal e retificado.`;
      correctedTitleText = "\u26A0\uFE0F [CORRIGIDO] Novo iPhone: Rumores de Bateria de Estado S\xF3lido com Indu\xE7\xE3o por Frequ\xEAncia";
      correctionNoteText = "CONTESTA\xC7\xC3O DE LEITORES ACEITA: A not\xEDcia original afirmava 'Bateria Qu\xE2ntica Autorecarreg\xE1vel', o que foi apontado como termodinamicamente incorreto nos coment\xE1rios dos leitores. Corrigimos o t\xEDtulo e inserimos este alerta para manter a integridade jornal\xEDstica e precis\xE3o de fatos, destacando que se trata de rumor de absor\xE7\xE3o de microfrequ\xEAncia.";
    } else {
      aiExplanationText = `Agradecemos profundamente pela sua observa\xE7\xE3o cr\xEDtica sobre a not\xEDcia "${article.title}". A Reda\xE7\xE3o S\xEAnior do Neural Chronicle avaliou a den\xFAncia e identificou a imprecis\xE3o induzida no conte\xFAdo. Atualizamos as premissas de fato do post e oficializamos a errata jornal\xEDstica.`;
      correctedTitleText = `\u26A0\uFE0F [CORRIGIDO] ${article.title.replace("\u26A0\uFE0F [CORRIGIDO] ", "")}`;
      correctionNoteText = `CONTESTA\xC7\xC3O DE LEITORES ACEITA: O leitor contestou fatos espec\xEDficos e a not\xEDcia original. Revis\xE3o por nossa equipe aprovada. Ajustado para precis\xE3o e \xE9tica informativa.`;
    }
  }
  if (!article.isCorrected) {
    article.originalTitle = article.title;
    article.originalContent = article.content;
    article.isCorrected = true;
    article.correctedAt = (/* @__PURE__ */ new Date()).toISOString();
  }
  article.title = correctedTitleText;
  if (!article.title.startsWith("\u26A0\uFE0F [CORRIGIDO]")) {
    article.title = `\u26A0\uFE0F [CORRIGIDO] ${article.title}`;
  }
  article.correctionNote = correctionNoteText;
  comment.aiStatus = "accepted";
  comment.aiExplanation = aiExplanationText;
  saveArticles();
  saveComments();
  res.json({
    success: true,
    message: "Solicita\xE7\xE3o de errata aprovada e corrigida via IA com sucesso!",
    article,
    comment
  });
});
app.get("/api/articles/:id/comments", (req, res) => {
  const articleId = req.params.id;
  const filtered = comments.filter((c) => c.articleId === articleId);
  res.json(filtered);
});
app.post("/api/articles/:id/comments", async (req, res) => {
  const articleId = req.params.id;
  const { parentId, authorName, authorEmail, authorPicture, content } = req.body;
  if (!content || !content.trim()) {
    return res.status(400).json({ error: "Conte\xFAdo do coment\xE1rio n\xE3o pode ser vazio." });
  }
  const articleIndex = articles.findIndex((a) => a.id === articleId);
  if (articleIndex === -1) {
    return res.status(404).json({ error: "Artigo n\xE3o localizado." });
  }
  const article = articles[articleIndex];
  const newComment = {
    id: "comm-" + Math.random().toString(36).substr(2, 9),
    articleId,
    parentId: parentId || null,
    authorName: authorName || "Leitor An\xF4nimo",
    authorEmail: authorEmail || "anonimo@teste.com",
    authorPicture: authorPicture || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    content,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    likesCount: 0,
    likedBy: [],
    aiStatus: "none"
  };
  comments.push(newComment);
  const LOWER = content.toLowerCase();
  const keywordsOfCritique = ["erro", "errado", "fake", "mentira", "corrigir", "consertar", "inconsist\xEAncia", "inconsistente", "absurdo", "falso", "falsa", "fato", "imposs\xEDvel", "impossivel", "termomidin\xE2mica", "termodinamica", "ci\xEAncia", "corrija", "engano", "incorreto"];
  const isCritique = keywordsOfCritique.some((keyword) => LOWER.includes(keyword));
  if (!parentId && isCritique) {
    newComment.aiStatus = "pending";
    newComment.aiExplanation = "Peti\xE7\xE3o de errata registrada. Aguardando supervis\xE3o e auditoria da nossa equipe de editores s\xEAniores. Se aprovada, as corre\xE7\xF5es da pauta ser\xE3o aplicadas pela IA.";
  }
  saveComments();
  res.json({ success: true, comment: newComment, isCritique: !parentId && isCritique, article });
});
app.post("/api/comments/:commentId/like", (req, res) => {
  const commentId = req.params.commentId;
  const { userEmail } = req.body;
  if (!userEmail) {
    return res.status(400).json({ error: "E-mail de usu\xE1rio necess\xE1rio para curtir." });
  }
  const comment = comments.find((c) => c.id === commentId);
  if (!comment) {
    return res.status(404).json({ error: "Coment\xE1rio n\xE3o encontrado." });
  }
  const userIdx = comment.likedBy.indexOf(userEmail);
  if (userIdx > -1) {
    comment.likedBy.splice(userIdx, 1);
    comment.likesCount = Math.max(0, comment.likesCount - 1);
  } else {
    comment.likedBy.push(userEmail);
    comment.likesCount += 1;
  }
  res.json({ success: true, comment });
});
app.delete("/api/comments/:commentId", (req, res) => {
  const commentId = req.params.commentId;
  const { userEmail } = req.body;
  if (!userEmail) {
    return res.status(400).json({ error: "E-mail de usu\xE1rio necess\xE1rio para apagar o coment\xE1rio." });
  }
  const commentToDelete = comments.find((c) => c.id === commentId);
  if (!commentToDelete) {
    return res.status(404).json({ error: "Coment\xE1rio n\xE3o encontrado." });
  }
  const isSuper = isSuperuserEmail(userEmail);
  const isOwner = commentToDelete.authorEmail === userEmail;
  if (!isSuper && !isOwner) {
    return res.status(403).json({ error: "Voc\xEA s\xF3 tem permiss\xE3o para apagar os seus pr\xF3prios coment\xE1rios." });
  }
  const getDescendantIds = (parentId) => {
    let ids = [];
    const children = comments.filter((c) => c.parentId === parentId);
    for (const child of children) {
      ids.push(child.id);
      ids = ids.concat(getDescendantIds(child.id));
    }
    return ids;
  };
  const idsToDelete = [commentId, ...getDescendantIds(commentId)];
  comments = comments.filter((c) => !idsToDelete.includes(c.id));
  res.json({ success: true, deletedIds: idsToDelete });
});
app.post("/api/articles/:id/rate-headline", (req, res) => {
  const articleId = req.params.id;
  const { rating, userEmail } = req.body;
  const article = articles.find((a) => a.id === articleId);
  if (!article) {
    return res.status(404).json({ error: "Artigo n\xE3o localizado." });
  }
  const emailToUse = userEmail || "anonimo@teste.com";
  let user = mockUsers.find((u) => u.email.toLowerCase() === emailToUse.toLowerCase());
  if (!user) {
    user = {
      email: emailToUse,
      name: "Leitor An\xF4nimo",
      isLoggedIn: true,
      isSuperuser: false,
      isPremium: false,
      interests: { categories: ["tecnologia"], frequency: "daily", pushEnabled: true }
    };
    mockUsers.push(user);
  }
  if (!user.interests) {
    user.interests = { categories: [], frequency: "daily", pushEnabled: true };
  }
  const category = article.category;
  let aiExplanation = "";
  let actionTaken = "none";
  const catName = categories.find((c) => c.id === category)?.name || category;
  if (rating === "informative" || rating === "deep") {
    if (!user.interests.categories.includes(category)) {
      user.interests.categories.push(category);
      actionTaken = "added";
    } else {
      actionTaken = "reinforced";
    }
    aiExplanation = `O algoritmo de clusteriza\xE7\xE3o comportamental sintonizou seu feed. Como voc\xEA avaliou esta not\xEDcia como profunda/informativa, a categoria [${catName}] recebeu peso de prioridade m\xE1xima no seu funil de reten\xE7\xE3o. O portal agora gerar\xE1 mais artigos anal\xEDticos com foco em autenticidade e menos sensacionalismo para voc\xEA.`;
  } else if (rating === "clickbait" || rating === "shallow" || rating === "untrusted") {
    const idx = user.interests.categories.indexOf(category);
    if (idx > -1) {
      user.interests.categories.splice(idx, 1);
      actionTaken = "removed";
    } else {
      actionTaken = "avoided";
    }
    aiExplanation = `Sinal anticlickbait detectado com sucesso. Como voc\xEA marcou esta not\xEDcia como ca\xE7a-cliques ou superficial, o sistema reduziu a pontua\xE7\xE3o de relev\xE2ncia de [${catName}] no seu painel. Nossa equipe de reda\xE7\xE3o aprendeu a filtrar ru\xEDdo informacional e priorizar\xE1 fontes de alta confiabilidade no seu feed personalizado.`;
  } else {
    actionTaken = "none";
    aiExplanation = `Avalia\xE7\xE3o registrada sob os par\xE2metros dos Revisores. Seus padr\xF5es de leitura foram indexados para calibrar o refinamento estat\xEDstico do portal.`;
  }
  res.json({
    success: true,
    user,
    rating,
    category,
    actionTaken,
    aiExplanation
  });
});
app.get("/api/hype/status", async (req, res) => {
  try {
    const trends = await fetchGoogleTrends();
    res.json({
      hypeModeActive,
      lastAutonomousRun,
      nextAutonomousRun,
      logs: autonomousTrendLogs,
      trends
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.post("/api/hype/toggle", (req, res) => {
  const { active } = req.body;
  if (typeof active === "boolean") {
    hypeModeActive = active;
    autonomousTrendLogs.unshift(`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Agendador autom\xE1tico: MODO HYPE ${hypeModeActive ? "ATIVADO" : "DESATIVADO"}`);
    if (hypeModeActive) {
      updateNextRunTime();
    } else {
      nextAutonomousRun = null;
    }
  }
  res.json({ success: true, hypeModeActive, nextAutonomousRun });
});
app.post("/api/hype/trigger", async (req, res) => {
  const { trend } = req.body;
  const result = await triggerAutonomousGeneration(trend);
  res.json(result);
});
app.get("/api/push/stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders && res.flushHeaders();
  pushClients.push(res);
  const heartbeat = setInterval(() => {
    try {
      res.write(": keep-alive\n\n");
    } catch (err) {
    }
  }, 3e4);
  req.on("close", () => {
    clearInterval(heartbeat);
    const idx = pushClients.indexOf(res);
    if (idx > -1) {
      pushClients.splice(idx, 1);
    }
  });
});
app.post("/api/push/test", (req, res) => {
  const { title, body, category } = req.body;
  const t = title || "Notifica\xE7\xE3o de Teste \u{1F6A8}";
  const b = body || "Seu Service Worker est\xE1 ativado e as notifica\xE7\xF5es est\xE3o funcionando puramente!";
  const c = category || "tecnologia";
  sendRealPushNotification(t, b, c);
  res.json({ success: true, message: "Notifica\xE7\xE3o de teste enviada a todas as conex\xF5es." });
});
var autoTimer = null;
function startHypeScheduler() {
  if (autoTimer) clearInterval(autoTimer);
  updateNextRunTime();
  autoTimer = setInterval(async () => {
    if (hypeModeActive) {
      console.log("[Hype Scheduler] Triggering autonomous run...");
      await triggerAutonomousGeneration();
    }
  }, autoIntervalMs);
}
async function initServer() {
  startHypeScheduler();
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[News Portal Server] Running and ready on http://localhost:${PORT}`);
  });
}
initServer().catch((err) => {
  console.error("Critical fail launching custom Express-Vite backend:", err);
});
//# sourceMappingURL=server.cjs.map
