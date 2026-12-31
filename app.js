const armazenamentoCervi = window.cerviStorage || window.localStorage;
const STORAGE_KEY = "planner";
const THEME_KEY = "planner-theme";
const BACKUP_VERSION = 5;
const PASSIVE_SETTINGS_KEY = "planner-passive-settings";
const DY_FUTURO_PADRAO = 7;
const MODOS_RENDA = ["personalizado", "retirada"];
const SUMMARY_CURRENCY_KEY = "planner-summary-currency";
const MOVEMENT_CURRENCY_KEY = "planner-movement-currency";

const modal = document.getElementById("modal");
const modalExcluir = document.getElementById("modalExcluir");
const modalImportacao = document.getElementById("modalImportacao");
const formAtivo = document.getElementById("formAtivo");
const categoria = document.getElementById("cat");
const moeda = document.getElementById("moeda");
const ticker = document.getElementById("tic");
const modalEscolhaTicker = document.getElementById("modalEscolhaTicker");
const tickerChoiceSubtitle = document.getElementById("tickerChoiceSubtitle");
const tickerChoiceOptions = document.getElementById("tickerChoiceOptions");
const btnFecharEscolhaTicker = document.getElementById("btnFecharEscolhaTicker");
const btnCancelarEscolhaTicker = document.getElementById("btnCancelarEscolhaTicker");

const quantidade = document.getElementById("qtd");
const precoMedio = document.getElementById("pm");
const labelPrecoMedio = document.getElementById("labelPrecoMedio");
const hintPrecoMedio = document.getElementById("hintPrecoMedio");
const cotacao = document.getElementById("cot");
const dividendYield = document.getElementById("dy");
const dataCompra = document.getElementById("dataCompra");
const corretora = document.getElementById("corretora");
const favorito = document.getElementById("favorito");
const tabela = document.getElementById("tb");
const buscaAtivo = document.getElementById("buscaAtivo");
const filtroCategoria = document.getElementById("filtroCategoria");
const categoryQuickFilters = document.getElementById("categoryQuickFilters");
const somenteFavoritos = document.getElementById("somenteFavoritos");
const estadoVazio = document.getElementById("estadoVazio");
const contadorAtivos = document.getElementById("contadorAtivos");
const tituloModal = document.getElementById("tituloModal");
const subtituloModal = document.getElementById("subtituloModal");
const textoConfirmacao = document.getElementById("textoConfirmacao");
const arquivoImportacao = document.getElementById("arquivoImportacao");
const toast = document.getElementById("toast");
const btnAtualizarCotacoes = document.getElementById("btnAtualizarCotacoes");
const quotesStatusPanel = document.getElementById("quotesStatusPanel");
const quotesStatusIcon = document.getElementById("quotesStatusIcon");
const quotesStatusTitle = document.getElementById("quotesStatusTitle");
const quotesStatusText = document.getElementById("quotesStatusText");
const quotesStatusTime = document.getElementById("quotesStatusTime");
const btnConfigurarBrapi = document.getElementById("btnConfigurarBrapi");
const QUOTES_STATUS_KEY = "planner-quotes-status-v2";
const BRAPI_PROXY_URL = "/.netlify/functions/brapi-quotes";
const FINNHUB_PROXY_URL = "/.netlify/functions/finnhub-quote";
const DADOSB3_DIVIDENDS_PROXY_URL = "/.netlify/functions/dadosb3-dividends";
const BRAPI_AUTO_INTERVAL_MS = 15 * 60 * 1000;
const BRAPI_AUTO_FRESHNESS_MS = 5 * 60 * 1000;
let atualizacaoAutomaticaEmAndamento = false;


const valorInvestidoEl = document.getElementById("valorInvestido");
const valorMercadoEl = document.getElementById("valorMercado");
const lucroPrejuizoEl = document.getElementById("lucroPrejuizo");
const rentabilidadeCarteiraEl = document.getElementById("rentabilidadeCarteira");
const detalheInvestidoEl = document.getElementById("detalheInvestido");
const detalheMercadoEl = document.getElementById("detalheMercado");
const summaryCurrencyButtons = document.querySelectorAll("[data-summary-currency]");
const alocacaoConteudo = document.getElementById("alocacaoConteudo");
const indicadorQuantidade = document.getElementById("indicadorQuantidade");
const indicadorFavoritos = document.getElementById("indicadorFavoritos");
const indicadorMelhorAtivo = document.getElementById("indicadorMelhorAtivo");
const indicadorPiorAtivo = document.getElementById("indicadorPiorAtivo");
const indicadorDyBRL = document.getElementById("indicadorDyBRL");
const indicadorDyUSD = document.getElementById("indicadorDyUSD");
const indicadorRendimentos = document.getElementById("indicadorRendimentos");
const btnTema = document.getElementById("btnTema");
const iconeTema = document.getElementById("iconeTema");
const textoTema = document.getElementById("textoTema");

const menuViewLinks = document.querySelectorAll("[data-view]");
const menuScrollLinks = document.querySelectorAll("[data-scroll]");
const viewDashboard = document.getElementById("viewDashboard");
const viewRendaPassiva = document.getElementById("viewRendaPassiva");
const tituloPagina = document.getElementById("tituloPagina");
const subtituloPagina = document.getElementById("subtituloPagina");
const rendaMensalProjetada = document.getElementById("rendaMensalProjetada");
const rendaMensalDetalhe = document.getElementById("rendaMensalDetalhe");
const rendaAnualProjetada = document.getElementById("rendaAnualProjetada");
const yocMedioCarteira = document.getElementById("yocMedioCarteira");
const metaMensalResumo = document.getElementById("metaMensalResumo");
const metaMensalProgresso = document.getElementById("metaMensalProgresso");
const periodoProjecao = document.getElementById("periodoProjecao");
const graficoProjecao = document.getElementById("graficoProjecao");
const metaRendaMensal = document.getElementById("metaRendaMensal");
const aporteMensal = document.getElementById("aporteMensal");
const rendaAtualMeta = document.getElementById("rendaAtualMeta");
const faltaMeta = document.getElementById("faltaMeta");
const barraMeta = document.getElementById("barraMeta");
const percentualMeta = document.getElementById("percentualMeta");
const tabelaReinvestimento = document.getElementById("tabelaReinvestimento");
const tabelaRendaAtivos = document.getElementById("tabelaRendaAtivos");
const rendaVazia = document.getElementById("rendaVazia");
const btnAtualizarDividendos = document.getElementById("btnAtualizarDividendos");
const dividendsStatus = document.getElementById("dividendsStatus");
const dividendsStatusTitle = document.getElementById("dividendsStatusTitle");
const dividendsStatusText = document.getElementById("dividendsStatusText");
const dividendosAnoAtual = document.getElementById("dividendosAnoAtual");
const dividendos12Meses = document.getElementById("dividendos12Meses");
const dividendosTotal = document.getElementById("dividendosTotal");
const dividendosTotalDetalhe = document.getElementById("dividendosTotalDetalhe");
const tabelaDividendosReais = document.getElementById("tabelaDividendosReais");
const dividendosVazios = document.getElementById("dividendosVazios");


const assetDrawer = document.getElementById("assetDrawer");
const assetDrawerBackdrop = document.getElementById("assetDrawerBackdrop");
const btnFecharDrawer = document.getElementById("btnFecharDrawer");
const drawerLogo = document.getElementById("drawerLogo");
const drawerCategoria = document.getElementById("drawerCategoria");
const drawerTicker = document.getElementById("drawerTicker");
const drawerMoeda = document.getElementById("drawerMoeda");
const drawerResultado = document.getElementById("drawerResultado");
const drawerRentabilidade = document.getElementById("drawerRentabilidade");
const drawerQuantidade = document.getElementById("drawerQuantidade");
const drawerPrecoMedio = document.getElementById("drawerPrecoMedio");
const drawerCotacao = document.getElementById("drawerCotacao");
const drawerInvestido = document.getElementById("drawerInvestido");
const drawerMercado = document.getElementById("drawerMercado");
const drawerDy = document.getElementById("drawerDy");
const drawerYoc = document.getElementById("drawerYoc");
const drawerYocMensal = document.getElementById("drawerYocMensal");
const drawerRendaMensal = document.getElementById("drawerRendaMensal");
const drawerRendaAnual = document.getElementById("drawerRendaAnual");
const btnDrawerEditar = document.getElementById("btnDrawerEditar");
const btnDrawerExcluir = document.getElementById("btnDrawerExcluir");
const rendaHeroValor = document.getElementById("rendaHeroValor");
const rendaHeroTexto = document.getElementById("rendaHeroTexto");
const rendaHeroMeta = document.getElementById("rendaHeroMeta");
const rendaHeroBarra = document.getElementById("rendaHeroBarra");

const viewMovimentacoes = document.getElementById("viewMovimentacoes");
const btnNovaMovimentacao = document.getElementById("btnNovaMovimentacao");
const modalMovimentacao = document.getElementById("modalMovimentacao");
const formMovimentacao = document.getElementById("formMovimentacao");
const movAtivo = document.getElementById("movAtivo");
const movTipo = document.getElementById("movTipo");
const movData = document.getElementById("movData");
const movQuantidade = document.getElementById("movQuantidade");
const movQuantidadeGrupo = document.getElementById("movQuantidadeGrupo");
const movPreco = document.getElementById("movPreco");
const movPrecoLabel = document.getElementById("movPrecoLabel");
const movCorretora = document.getElementById("movCorretora");
const movObservacao = document.getElementById("movObservacao");
const movPreview = document.getElementById("movPreview");
const tabelaMovimentacoes = document.getElementById("tabelaMovimentacoes");
const movimentacoesVazias = document.getElementById("movimentacoesVazias");
const contadorMovimentacoes = document.getElementById("contadorMovimentacoes");
const buscaMovimentacao = document.getElementById("buscaMovimentacao");
const filtroTipoMovimentacao = document.getElementById("filtroTipoMovimentacao");
const movementCurrencyButtons = document.querySelectorAll("[data-movement-currency]");
const movTotalRegistros = document.getElementById("movTotalRegistros");
const movTotalCompras = document.getElementById("movTotalCompras");
const movTotalVendas = document.getElementById("movTotalVendas");
const movTotalRendimentos = document.getElementById("movTotalRendimentos");
const movComprasDetalhe = document.getElementById("movComprasDetalhe");
const movVendasDetalhe = document.getElementById("movVendasDetalhe");
const movRendimentosDetalhe = document.getElementById("movRendimentosDetalhe");
const drawerHistorico = document.getElementById("drawerHistorico");
const drawerHistoricoResumo = document.getElementById("drawerHistoricoResumo");
const btnDrawerMovimentacao = document.getElementById("btnDrawerMovimentacao");

const CORES_CATEGORIAS = [
  "#134e3a",
  "#caa13d",
  "#2563eb",
  "#7c3aed",
  "#db2777",
  "#ea580c",
  "#0891b2",
  "#64748b"
];

const CHAVE_ANTERIOR="planner-pre-1.9.20";
let ultimaGravacao=null;
let leituraSegura=true;
let ativos = carregarAtivos();
let serieMercado=serieValida(JSON.parse(armazenamentoCervi.getItem("planner-serie-v1")||"[]"));
let serieImportacao=[];
let referencia=armazenamentoCervi.getItem("planner-ref")||"",refPendente="";
try{if(referencia)lerHistoricoReferencias(referencia)}catch{referencia=""}
let ativoEmEdicaoId = null;
let ativoParaExcluirId = null;
let dadosImportacaoPendentes = null;
let ordenacao = { campo: "t", direcao: "asc" };
let toastTimeout = null;
let passiveSettings = carregarConfiguracoesRenda();
let ativoNoDrawerId = null;
let moedaResumo = armazenamentoCervi.getItem(SUMMARY_CURRENCY_KEY) === "USD" ? "USD" : "BRL";
let moedaMovimentacoes = armazenamentoCervi.getItem(MOVEMENT_CURRENCY_KEY) === "USD" ? "USD" : "BRL";

function criarId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `ativo-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizarMovimentacao(movimentacao) {
  if (!movimentacao || typeof movimentacao !== "object") return null;

  const tipo = ["compra", "venda", "rendimento"].includes(String(movimentacao.tipo))
    ? String(movimentacao.tipo)
    : "compra";
  const quantidadeMov = Math.max(0, numeroSeguro(movimentacao.q ?? movimentacao.quantidade));
  const precoMov = Math.max(0, numeroSeguro(movimentacao.preco ?? movimentacao.p ?? movimentacao.valor));

  if ((tipo === "compra" || tipo === "venda") && quantidadeMov <= 0) return null;
  if (tipo === "rendimento" && precoMov <= 0) return null;

  return {
    bruto:Number.isFinite(movimentacao.bruto)?movimentacao.bruto:null,
    imposto:Number.isFinite(movimentacao.imposto)?movimentacao.imposto:null,
    natureza:["DIVIDENDO","JCP","RENDIMENTO FII"].includes(movimentacao.natureza)?movimentacao.natureza:"",
    proventoId: String(movimentacao.proventoId || ""),
    id: String(movimentacao.id || criarId()),
    tipo,
    data: validarData(movimentacao.data || ""),
    q: tipo === "rendimento" ? 0 : quantidadeMov,
    preco: precoMov,
    corretora: String(movimentacao.corretora || "").trim(),
    observacao: String(movimentacao.observacao || "").trim()
  };
}

function normalizarAtivo(ativo) {
  const preco = numeroSeguro(ativo.p ?? ativo.precoMedio);
  const tipo = String(ativo.c ?? ativo.categoria ?? "FII");
  const cotacaoAtual = numeroSeguro(ativo.cot ?? ativo.cotacao, 0);
  const movimentacoes = Array.isArray(ativo.movimentacoes)
    ? ativo.movimentacoes.map(normalizarMovimentacao).filter(Boolean)
    : [];

  return {
    id: String(ativo.id || criarId()),
    t: String(ativo.t ?? ativo.ticker ?? "").trim().toUpperCase(),
    tickerMercado: String(ativo.tickerMercado ?? "").trim().toUpperCase(),
    c: tipo,
    m: ativo.m ?? ativo.moeda ?? inferirMoeda(tipo),
    q: numeroSeguro(ativo.q ?? ativo.quantidade),
    p: preco,
    cot: cotacaoAtual,
    idFiscal:String(ativo.idFiscal||ativo.cnpj||"").trim(),
    revisao:String(ativo.revisao||""),
    saldoAntesEncerramento:numeroSeguro(ativo.saldoAntesEncerramento),
    pendenciaSaldo:numeroSeguro(ativo.pendenciaSaldo),
    fonteCot:String(ativo.fonteCot||""),
    dy: numeroSeguro(ativo.dy ?? ativo.dividendYield),
    data: validarData(ativo.data ?? ativo.dataCompra ?? ""),
    corretora: String(ativo.corretora ?? "").trim(),
    favorito: Boolean(ativo.favorito),
    movimentacoes,
    ajustes: Array.isArray(ativo.ajustes)?ativo.ajustes.filter(e=>e&&validarData(e.data)&&Number.isFinite(e.delta)):[],
    cotPendente: Boolean(ativo.cotPendente),
    baseProventos: ativo.baseProventos || null,
    eventosFonte:Array.isArray(ativo.eventosFonte)?ativo.eventosFonte.filter(e=>e&&typeof e.data==="string"&&validarData(e.data)):[],
    dividendosImportados: Array.isArray(ativo.dividendosImportados)
      ? ativo.dividendosImportados.map((evento) => ({
          parcela: String(evento.parcela || ""),
          symbol: String(evento.symbol || ativo.t || "").toUpperCase(),
          label: String(evento.label || "DIVIDENDO"),
          rate: Math.max(0, numeroSeguro(evento.rate)),
          paymentDate: validarData(String(evento.paymentDate || "").slice(0, 10)),
          lastDatePrior: validarData(String(evento.lastDatePrior || "").slice(0, 10)),
          exDate: validarData(String(evento.exDate || "").slice(0, 10)),
          source: String(evento.source || "")
        })).filter((evento) => evento.rate > 0 && (evento.lastDatePrior || evento.paymentDate))
      : []
  };
}

// Só aceitar campos com semântica conhecida. Quantidade declarada é a referência.
function prepararCarteira(lista) {
  if (!Array.isArray(lista) || !lista.length) throw Error("Carteira vazia ou formato desconhecido.");
  const ids = new Map(), movimentos = new Set(), lotes = [];
  const hoje = diaBrasil();
  function opcional(valor) {
    return valor == null || (typeof valor==="string" && !valor.trim()) ? 0 : decimal(valor);
  }
  function decimal(valor) {
    if (typeof valor === "string") {
      valor = valor.trim();
      if (/^\d{1,3}(\.\d{3})+,\d+$/.test(valor)) valor = valor.replaceAll(".", "");
      if (!/^\d+([.,]\d+)?$/.test(valor)) throw Error("Número inválido no backup.");
      valor = Number(valor.replace(",", "."));
    }
    if (!Number.isFinite(valor) || valor < 0) throw Error("Quantidade ou valor inválido.");
    return valor;
  }
  for (const raw of lista) {
    if (!raw || typeof (raw.t ?? raw.ticker) !== "string" || !(raw.t ?? raw.ticker).trim()
        || !(raw.c ?? raw.categoria)) throw Error("Confira ticker e categoria.");
    if (typeof (raw.c ?? raw.categoria)!=="string" ||
        (raw.dividendosImportados!=null && !Array.isArray(raw.dividendosImportados)) ||
        (raw.ajustes!=null && !Array.isArray(raw.ajustes))) throw Error("Formato incompatível.");
    if (raw.id) {
      const id = String(raw.id), registro = JSON.stringify(raw);
      if (ids.get(id) === registro) continue;
      if (ids.has(id)) throw Error("Mesmo identificador em posições divergentes.");
      ids.set(id, registro);
    }
    const movs = raw.movimentacoes ?? [];
    if (!Array.isArray(movs)) throw Error("Histórico inválido.");
    const movimentacoes = movs.map(m => {
      if (!["compra","venda","rendimento"].includes(m.tipo)) throw Error("Tipo de movimentação desconhecido.");
      if (m.id && movimentos.has(String(m.id))) throw Error("Movimentação repetida. Confira o histórico.");
      if (m.id) movimentos.add(String(m.id));
      return {...m, q:m.tipo==="rendimento"?0:decimal(m.q ?? m.quantidade),
        preco:decimal(m.preco ?? m.p ?? m.valor ?? 0)};
    });
    const a = normalizarAtivo({...raw, movimentacoes, q:decimal(raw.q ?? raw.quantidade),
      p:opcional(raw.p ?? raw.precoMedio), cot:opcional(raw.cot ?? raw.cotacao)});
    if (!["USD","BRL"].includes(a.m) || a.movimentacoes.length !== movs.length ||
        a.ajustes.length !== (raw.ajustes ?? []).length) throw Error("Moeda ou histórico incompatível.");
    if (a.dividendosImportados.length !== (raw.dividendosImportados ?? []).length)
      throw Error("Há proventos inválidos no arquivo.");
    if (a.q > 0 && !a.p) {
      const custo = opcional(raw.custoAquisicao);
      if (custo) a.p = custo / a.q;
      else if (!a.ajustes.length && a.movimentacoes.every(m => m.tipo==="rendimento" ||
          (m.data && m.data<=hoje && Number.isFinite(Date.parse(m.data)) && new Date(m.data).toISOString().startsWith(m.data)))) {
        const pos = Fiscal.posicao(a, hoje);
        if (pos.custo > 0 && Math.abs(pos.q-a.q)<1e-8) a.p = pos.custo/a.q;
      }
    }
    if (!Number.isFinite(a.p) || !Number.isFinite(a.q*a.cot) || !Number.isFinite(a.q*a.p))
      throw Error("Valores fora do intervalo suportado.");
    lotes.push(a);
  }
  const resultado = consolidarAtivosDuplicados(migrarHistoricoInicial(lotes).migrados);
  if (resultado.some(a=>!Number.isFinite(a.q*a.p) || !Number.isFinite(a.q*a.cot)))
    throw Error("Total fora do intervalo suportado.");
  return resultado;
}

function consolidarAtivosDuplicados(lista) {
  const consolidados = new Map();

  lista.forEach((ativo) => {
    if (!ativo.t) return;

    const chave = `${ativo.t}::${ativo.m}`;
    const existente = consolidados.get(chave);

    if (!existente) {
      consolidados.set(chave, { ...ativo, movimentacoes: [...(ativo.movimentacoes || [])] });
      return;
    }

    const quantidadeAnterior = numeroSeguro(existente.q);
    const quantidadeNova = numeroSeguro(ativo.q);
    const quantidadeTotal = quantidadeAnterior + quantidadeNova;
    const custoTotal = (quantidadeAnterior * numeroSeguro(existente.p)) +
      (quantidadeNova * numeroSeguro(ativo.p));

    if (existente.c !== ativo.c || (existente.tickerMercado && ativo.tickerMercado && existente.tickerMercado !== ativo.tickerMercado))
      throw Error("Cadastros incompatíveis para " + ativo.t);
    existente.tickerMercado ||= ativo.tickerMercado;
    existente.ajustes.push(...ativo.ajustes);
    existente.dividendosImportados = unirProventos(existente.dividendosImportados, ativo.dividendosImportados);
    existente.baseProventos ||= ativo.baseProventos;
    if (ativo.cot > 0) existente.cotPendente = ativo.cotPendente;
    existente.q = quantidadeTotal;
    existente.p = quantidadeTotal > 0 && (!quantidadeAnterior || existente.p>0) && (!quantidadeNova || ativo.p>0) ? custoTotal / quantidadeTotal : 0;
    existente.cot = numeroSeguro(ativo.cot) > 0 ? numeroSeguro(ativo.cot) : existente.cot;
    existente.dy = numeroSeguro(ativo.dy) > 0 ? numeroSeguro(ativo.dy) : existente.dy;
    existente.data = ativo.data || existente.data;
    existente.corretora = ativo.corretora || existente.corretora;
    existente.favorito = existente.favorito || ativo.favorito;
    existente.movimentacoes = [
      ...(existente.movimentacoes || []),
      ...(ativo.movimentacoes || [])
    ];
  });

  return [...consolidados.values()];
}

function migrarHistoricoInicial(lista) {
  let houveMigracao = false;

  const migrados = lista.map((ativo) => {
    if (ativo.c==="Reserva de valor" || (ativo.movimentacoes || []).length > 0) return ativo;

    const quantidade = numeroSeguro(ativo.q);
    const precoMedio = numeroSeguro(ativo.p);

    // Ativos cadastrados antes da v1.9.6 já tinham posição, data e corretora,
    // mas ainda não possuíam histórico. Criamos uma compra inicial apenas
    // para representar a posição existente, sem recalcular ou alterar a carteira.
    if (quantidade <= 0 || precoMedio <= 0) return ativo;

    houveMigracao = true;
    return {
      ...ativo,
      movimentacoes: [{
        id: criarId(),
        tipo: "compra",
        data: ativo.data || "",
        q: quantidade,
        preco: precoMedio,
        corretora: ativo.corretora || "",
        observacao: "Posição inicial migrada automaticamente para o histórico."
      }]
    };
  });

  return { migrados, houveMigracao };
}

function carregarAtivos() {
  try {
    ultimaGravacao=armazenamentoCervi.getItem(STORAGE_KEY);
    const dados = JSON.parse(ultimaGravacao || "[]");

    if (!Array.isArray(dados)||dados.some(a=>!a || !(a.t || a.ticker))) throw Error("Backup inválido");
    if (dados.length && !armazenamentoCervi.getItem(CHAVE_ANTERIOR)) {
      const anterior=JSON.stringify({app:"Planner Financeiro",versao:5,exportadoEm:new Date().toISOString(),ativos:dados});
      armazenamentoCervi.setItem(CHAVE_ANTERIOR,anterior);
      if(armazenamentoCervi.getItem(CHAVE_ANTERIOR)!==anterior) throw Error("Falha na cópia de segurança");
    }

    return dados.length ? prepararCarteira(dados) : [];
  } catch (erro) {
    leituraSegura=false;
    window.alert("A carteira não pôde ser carregada ou copiada. A gravação foi bloqueada para preservar o original. Não limpe os dados do navegador.");
    throw erro;
    return [];
  }
}

function numeroSeguro(valor, padrao = 0) {
  const numero = Number(valor);
  return Number.isFinite(numero) ? numero : padrao;
}

function validarData(valor) {
  if (!valor || !/^\d{4}-\d{2}-\d{2}$/.test(String(valor))) {
    return "";
  }

  return String(valor);
}

function inferirMoeda(tipo) {
  return tipo === "Stock" || tipo === "ETF Internacional" || tipo === "REIT" ? "USD" : "BRL";
}

function formatarMoeda(valor, codigoMoeda) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: codigoMoeda,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numeroSeguro(valor));
}

function formatarPercentual(valor) {
  return new Intl.NumberFormat("pt-BR", {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(numeroSeguro(valor) / 100);
}

function formatarData(valor) {
  if (!valor) return "—";

  const [ano, mes, dia] = valor.split("-");
  return `${dia}/${mes}/${ano}`;
}

function descricaoMoeda(codigoMoeda) {
  return codigoMoeda === "USD" ? "🇺🇸 Dólar (US$)" : "🇧🇷 Real (R$)";
}

function classeResultado(valor) {
  if (valor > 0) return "positive";
  if (valor < 0) return "negative";
  return "neutral";
}

function escaparHtml(valor) {
  return String(valor)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function salvarLocalmente() {
  if(!leituraSegura || armazenamentoCervi.getItem(STORAGE_KEY)!==ultimaGravacao){
    if(leituraSegura)window.alert("A carteira mudou em outra aba. Recarregue a página antes de editar.");
    leituraSegura=false;
    throw Error("Carteira alterada externamente");
  }
  const dados=JSON.stringify(ativos);
  if(dados===ultimaGravacao)return;
  armazenamentoCervi.setItem(STORAGE_KEY,dados);
  ultimaGravacao=dados;
}

function rotuloCategoriaCarteira(categoriaAtivo) {
  const rotulos = {
    Todos: "Todos",
    "Ação": "Ações",
    FII: "FIIs",
    Stock: "Stocks",
    REIT: "REITs",
    "ETF Brasil": "ETFs Brasil",
    "ETF Internacional": "ETFs / UCITS",
    BDR: "BDRs",
    "Renda Fixa": "Renda Fixa"
  };
  return rotulos[categoriaAtivo] || categoriaAtivo;
}

const CLASSES_PAINEL = [
  ["Ações Brasil","Ação"],["FIIs","FII"],["Stocks","Stock"],["REITs","REIT"],
  ["ETFs Internacionais","ETF Internacional"],["ETFs Brasil","ETF Brasil"],
  ["BDRs","BDR"],["Renda fixa","Renda Fixa"],["Reservas","classe:Reservas"],["Bitcoin","classe:Bitcoin"]
];
const coresClasses=["#239c79","#d6a63d","#5489c7","#9276c4","#d67e5c","#8ba755","#a97d60","#647b96","#7d9b8c","#e49d39","#9c9295"];
function classePainel(a){
  if(a.c==="Reserva de valor")return /^(BTC|BITCOIN)$/.test(a.t)?"Bitcoin":"Reservas";
  return ({"Ação":"Ações Brasil","FII":"FIIs","Stock":"Stocks","REIT":"REITs","ETF Internacional":"ETFs Internacionais","ETF Brasil":"ETFs Brasil","BDR":"BDRs","Renda Fixa":"Renda fixa"})[a.c]||"Outros";
}
function correspondeClassePainel(a,cat){
  // Subfiltros opcionais, sem criar classes ou metas adicionais.
  if(cat==="classe:Europa"||cat==="classe:ETFs exterior"){
    const londres=a.c==="ETF Internacional"&&(!!Patrimonio.lse(a)||/\.L$/.test(a.tickerMercado||a.t));
    return a.c==="ETF Internacional"&&(cat==="classe:Europa"?londres:!londres);
  }
  return cat==="Todos"||(cat.startsWith("classe:")?classePainel(a)===cat.slice(7):a.c===cat);
}
function atualizarFiltrosRapidosCategoria() {
  if (!categoryQuickFilters || !filtroCategoria) return;
  const posicoes=ativos.filter(a=>a.q>0);
  const categorias=[["Todos","Todos"],...CLASSES_PAINEL,["Outros","classe:Outros"]];
  const selecionada=filtroCategoria.value||"Todos";
  categoryQuickFilters.innerHTML=categorias.filter(([nome,cat])=>cat==="Todos"||posicoes.some(a=>correspondeClassePainel(a,cat))||cat===selecionada).map(([nome,cat])=>{
    const n=posicoes.filter(a=>correspondeClassePainel(a,cat)).length;
    return `<button type="button" class="category-chip ${selecionada===cat?"active":""}" aria-pressed="${selecionada===cat}" data-category-filter="${escaparHtml(cat)}">${escaparHtml(nome)}<span>${n}</span></button>`;
  }).join("");
}

function obterAtivosVisiveis() {
  const termo = buscaAtivo.value.trim().toLocaleUpperCase("pt-BR");
  const categoriaSelecionada = filtroCategoria.value;
  const filtrarFavoritos = somenteFavoritos.checked;

  return ativos
    .filter((ativo) => {
      const textoBusca = ativo.t.toLocaleUpperCase("pt-BR");
      const correspondeBusca = !termo || textoBusca.includes(termo);
      const correspondeCategoria =
        correspondeClassePainel(ativo,categoriaSelecionada);
      const correspondeFavorito = !filtrarFavoritos || ativo.favorito;

      return ativo.q>0 && correspondeBusca && correspondeCategoria && correspondeFavorito;
    })
    .sort((a, b) => compararAtivos(a, b, ordenacao.campo, ordenacao.direcao));
}

function compararAtivos(a, b, campo, direcao) {
  const valorA = a[campo];
  const valorB = b[campo];
  let resultado = 0;

  if (typeof valorA === "number" && typeof valorB === "number") {
    resultado = valorA - valorB;
  } else if (typeof valorA === "boolean" && typeof valorB === "boolean") {
    resultado = Number(valorA) - Number(valorB);
  } else {
    resultado = String(valorA ?? "").localeCompare(String(valorB ?? ""), "pt-BR", {
      sensitivity: "base"
    });
  }

  return direcao === "asc" ? resultado : -resultado;
}

function calcularTotais() {
  const totais = {
    BRL: { investido: 0, mercado: 0, rendimentos: 0, dyPonderado: 0 },
    USD: { investido: 0, mercado: 0, rendimentos: 0, dyPonderado: 0 }
  };

  ativos.forEach((ativo) => {
    const grupo = totais[ativo.m] || totais.BRL;
    const investido = ativo.q * ativo.p;
    const mercado = ativo.q * ativo.cot;
    const rendimentos = ativo.q * (indicadores12(ativo).unitario ?? 0);

    grupo.investido += investido;
    grupo.mercado += mercado;
    grupo.rendimentos += rendimentos;
    grupo.dyPonderado += mercado * (indicadores12(ativo).dy ?? 0);
  });

  Object.values(totais).forEach((grupo) => {
    grupo.dyMedio = grupo.mercado > 0 ? grupo.dyPonderado / grupo.mercado : 0;
    grupo.lucro = grupo.mercado - grupo.investido;
    grupo.rentabilidade =
      grupo.investido > 0 ? (grupo.lucro / grupo.investido) * 100 : 0;
  });

  return totais;
}


const SIMPLE_ICON_SLUGS = {
  AAPL: "apple", COST: "costco", FTNT: "fortinet", MSFT: "microsoft",
  AMZN: "amazon", GOOGL: "google", GOOG: "google", META: "meta",
  NVDA: "nvidia", TSLA: "tesla", KO: "cocacola", MCD: "mcdonalds",
  DIS: "disney", WMT: "walmart", V: "visa", MA: "mastercard",
  NFLX: "netflix", PYPL: "paypal", ADBE: "adobe", INTC: "intel",
  AMD: "amd", ORCL: "oracle", CRM: "salesforce", QCOM: "qualcomm",
  PETR3: "petrobras", PETR4: "petrobras"
};

const LOGO_DOMAINS = {
  AAPL: "apple.com",
  COST: "costco.com",
  FTNT: "fortinet.com",
  MSFT: "microsoft.com",
  AMZN: "amazon.com",
  GOOGL: "google.com",
  GOOG: "google.com",
  META: "meta.com",
  NVDA: "nvidia.com",
  TSLA: "tesla.com",
  KO: "coca-cola.com",
  MCD: "mcdonalds.com",
  DIS: "thewaltdisneycompany.com",
  VOO: "vanguard.com",
  VTI: "vanguard.com",
  QQQ: "invesco.com",
  SPY: "ssga.com",
  PETR3: "petrobras.com.br",
  PETR4: "petrobras.com.br",
  ITUB3: "itau.com.br",
  ITUB4: "itau.com.br",
  BBAS3: "bb.com.br",
  BBDC3: "bradesco.com.br",
  BBDC4: "bradesco.com.br",
  VALE3: "vale.com",
  WEGE3: "weg.net",
  ABEV3: "ambev.com.br",
  IVVB11: "blackrock.com",
  BOVA11: "blackrock.com",
  VRTA11: "btgpactual.com",
  BTLG11: "btgpactual.com",
  KNRI11: "kinea.com.br",
  KNSC11: "kinea.com.br",
  VISC11: "vinci.com.br",
  MXRF11: "xpasset.com.br",
  HGLG11: "patria.com",
  ITSA4: "itausa.com.br",
  SANB11: "santander.com.br",
  XPML11: "xp.com.br",
  JBSS3: "jbs.com.br",
  ELET3: "eletrobras.com",
  ELET6: "eletrobras.com",
  SUZB3: "suzano.com.br",
  RADL3: "rdsaude.com.br",
  B3SA3: "b3.com.br",
  CGAS5: "comgas.com.br",
  UGPA3: "ultrapar.com.br",
  HYPE3: "hypera.com.br",
  ASAI3: "assai.com.br",
  ENBR3: "enel.com.br",
  GGBR4: "gerdau.com.br",
  CRFB3: "carrefour.com.br",
  SMBU3: "smartfit.com.br",
  ENEV3: "eneva.com.br",
  IRBR3: "irbbrasilseguradora.com.br",
  CVCB3: "cvc.com.br",
  CSNA3: "csn.com.br",
  LREN3: "lrenner.com.br",
  FLRY3: "fleury.com.br",
  MGLU3: "magazineluiza.com.br",
  SOMA3: "somagrupo.com.br",
  PCAR3: "gpabr.com",
  CMIG4: "cemig.com.br",
  PSSA3: "portoseguro.com.br",
  KLBN11: "klabin.com.br",
  VAMO3: "vamos.com.br",
  AMER3: "americanas.com.br",
  NTCO3: "natura.com.br",
  JPM: "jpmorganchase.com",
  BAC: "bankofamerica.com",
  XOM: "exxonmobil.com",
  WMT: "walmart.com",
  MA: "mastercard.com",
  V: "visa.com",
  HD: "homedepot.com",
  CAT: "caterpillar.com",
  CRM: "salesforce.com",
  ORCL: "oracle.com",
  AMD: "amd.com",
  INTC: "intel.com",
  NFLX: "netflix.com",
  PYPL: "paypal.com",
  ABBV: "abbvie.com",
  AVGO: "broadcom.com",
  QCOM: "qualcomm.com",
  TXN: "ti.com",
  AMGN: "amgen.com",
  ISRG: "intuitive.com",
  ADBE: "adobe.com",
  INTU: "intuit.com",
  CMCSA: "comcast.com",
  PEP: "pepsico.com",
  COKE: "coca-cola.com",
  WM: "wastemanagement.com",
  GE: "ge.com",
  UNH: "uhc.com",
  CVS: "cvshealth.com",
  TMO: "thermofisher.com",
  LLY: "lilly.com",
  MRK: "merck.com",
  PFE: "pfizer.com",
  BMY: "bms.com",
  ABBV: "abbvie.com"
};

function siglaAtivo(tickerAtivo) {
  return String(tickerAtivo || "AT")
    .replace(/[^A-Z0-9]/gi, "")
    .slice(0, 3)
    .toUpperCase();
}

function normalizarTickerParaChave(tickerAtivo) {
  return String(tickerAtivo || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Z0-9]/gi, "")
    .toUpperCase();
}

function tipoLogoAtivo(ativo) {
  const categoria = String(ativo.c || "").trim();

  if (categoria === "FII") return "fii";
  if (categoria === "ETF Brasil" || categoria === "ETF Internacional") return "etf";
  if (categoria === "REIT") return "empresa";
  if (categoria === "BDR") return "bdr";

  return "empresa";
}

function obterFontesLogo(ativo) {
  if(location.protocol==="file:"||location.hostname==="127.0.0.1")return [];
  const chave = normalizarTickerParaChave(ativo?.t);
  if (!chave) return [];

  const categoria = String(ativo?.c || "").trim();

  // FIIs e ETFs usam ícones próprios e consistentes. Isso evita que apareça
  // o favicon da gestora no lugar da identidade visual do tipo de ativo.
  if (
    categoria === "FII" ||
    categoria === "ETF Brasil" ||
    categoria === "ETF Internacional" ||
    categoria === "Renda Fixa"
  ) {
    return [];
  }

  const fontes = [];

  // Prioriza SVG vetorial para marcas conhecidas; se falhar, usa as fontes já existentes.
  const simpleIconSlug = SIMPLE_ICON_SLUGS[chave];
  if (simpleIconSlug) {
    fontes.push(`https://cdn.simpleicons.org/${encodeURIComponent(simpleIconSlug)}`);
  }

  const ehAcaoB3 = ativo?.m === "BRL" && (categoria === "Ação" || categoria === "BDR");
  const ehStockAmericana = ativo?.m === "USD" && categoria === "Stock";

  // Logotipos automáticos de ações e BDRs negociados na B3.
  if (ehAcaoB3) {
    fontes.push(`https://icons.brapi.dev/icons/${encodeURIComponent(chave)}.svg`);
  }

  // Logotipos automáticos de stocks negociadas nos Estados Unidos.
  if (ehStockAmericana) {
    fontes.push(`https://financialmodelingprep.com/image-stock/${encodeURIComponent(chave)}.png`);
  }

  // Fontes alternativas por domínio para os tickers conhecidos.
  const dominio = LOGO_DOMAINS[chave];
  if (dominio) {
    const host = String(dominio)
      .trim()
      .replace(/^https?:\/\//i, "")
      .replace(/\/.*$/, "")
      .toLowerCase();

    fontes.push(
      `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=256`,
      `https://icons.duckduckgo.com/ip3/${encodeURIComponent(host)}.ico`
    );
  }

  return [...new Set(fontes)];
}

function tentarProximaFonteLogo(imagem) {
  if (!(imagem instanceof HTMLImageElement)) return;

  let fontes = [];
  try {
    fontes = JSON.parse(imagem.dataset.fontesLogo || "[]");
  } catch {
    fontes = [];
  }

  const indiceAtual = Number(imagem.dataset.indiceLogo || 0);
  const proximoIndice = indiceAtual + 1;

  if (proximoIndice < fontes.length) {
    imagem.dataset.indiceLogo = String(proximoIndice);
    imagem.src = fontes[proximoIndice];
    return;
  }

  const container = imagem.closest(".asset-logo");
  container?.classList.remove("has-image");
  imagem.remove();
}

function criarIconeSvg(tipo) {
  if (tipo === "fii") {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 8.5h16"></path>
        <path d="M6 8.5v8.5"></path>
        <path d="M18 8.5v8.5"></path>
        <path d="M8 11.5h8"></path>
        <path d="M10.5 16.5v-5"></path>
        <path d="M13.5 16.5v-5"></path>
        <path d="M4 17h16"></path>
      </svg>
    `;
  }

  if (tipo === "etf") {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="5" width="16" height="14" rx="3"></rect>
        <path d="M8 8v8"></path>
        <path d="M12 8v8"></path>
        <path d="M16 8v8"></path>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" rx="3"></rect>
      <path d="M8 10h8"></path>
      <path d="M8 14h5"></path>
      <path d="M15 14h1"></path>
    </svg>
  `;
}

function criarLogoHtml(ativo, classeExtra = "") {
  const fontes = obterFontesLogo(ativo);
  const tipoLogo = tipoLogoAtivo(ativo);
  const classes = ["asset-logo", classeExtra, `asset-logo-${tipoLogo}`].filter(Boolean).join(" ");
  const fallback = `<span class="asset-logo-icon asset-logo-placeholder" aria-hidden="true">${criarIconeSvg(tipoLogo)}</span>`;

  if (fontes.length) {
    const fontesSerializadas = escaparHtml(JSON.stringify(fontes));

    return `
      <div class="${classes}" data-logo-ticker="${escaparHtml(ativo.t)}">
        ${fallback}
        <img
          src="${fontes[0]}"
          alt="Logotipo ${escaparHtml(ativo.t)}"
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
          data-fontes-logo="${fontesSerializadas}"
          data-indice-logo="0"
          onload="this.previousElementSibling.hidden=true; this.closest('.asset-logo')?.classList.add('has-image')"
          onerror="tentarProximaFonteLogo(this)"
        >
      </div>
    `;
  }

  return `
    <div class="${classes}">
      ${fallback}
    </div>
  `;
}

function preencherLogoDrawer(ativo) {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = criarLogoHtml(ativo, "asset-logo-large").trim();
  const logoGerado = wrapper.firstElementChild;

  drawerLogo.className = logoGerado?.className || "asset-logo asset-logo-large";
  drawerLogo.innerHTML = logoGerado?.innerHTML || `<span class="asset-logo-icon asset-logo-placeholder" aria-hidden="true">${criarIconeSvg(tipoLogoAtivo(ativo))}</span>`;
}

function abrirDrawerAtivo(id) {
  const ativo = ativos.find((item) => item.id === id);
  if (!ativo) return;

  ativoNoDrawerId = id;
  const investido = ativo.q * ativo.p;
  const mercado = ativo.q * ativo.cot;
  const resultado = mercado - investido;
  const rentabilidade = investido > 0 ? (resultado / investido) * 100 : 0;
  preencherLogoDrawer(ativo);
  drawerCategoria.textContent = ativo.c;
  drawerTicker.textContent = ativo.t;
  drawerMoeda.textContent = descricaoMoeda(ativo.m);
  drawerResultado.textContent = !(ativo.cot > 0 && ativo.p > 0) ? "—" : formatarMoeda(resultado, ativo.m);
  drawerResultado.className = classeResultado(resultado);
  drawerRentabilidade.textContent = !(ativo.cot > 0 && ativo.p > 0) ? "—" : formatarPercentual(rentabilidade);
  drawerRentabilidade.className = classeResultado(rentabilidade);
  drawerQuantidade.textContent = ativo.q.toLocaleString("pt-BR",{maximumFractionDigits:8});
  drawerPrecoMedio.textContent = !ativo.p?"—":formatarMoeda(ativo.p, ativo.m);
  drawerCotacao.textContent = !(ativo.cot > 0) ? "—" : formatarMoeda(ativo.cot, ativo.m);
  drawerInvestido.textContent = !ativo.p?"—":formatarMoeda(investido, ativo.m);
  drawerMercado.textContent = !(ativo.cot > 0) ? "—" : formatarMoeda(mercado, ativo.m);
  pintarIndicadores(ativo);
  consultarNoPainel(ativo);
  renderizarHistoricoDrawer(ativo);

  assetDrawerBackdrop.hidden = false;
  assetDrawer.classList.add("open");
  assetDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  btnFecharDrawer.focus();
}

function fecharDrawerAtivo() {
  ativoNoDrawerId = null;
  assetDrawer.classList.remove("open");
  assetDrawer.setAttribute("aria-hidden", "true");
  assetDrawerBackdrop.hidden = true;
  document.body.classList.remove("drawer-open");
}

function atualizar() {
  tabela.innerHTML = "";
  atualizarFiltrosRapidosCategoria();
  if(!document.getElementById("viewReservas").hidden)renderizarReservas();

  const totais = calcularTotais();
  const ativosVisiveis = obterAtivosVisiveis();

  ativosVisiveis.forEach((ativo) => {
    const investido = ativo.q * ativo.p;
    const mercado = ativo.q * ativo.cot;
    const resultado = mercado - investido;
    const rentabilidade = investido > 0 ? (resultado / investido) * 100 : 0;

    const linha = document.createElement("tr");
    linha.dataset.id = ativo.id;
    linha.tabIndex = 0;
    linha.setAttribute("aria-label", `Abrir detalhes de ${ativo.t}`);
    linha.innerHTML = `
      <td class="favorite-column">
        <button
          class="favorite-button ${ativo.favorito ? "active" : ""}"
          type="button"
          data-action="favorito"
          data-id="${escaparHtml(ativo.id)}"
          aria-label="${ativo.favorito ? "Remover" : "Adicionar"} ${escaparHtml(ativo.t)} dos favoritos"
          title="${ativo.favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}"
        >★</button>
      </td>
      <td>
        <div class="asset-cell">
          ${criarLogoHtml(ativo)}
          <div class="asset-name">
            <strong>${escaparHtml(ativo.t)}</strong>
            <small>${escaparHtml(ativo.c)} · ${ativo.m === "USD" ? "Dólar" : "Real"}</small>
          </div>
        </div>
      </td>
      <td>${escaparHtml(ativo.c)}</td>
      <td>${ativo.q.toLocaleString("pt-BR",{maximumFractionDigits:8})}</td>
      <td>${ativo.p?formatarMoeda(ativo.p, ativo.m):"Pendente"}</td>
      <td>${!(ativo.cot > 0) ? "Sem cotação" : formatarMoeda(ativo.cot, ativo.m)}</td>
      <td>${!(ativo.cot > 0) ? "—" : formatarMoeda(mercado, ativo.m)}</td>
      <td class="${classeResultado(resultado)}">${!(ativo.cot > 0 && ativo.p > 0) ? "—" : formatarMoeda(resultado, ativo.m)}</td>
      <td class="${classeResultado(rentabilidade)}">${!(ativo.cot > 0 && ativo.p > 0) ? "—" : formatarPercentual(rentabilidade)}</td>
      <td>
        <button class="details-button" type="button" data-action="detalhes" data-id="${escaparHtml(ativo.id)}">
          Detalhes
        </button>
      </td>
    `;
    tabela.appendChild(linha);
  });

  const possuiBRL = ativos.some((ativo) => ativo.m === "BRL");
  const possuiUSD = ativos.some((ativo) => ativo.m === "USD");

  const totalResumo = totais[moedaResumo];
  const faltantes = ativos.filter(a=>a.m === moedaResumo && a.q>0 && !(a.cot>0)).map(a=>a.t);
  apresentarTotal();
  listaAjustes();
  const carteira = ativos.filter(a => a.m === moedaResumo && a.q > 0);
  const comCusto = carteira.filter(a => a.p > 0);
  const pares = comCusto.filter(a => a.cot > 0);
  const nomeMoeda = moedaResumo === "USD" ? "Dólar" : "Real";
  const somarCusto = lista => lista.reduce((s,a) => s + a.q * a.p, 0);
  const resultadoSinal = pares.reduce((s,a) => s + a.q * (a.cot - a.p), 0);
  const parcial = lista => lista.length < carteira.length ? `Parcial · ${lista.length}/${carteira.length} · ` : "";
  valorInvestidoEl.textContent = comCusto.length ? formatarMoeda(somarCusto(comCusto), moedaResumo) : "—";
  detalheInvestidoEl.textContent = parcial(comCusto) + comCusto.length + " com custo em " + nomeMoeda;
  valorMercadoEl.textContent = pares.length || carteira.some(a=>a.cot>0) ? formatarMoeda(totalResumo.mercado, moedaResumo) : "—";
  lucroPrejuizoEl.textContent = pares.length ? formatarMoeda(resultadoSinal, moedaResumo) : "—";
  lucroPrejuizoEl.className = classeResultado(resultadoSinal);
  rentabilidadeCarteiraEl.textContent = parcial(pares) + (pares.length ? formatarPercentual(100 * resultadoSinal / somarCusto(pares)) : "Falta custo ou cotação");
  rentabilidadeCarteiraEl.className = `card-detail ${classeResultado(resultadoSinal)}`;
  detalheMercadoEl.textContent = faltantes.length ? "Parcial · sem cotação: "+faltantes.join(", ") : `Patrimônio da carteira em ${nomeMoeda}`;

  summaryCurrencyButtons.forEach((botao) => {
    const ativo = botao.dataset.summaryCurrency === moedaResumo;
    botao.classList.toggle("active", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });
  estadoVazio.hidden = ativosVisiveis.length > 0;
  contadorAtivos.textContent = formatarContador(ativosVisiveis.length, ativos.filter(a=>a.q>0).length);

  const aberto = ativos.find(a=>a.id===ativoNoDrawerId);
  if (aberto) pintarIndicadores(aberto);
  atualizarIndicadores(totais, possuiBRL, possuiUSD);

  salvarLocalmente();
  atualizarRendaPassiva();
  atualizarMovimentacoes();
  if(!document.getElementById("viewTri").hidden) mostrarRelatorio(ativos,diaBrasil());
  if (!document.getElementById("viewIR").hidden) painelIR(ativos,diaBrasil(),chaveProvento,abrirDrawerAtivo);
}

function formatarResumo(valorBRL, valorUSD, possuiBRL, possuiUSD) {
  if (possuiBRL && possuiUSD) {
    return `${formatarMoeda(valorBRL, "BRL")} · ${formatarMoeda(valorUSD, "USD")}`;
  }

  if (possuiUSD) {
    return formatarMoeda(valorUSD, "USD");
  }

  return formatarMoeda(valorBRL, "BRL");
}

function formatarRentabilidadeResumo(totais, possuiBRL, possuiUSD) {
  if (possuiBRL && possuiUSD) {
    return `${formatarPercentual(totais.BRL.rentabilidade)} em R$ · ${formatarPercentual(totais.USD.rentabilidade)} em US$`;
  }

  if (possuiUSD) {
    return formatarPercentual(totais.USD.rentabilidade);
  }

  return formatarPercentual(totais.BRL.rentabilidade);
}

function formatarContador(visiveis, total) {
  const rotuloTotal = total === 1 ? "ativo" : "ativos";

  if (visiveis === total) {
    return `${total} ${rotuloTotal}`;
  }

  return `${visiveis} de ${total} ${rotuloTotal}`;
}

function atualizarIndicadores(totais, possuiBRL, possuiUSD) {
  indicadorQuantidade.textContent = ativos.filter(a=>a.q>0).length.toLocaleString("pt-BR");
  indicadorFavoritos.textContent = ativos.filter((ativo) => ativo.q>0 && ativo.favorito).length.toLocaleString("pt-BR");

  const desempenhos = ativos
    .filter((ativo) => numeroSeguro(ativo.p) > 0 && ativo.cot > 0 && ativo.q > 0)
    .map((ativo) => ({
      ticker: ativo.t,
      percentual: ((numeroSeguro(ativo.cot) - numeroSeguro(ativo.p)) / numeroSeguro(ativo.p)) * 100
    }))
    .filter((item) => Number.isFinite(item.percentual));

  if (desempenhos.length) {
    const melhor = desempenhos.reduce((a, b) => b.percentual > a.percentual ? b : a);
    const pior = desempenhos.reduce((a, b) => b.percentual < a.percentual ? b : a);
    indicadorMelhorAtivo.textContent = `${melhor.ticker} · ${formatarPercentual(melhor.percentual)}`;
    indicadorMelhorAtivo.className = melhor.percentual > 0 ? "positive" : melhor.percentual < 0 ? "negative" : "neutral";
    indicadorPiorAtivo.textContent = `${pior.ticker} · ${formatarPercentual(pior.percentual)}`;
    indicadorPiorAtivo.className = pior.percentual > 0 ? "positive" : pior.percentual < 0 ? "negative" : "neutral";
  } else {
    indicadorMelhorAtivo.textContent = "—";
    indicadorMelhorAtivo.className = "neutral";
    indicadorPiorAtivo.textContent = "—";
    indicadorPiorAtivo.className = "neutral";
  }
  for(const [moeda,el] of [["BRL",indicadorDyBRL],["USD",indicadorDyUSD]]){
    const todos=ativos.filter(a=>a.m===moeda&&a.q>0);
    const com=todos.filter(a=>indicadores12(a).dy!==null&&a.cot>0);
    const valor=com.reduce((s,a)=>s+a.q*a.cot,0);
    el.textContent=valor?formatarPercentual(com.reduce((s,a)=>s+a.q*a.cot*indicadores12(a).dy,0)/valor)+(com.length<todos.length?" · "+com.length+"/"+todos.length:""):"—";
  }
  indicadorRendimentos.textContent = formatarResumo(
    totais.BRL.rendimentos,
    totais.USD.rendimentos,
    possuiBRL,
    possuiUSD
  );
}

function agruparAlocacao(codigoMoeda) {
  const mapa = new Map();

  ativos
    .filter((ativo) => ativo.m === codigoMoeda)
    .forEach((ativo) => {
      const mercado = ativo.q * ativo.cot;
      mapa.set(ativo.c, (mapa.get(ativo.c) || 0) + mercado);
    });

  return [...mapa.entries()]
    .map(([categoriaAtivo, valor]) => ({ categoria: categoriaAtivo, valor }))
    .filter((item) => item.valor > 0)
    .sort((a, b) => b.valor - a.valor);
}

function renderizarAlocacao(divisao) {
  const mapa=divisao.mapa;
  const grupos=classesComOutros.map(([nome],i)=>({nome,...mapa.get(nome),cor:coresClasses[i]}));
  alocacaoConteudo.innerHTML=["BRL","USD"].map(m=>{
    const real=m==="BRL",total=grupos.reduce((s,g)=>s+g[real?"br":"usd"],0);
    const dados=grupos.filter(g=>g[real?"br":"usd"]>0).map(g=>({...g,valor:g[real?"br":"usd"]}));
    const titulo=real?"Carteira em reais":"Carteira em dólares";
    const subtitulo=real?"Foco em renda e dividendos":divisao.pendente?"Subtotal em USD · Bitcoin aguarda câmbio":"Foco em crescimento patrimonial";
    return `<article class="painel-moeda"><h4>${titulo}</h4><small>${subtitulo}</small><div class="painel-moeda-conteudo">${roscaPainel(dados,total,m)}<div class="painel-moeda-legenda">${dados.map(g=>`<div><span><i style="background:${g.cor}"></i>${escaparHtml(g.nome)}</span><b>${formatarPercentual(g.valor/total*100)}</b></div>`).join("")||"<small>Sem valor de mercado registrado.</small>"}</div></div></article>`;
  }).join("");
}

function ajustarMoedaPeloTipo() {
  if (categoria.value === "Stock" || categoria.value === "ETF Internacional" || categoria.value === "REIT") {
    moeda.value = "USD";
  } else {
    moeda.value = "BRL";
  }
}

// Catálogo inicial complementado pelas posições salvas (inclusive as encerradas).
// Não atribuímos categorias por sufixo: por exemplo, 11 também é usado por ETFs e units.
const catalogoAtivos = [
  ["Ação","BRL",[
    ["CPFE3","CPFL Energia"],["WEGE3","WEG"],["VALE3","Vale"],["PETR3","Petrobras ON"],["PETR4","Petrobras PN"],
    ["ITUB3","Itaú ON"],["ITUB4","Itaú PN"],["ITSA4","Itaúsa"],["BBAS3","Banco do Brasil"],["BBDC3","Bradesco ON"],["BBDC4","Bradesco PN"],
    ["SANB11","Santander Brasil"],["TAEE11","Taesa"],["ALUP11","Alupar"],["PSSA3","Porto Seguro"],["EGIE3","Engie Brasil"],
    ["ABEV3","Ambev"],["B3SA3","B3"],["SUZB3","Suzano"],["RADL3","RD Saúde"],["FLRY3","Fleury"],["LREN3","Lojas Renner"],
    ["GGBR4","Gerdau"],["VIVT3","Telefônica Brasil"],["TIMS3","TIM"],["BBSE3","BB Seguridade"]
  ]],
  ["FII","BRL",[
    ["XPLG11","XP Log"],["XPML11","XP Malls"],["KNRI11","Kinea Renda Imobiliária"],["KNSC11","Kinea Securities"],
    ["HGLG11","Logística"],["BTLG11","BTG Logística"],["VISC11","Vinci Shopping Centers"],["VRTA11","Fator Verità"],
    ["MXRF11","Maxi Renda"],["HGRU11","Renda Urbana"],["HGBS11","Hedge Brasil Shopping"],["KNCR11","Kinea Rendimentos"],
    ["KNIP11","Kinea Índices de Preços"],["VILG11","Vinci Logística"],["BRCO11","Bresco Logística"],["PVBI11","VBI Prime Properties"],["TRXF11","TRX Real Estate"]
  ]],
  ["ETF Brasil","BRL",[["BOVA11","Ibovespa"],["IVVB11","S&P 500"],["SMAL11","Small Caps"],["WRLD11","Ações globais"],["SPXI11","S&P 500"],["HASH11","Criptoativos"]]],
  ["Stock","USD",[
    ["AAPL","Apple"],["MSFT","Microsoft"],["AMZN","Amazon"],["GOOGL","Alphabet A"],["GOOG","Alphabet C"],["META","Meta"],
    ["COST","Costco"],["WMT","Walmart"],["NVDA","Nvidia"],["TSLA","Tesla"],["KO","Coca-Cola"],["MCD","McDonald's"],
    ["V","Visa"],["MA","Mastercard"],["DIS","Disney"],["NFLX","Netflix"],["PYPL","PayPal"],["ADBE","Adobe"],["INTC","Intel"],
    ["AMD","AMD"],["ORCL","Oracle"],["CRM","Salesforce"],["QCOM","Qualcomm"],["FTNT","Fortinet"],["BRK.B","Berkshire Hathaway"],
    ["JPM","JPMorgan"],["JNJ","Johnson & Johnson"],["PG","Procter & Gamble"],["PEP","PepsiCo"],["XOM","Exxon Mobil"]
  ]],
  ["REIT","USD",[["O","Realty Income"],["PLD","Prologis"],["VICI","VICI Properties"],["AMT","American Tower"],["EQIX","Equinix"],["DLR","Digital Realty"],["WELL","Welltower"],["SPG","Simon Property Group"]]],
  ["ETF Internacional","USD",[["VOO","Vanguard S&P 500"],["VTI","Vanguard Total Stock Market"],["QQQ","Invesco Nasdaq 100"],["SPY","SPDR S&P 500"],["VT","Vanguard Total World"],["SCHD","Schwab US Dividend Equity"],["CSPX","iShares Core S&P 500 UCITS"],["CNDX","iShares Nasdaq 100 UCITS"],["SEMI","iShares MSCI Global Semiconductors UCITS"],["SMH","VanEck Semiconductor (EUA)"],["SMH.L","VanEck Semiconductor UCITS (Londres)"]]],
].flatMap(([c,m,items])=>items.map(([t,nome])=>({t,c,m,nome})));

const tickerSuggestions = document.getElementById("tickerSuggestions");
const tickerSearchStatus = document.getElementById("tickerSearchStatus");
let tickerAuto = "";
let modoCadastroReserva = false;

function textoBuscaAtivo(valor) {
  return String(valor || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().trim();
}

function codigosBuscaAtivo(a) {
  const codigos = [a.t,a.tickerMercado].map(textoBuscaAtivo).filter(Boolean);
  if (a.c==="ETF Internacional") {
    for (const codigo of [...codigos]) {
      if (/^(CSPX|CNDX|SEMI)(\.L)?$/.test(codigo)) {
        const raiz=codigo.replace(/\.L$/,"");
        codigos.push(raiz,raiz+".L");
      }
    }
  }
  return [...new Set(codigos)];
}

function buscarSugestoesAtivo(consulta, carteira = ativos) {
  const q = textoBuscaAtivo(consulta);
  if (!q) return [];
  const salvos = carteira.map(a=>{
    const ref = catalogoAtivos.find(c=>c.m===a.m && codigosBuscaAtivo(a).includes(c.t));
    return {...a,nome:ref?.nome || ""};
  });
  const lista = [...salvos,...catalogoAtivos.filter(c=>!salvos.some(a=>a.m===c.m && codigosBuscaAtivo(a).includes(c.t)))];
  const rank = a => {
    const codigos = codigosBuscaAtivo(a);
    if(codigos.includes(q))return 0;
    if(codigos.some(t=>t.startsWith(q)))return 1;
    if(textoBuscaAtivo(a.nome).startsWith(q))return 2;
    if(textoBuscaAtivo(a.nome).includes(q)||codigos.some(t=>t.includes(q)))return 3;
    return 9;
  };
  return lista.filter(a=>rank(a)<9).sort((a,b)=>rank(a)-rank(b)||Number(!!b.id)-Number(!!a.id)||a.t.localeCompare(b.t)).slice(0,12);
}

function limparSugestoesAtivo() {
  tickerSuggestions.replaceChildren();
  tickerSuggestions.hidden = true;
  tickerSearchStatus.textContent = "";
}

function selecionarSugestaoAtivo(a) {
  if (a.id) {
    limparSugestoesAtivo();
    modal.close();
    abrirModalMovimentacao(a.id, true);
    return;
  }
  ticker.value = a.t;
  categoria.value = a.c;
  moeda.value = a.m;
  tickerAuto = a.t;
  limparSugestoesAtivo();
  tickerSearchStatus.textContent = a.c+" · "+a.m+" — preencha o valor e a quantidade da compra.";
  quantidade.focus();
}

function mostrarSugestoesAtivo() {
  limparSugestoesAtivo();
  if (ativoEmEdicaoId || modoCadastroReserva || !ticker.value.trim()) return;
  const candidatos = buscarSugestoesAtivo(ticker.value);
  for (const a of candidatos) {
    const botao = document.createElement("button");
    botao.type = "button";
    const titulo = document.createElement("strong");
    titulo.textContent = a.t + (a.nome ? " · "+a.nome : "");
    const detalhe = document.createElement("small");
    detalhe.textContent = a.c+" · "+(a.m==="BRL"?"Brasil / BRL":"Exterior / USD")+(a.id?" · Na carteira — adicionar compra":"");
    botao.append(titulo,detalhe);
    botao.addEventListener("click",()=>selecionarSugestaoAtivo(a));
    tickerSuggestions.append(botao);
  }
  tickerSuggestions.hidden = !candidatos.length;
  if (!candidatos.length) tickerSearchStatus.textContent = "Não encontrado no catálogo local. Informe o ticker completo, tipo e moeda manualmente.";
}

ticker.addEventListener("input",()=>{
  if (!ativoEmEdicaoId && !modoCadastroReserva) {
    if (tickerAuto && textoBuscaAtivo(ticker.value)!==tickerAuto) {
      categoria.value = "";
      moeda.value = "BRL";
      tickerAuto = "";
    }
    const exatos = buscarSugestoesAtivo(ticker.value).filter(a=>codigosBuscaAtivo(a).includes(textoBuscaAtivo(ticker.value)));
    if (exatos.length===1 && ticker.value.trim()) {
      categoria.value = exatos[0].c;
      moeda.value = exatos[0].m;
      tickerAuto = textoBuscaAtivo(ticker.value);
    }
  }
  mostrarSugestoesAtivo();
});
ticker.addEventListener("focus", mostrarSugestoesAtivo);
ticker.addEventListener("keydown", e=>{
  if (e.key==="ArrowDown" && !tickerSuggestions.hidden) {
    e.preventDefault();tickerSuggestions.querySelector("button")?.focus();
  }
});
tickerSuggestions.addEventListener("keydown",e=>{
  const botoes=[...tickerSuggestions.querySelectorAll("button")];
  const i=botoes.indexOf(document.activeElement);
  if (e.key==="ArrowDown"||e.key==="ArrowUp") {
    e.preventDefault();
    if (e.key==="ArrowUp"&&i===0)ticker.focus();
    else botoes[Math.max(0,Math.min(botoes.length-1,i+(e.key==="ArrowDown"?1:-1)))]?.focus();
  }
});

function limparFormulario() {
  formAtivo.reset();
  categoria.value = "";
  moeda.value = "BRL";
  ativoEmEdicaoId = null;
  tickerAuto = "";
  modoCadastroReserva = false;
  limparSugestoesAtivo();
  dataCompra.value = diaBrasil();
  dataCompra.required = true;
  tituloModal.textContent = "Adicionar compra";
  subtituloModal.textContent = "Informe a compra. Se o ticker já existir, a posição será consolidada.";
  if (labelPrecoMedio) labelPrecoMedio.textContent = "Preço da compra";
  if (hintPrecoMedio) hintPrecoMedio.textContent = "O preço médio da posição será recalculado automaticamente.";
}

function abrirModalNovoAtivo() {
  limparFormulario();
  modal.showModal();
  ticker.focus();
}

function abrirModalEdicao(id) {
  const ativo = ativos.find((item) => item.id === id);

  if (!ativo) return;

  limparSugestoesAtivo();
  dataCompra.required = false;
  ativoEmEdicaoId = id;
  categoria.value = ativo.c;
  moeda.value = ativo.m;
  ticker.value = ativo.t;
  quantidade.value = ativo.q;
  precoMedio.value = ativo.p;
  document.getElementById("idFiscal").value=ativo.idFiscal||"";
  cotacao.value = ativo.cot;
  dividendYield.value = ativo.dy || "";
  dataCompra.value = ativo.data;
  corretora.value = ativo.corretora;
  favorito.checked = ativo.favorito;
  tituloModal.textContent = "Editar posição";
  subtituloModal.textContent = `Atualize os dados consolidados de ${ativo.t}.`;
  if (labelPrecoMedio) labelPrecoMedio.textContent = "Preço médio atual";
  if (hintPrecoMedio) hintPrecoMedio.textContent = "Na edição da posição, este campo altera diretamente o preço médio consolidado.";
  modal.showModal();
  ticker.focus();
}

function solicitarExclusao(id) {
  const ativo = ativos.find((item) => item.id === id);

  if (!ativo) return;

  ativoParaExcluirId = id;
  textoConfirmacao.textContent = `O ativo ${ativo.t} será removido da carteira. Esta ação não poderá ser desfeita.`;
  modalExcluir.showModal();
}

function fecharModalCadastro() {
  modal.close();
}

function fecharModalExclusao() {
  ativoParaExcluirId = null;
  modalExcluir.close();
}

function alternarOrdenacao(campo) {
  if (ordenacao.campo === campo) {
    ordenacao.direcao = ordenacao.direcao === "asc" ? "desc" : "asc";
  } else {
    ordenacao = { campo, direcao: "asc" };
  }

  atualizar();
}

function alternarFavorito(id) {
  const ativo = ativos.find((item) => item.id === id);

  if (!ativo) return;

  ativo.favorito = !ativo.favorito;
  atualizar();
}

function mostrarToast(mensagem, tipo = "success") {
  clearTimeout(toastTimeout);
  toast.textContent = mensagem;
  toast.className = tipo === "error" ? "toast error" : "toast";
  toast.hidden = false;

  toastTimeout = setTimeout(() => {
    toast.hidden = true;
  }, 3500);
}

function exportarBackup() {
  const backup = {
    app: "Planner Financeiro",
    versao: BACKUP_VERSION,
    exportadoEm: new Date().toISOString(),
    referencia,serieMercado,
    ativos
  };

  baixarCarteira(JSON.stringify(backup,null,2),"planner-backup");
}
const preImportacao=document.getElementById("preImportacao");
preImportacao.hidden=!armazenamentoCervi.getItem("planner-pre-importacao");
preImportacao.onclick=()=>baixarCarteira(armazenamentoCervi.getItem("planner-pre-importacao"),"planner-pre-importacao");
const btnAnterior=document.getElementById("backupAnterior");
btnAnterior.hidden=!armazenamentoCervi.getItem(CHAVE_ANTERIOR);
btnAnterior.onclick=()=>baixarCarteira(armazenamentoCervi.getItem(CHAVE_ANTERIOR),"planner-anterior");
function baixarCarteira(conteudo,prefixo){
  if(!conteudo)return;
  const blob = new Blob([conteudo], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const data = new Date().toISOString().slice(0, 10);

  link.href = url;
  link.download = `${prefixo}-${data}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  mostrarToast("Backup exportado com sucesso.");
}

function compararBackups(arquivos) {
  if(arquivos.length!==2 || arquivos.some(d=>d.app!=="Planner Financeiro" || !Number.isFinite(Date.parse(d.exportadoEm))))
    throw Error("Escolha dois backups Planner com datas de exportação.");
  const [antes,depois]=arquivos.sort((a,b)=>Date.parse(a.exportadoEm)-Date.parse(b.exportadoEm));
  if(Date.parse(antes.exportadoEm)===Date.parse(depois.exportadoEm))throw Error("As exportações têm a mesma data.");
  const antigos=prepararCarteira(antes.ativos), atuais=prepararCarteira(depois.ativos);
  const chave=a=>a.m+"|"+(a.tickerMercado||a.t);
  const assinatura=a=>JSON.stringify(a.movimentacoes.map(m=>[m.tipo,m.data,m.q,m.preco]));
  const encerradas=[],equivalentes=[],diferencas=[];
  for(const a of antigos){
    let novo=atuais.find(n=>chave(n)===chave(a));
    if(!novo && a.movimentacoes.length>=2 && a.movimentacoes.every(m=>m.data)){
      const candidatos=atuais.filter(n=>a.m===n.m&&a.c===n.c&&a.q===n.q&&a.p===n.p&&assinatura(a)===assinatura(n));
      if(candidatos.length===1){
        novo=candidatos[0];
        equivalentes.push(a.t+" → "+novo.t);
      }
    }
    if(novo){
      if(a.q!==novo.q)diferencas.push(a.t+" "+a.q+" → "+novo.q);
      if(a.cot>0&&a.cot===a.p&&novo.cot===a.cot&&novo.p!==a.p)novo.cot=0;
      novo.dividendosImportados=unirProventos(a.dividendosImportados,novo.dividendosImportados);
      continue;
    }
    if(a.q>0){
      encerradas.push(a.t);
      a.saldoAntesEncerramento=a.q;
      a.q=0;
      a.revisao="Venda integral confirmada • data e valor pendentes";
    }
    atuais.push(a);
  }
  for(const a of atuais){
    if(a.cot>0)a.cotPendente=true;
    a.dividendosImportados=unirProventos([],a.dividendosImportados);
  }
  const aviso=[
    "Serão usadas as posições da exportação mais recente.",
    diferencas.length?"Quantidades alteradas: "+diferencas.join(", "):"",
    equivalentes.length?"Operações idênticas agrupadas: "+equivalentes.join(", "):"",
    encerradas.length?"Ao importar, você confirma venda integral dos ativos ausentes no último arquivo: "+encerradas.join(", ")+". O histórico será mantido. Se algum ainda estiver em carteira, cancele.":""
  ].filter(Boolean).join(" ");
  return {...depois,ativos:atuais,aviso};
}

async function prepararImportacao(evento) {
  const arquivos = Array.from(evento.target.files||[]);
  evento.target.value = "";

  if (!arquivos.length) return;

  try {
    if(arquivos.length>2)throw Error("Escolha no máximo dois arquivos.");
    const entradas=await Promise.all(arquivos.map(async f=>JSON.parse(await f.text())));
    const dados=entradas.length===1?entradas[0]:compararBackups(entradas);
    const lista = Array.isArray(dados) ? dados : dados.ativos;

    if (!Array.isArray(lista)) {
      throw new Error("O arquivo não contém uma lista válida de ativos.");
    }

    dadosImportacaoPendentes = prepararCarteira(lista);
    serieImportacao=serieValida(dados.serieMercado);
    refPendente=dados.referencia||"";
    if(refPendente)lerHistoricoReferencias(refPendente);
    const abertas = dadosImportacaoPendentes.filter(a=>a.q>0);
    const resumo = Patrimonio.consolidar(abertas,null);
    document.getElementById("textoImportacao").textContent =
      (entradas.length===2?dados.aviso+" ":"")+
      `${lista.length} registros → ${abertas.length} posições abertas e ${dadosImportacaoPendentes.length-abertas.length} fora do total (encerradas ou em revisão). Sem cotação: ${resumo.sem.join(", ")||"nenhuma"}. Sem PM: ${resumo.semPM.join(", ")||"nenhuma"}. Os dados atuais serão substituídos.`;
    modalImportacao.showModal();
  } catch (erro) {
    console.error("Falha ao importar backup:", erro);
    dadosImportacaoPendentes=null;
    mostrarToast("Backup recusado. " + erro.message, "error");
  }
}

function confirmarImportacao() {
  if (!dadosImportacaoPendentes) return;

  const antes = ativos;
  try {
    if (antes.length) {
      const copia = JSON.stringify({ativos:antes,versao:BACKUP_VERSION,referencia,serieMercado});
      armazenamentoCervi.setItem("planner-pre-importacao",copia);
      if(armazenamentoCervi.getItem("planner-pre-importacao")!==copia) throw Error();
    }
    ativos = dadosImportacaoPendentes;
    if(armazenamentoCervi.getItem(STORAGE_KEY)!==ultimaGravacao)throw Error();
    if((armazenamentoCervi.getItem("planner-ref")||"")!==referencia)throw Error();
    armazenamentoCervi.setItem("planner-ref",refPendente);
    armazenamentoCervi.setItem("planner-serie-v1",JSON.stringify(serieImportacao));
    salvarLocalmente();
  } catch {
    ativos = antes;
    if(armazenamentoCervi.getItem(STORAGE_KEY)===ultimaGravacao&&armazenamentoCervi.getItem("planner-ref")===refPendente)armazenamentoCervi.setItem("planner-ref",referencia);
    if(armazenamentoCervi.getItem(STORAGE_KEY)===ultimaGravacao)armazenamentoCervi.setItem("planner-serie-v1",JSON.stringify(serieMercado));
    window.alert("Importação cancelada. Confira o espaço disponível e recarregue a página.");
    return;
  }
  armazenamentoCervi.removeItem(QUOTES_STATUS_KEY);
  location.reload();
}

function cancelarImportacao() {
  dadosImportacaoPendentes = null;
  modalImportacao.close();
}

function aplicarTema(tema) {
  const temaEscuro = tema === "dark";
  document.documentElement.dataset.theme = temaEscuro ? "dark" : "light";
  btnTema.setAttribute("aria-pressed", String(temaEscuro));
  iconeTema.textContent = temaEscuro ? "☀" : "☾";
  textoTema.textContent = temaEscuro ? "Modo claro" : "Modo escuro";
  armazenamentoCervi.setItem(THEME_KEY, temaEscuro ? "dark" : "light");
}

function inicializarTema() {
  const temaSalvo = armazenamentoCervi.getItem(THEME_KEY);
  const prefereEscuro = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  aplicarTema(temaSalvo || (prefereEscuro ? "dark" : "light"));
}


function carregarConfiguracoesRenda() {
  try {
    const dados = JSON.parse(armazenamentoCervi.getItem(PASSIVE_SETTINGS_KEY) || "{}");
    return {
      metaMensal: numeroSeguro(dados.metaMensal, 10000),
      aporteMensal: Math.max(0, numeroSeguro(dados.aporteMensal, 1000)),
      retornoAnual: Math.max(-50, Math.min(100, numeroSeguro(dados.retornoAnual ?? 12, 12))),
      modoRenda: MODOS_RENDA.includes(dados.modoRenda) ? dados.modoRenda : "personalizado",
      dyFuturo: dados.dyFuturo == null || dados.dyFuturo === "" || (!dados.premissaV43 && Number(dados.dyFuturo) === 6) ? DY_FUTURO_PADRAO : Math.max(0, Math.min(30, numeroSeguro(dados.dyFuturo)))
    };
  } catch (erro) {
    console.error("Não foi possível carregar as configurações de renda:", erro);
    return { metaMensal: 10000, aporteMensal: 1000, retornoAnual: 12, modoRenda: "personalizado", dyFuturo: DY_FUTURO_PADRAO };
  }
}

function salvarConfiguracoesRenda() {
  passiveSettings = {
    premissaV43: true,
    metaMensal: Math.max(0, numeroSeguro(metaRendaMensal.value)),
    aporteMensal: Math.max(0, numeroSeguro(aporteMensal.value)),
    retornoAnual: lerTaxaSimulacao("retornoAnualSim", passiveSettings.retornoAnual ?? 12, -50, 100),
    modoRenda: document.getElementById("modoRendaSim")?.value || "personalizado",
    dyFuturo: lerTaxaSimulacao("dyFuturoSim", DY_FUTURO_PADRAO, 0, 30)
  };
  armazenamentoCervi.setItem(PASSIVE_SETTINGS_KEY, JSON.stringify(passiveSettings));
  atualizarRendaPassiva();
}

function obterDadosRendaPassiva() {
  const dados = {
    BRL: { mercado: 0, investido: 0, anual: 0, mensal: 0 },
    USD: { mercado: 0, investido: 0, anual: 0, mensal: 0 }
  };

  ativos.forEach((ativo) => {
    const grupo = dados[ativo.m] || dados.BRL;
    const mercado = ativo.q * ativo.cot;
    const investido = ativo.q * ativo.p;
    const anual = ativo.q * (indicadores12(ativo).unitario ?? 0);

    grupo.mercado += mercado;
    grupo.investido += investido;
    grupo.anual += anual;
    grupo.mensal += anual / 12;
  });

  Object.values(dados).forEach((grupo) => {
    grupo.dyMedio = grupo.mercado > 0 ? (grupo.anual / grupo.mercado) * 100 : 0;
    grupo.yoc = grupo.investido > 0 ? (grupo.anual / grupo.investido) * 100 : 0;
    grupo.taxaMensal = grupo.mercado > 0 ? grupo.mensal / grupo.mercado : 0;
  });

  return dados;
}

function formatarLinhasMoeda(valorBRL, valorUSD) {
  const linhas = [];
  if (ativos.some((ativo) => ativo.m === "BRL")) linhas.push(formatarMoeda(valorBRL, "BRL"));
  if (ativos.some((ativo) => ativo.m === "USD")) linhas.push(formatarMoeda(valorUSD, "USD"));
  return linhas.length ? linhas.join(" · ") : formatarMoeda(0, "BRL");
}

// Consolidar somente com câmbio válido; sem câmbio, o valor em reais é parcial.
function consolidarRendaPassiva(dados, fx) {
  const fator = Number.isFinite(fx) && fx > 0 ? fx : 0;
  const mercado = dados.BRL.mercado + dados.USD.mercado * fator;
  const investido = dados.BRL.investido + dados.USD.investido * fator;
  const anual = dados.BRL.anual + dados.USD.anual * fator;
  const mensal = anual / 12;
  return { mercado, investido, anual, mensal,
    taxaMensal: mercado > 0 ? mensal / mercado : 0 };
}

// Indicadores ponderados pelo valor de mercado ou custo, não média simples de yields.
function indicadoresRendaBrasil(lista) {
  const recorte=lista.filter(a=>a.q>0&&a.m==="BRL"&&["Ação","FII"].includes(a.c));
  const dy={denominador:0,renda:0,comValor:0,comBase:0};
  const yoc={denominador:0,renda:0,comValor:0,comBase:0};
  let semBase=0;
  for(const a of recorte) {
    const {unitario}=indicadores12(a);
    const temBase=Number.isFinite(unitario)&&unitario>=0;
    if(!temBase) semBase++;
    for(const [metrica,valor] of [[dy,a.cot],[yoc,a.p]]) {
      if(!Number.isFinite(valor)||valor<=0) continue;
      metrica.denominador+=a.q*valor;
      metrica.comValor++;
      if(temBase) {
        metrica.renda+=a.q*unitario;
        metrica.comBase++;
      }
    }
  }
  const total=recorte.length;
  for(const metrica of [dy,yoc]) {
    metrica.valor=metrica.denominador>0&&metrica.comBase>0?100*metrica.renda/metrica.denominador:null;
    metrica.parcial=metrica.comBase<total||metrica.comValor<total;
  }
  return {dy,yoc,total,semBase};
}

function renderizarIndicadoresRendaBrasil(lista) {
  const r=indicadoresRendaBrasil(lista);
  for(const [metrica,id,baseId,rotulo] of [
    [r.dy,"dyBrasil","baseDyBrasil","com cotação"],
    [r.yoc,"yocBrasil","baseYocBrasil","com custo"]
  ]) {
    const valor=document.getElementById(id),base=document.getElementById(baseId);
    if(!valor||!base) continue;
    valor.textContent=metrica.valor===null?"—":formatarPercentual(metrica.valor);
    base.textContent=!r.total?"Nenhuma ação ou FII em carteira":
      (metrica.parcial?"Parcial · ":"")+metrica.comBase+"/"+r.total+" com proventos e "+rotulo.slice(4)+
      (metrica.comValor<r.total?" · "+metrica.comValor+"/"+r.total+" "+rotulo:"");
  }
  const nota=document.getElementById("notaRendaBrasil");
  if(nota) {
    const avisos=[];
    if(r.semBase) avisos.push(r.semBase+" sem base de proventos: valor ou custo incluído quando disponível, sem estimar renda.");
    if(r.dy.comValor<r.total||r.yoc.comValor<r.total) avisos.push("Posições sem cotação ou preço médio ficam fora do indicador correspondente.");
    nota.textContent=avisos.join(" ");
    nota.hidden=!avisos.length;
  }
}

function atualizarRendaPassiva() {
  if (!rendaMensalProjetada) return;

  const dados = obterDadosRendaPassiva();
  const mensalBRL = dados.BRL.mensal;
  const mensalUSD = dados.USD.mensal;
  const anualBRL = dados.BRL.anual;
  const anualUSD = dados.USD.anual;

  const elegiveis=ativos.filter(a=>a.q>0);
  const fx=cambioWM?.valor;
  const temUSD=elegiveis.some(a=>a.m==="USD");
  const temCambio=Number.isFinite(fx)&&fx>0;
  const consolidado=consolidarRendaPassiva(dados,fx);
  const parcialCambio=temUSD&&!temCambio;
  rendaMensalProjetada.textContent = formatarMoeda(consolidado.mensal, "BRL");
  rendaAnualProjetada.textContent = formatarMoeda(consolidado.anual, "BRL");
  const detalheAnual=document.getElementById("rendaAnualDetalhe");
  if(detalheAnual) detalheAnual.textContent = formatarLinhasMoeda(anualBRL, anualUSD) + (parcialCambio?" · BRL parcial":"");
  const antigo=ativos.some(a=>a.q>0&&a.m==="USD") && fx && Math.abs(Date.now()-Date.parse(cambioWM.data))>8*86400000;
  let custo = 0, renda = 0, cobertos = 0;
  for (const a of elegiveis) {
    const {unitario} = indicadores12(a);
    const cambio = a.m === "BRL" ? 1 : fx;
    if (!(a.p > 0 && cambio > 0) || unitario === null) continue;
    custo += a.q * a.p * cambio;
    renda += a.q * unitario * cambio;
    cobertos++;
  }
  yocMedioCarteira.textContent = custo ? formatarPercentual(100 * renda / custo) : "—";
  document.getElementById("baseYoc").textContent = (cobertos < elegiveis.length ? "Parcial · " : "") +
    cobertos + "/" + elegiveis.length + " com custo, proventos e câmbio";
  renderizarIndicadoresRendaBrasil(ativos);

  metaRendaMensal.value = passiveSettings.metaMensal || "";
  aporteMensal.value = passiveSettings.aporteMensal ?? "";
  const campoRetorno = document.getElementById("retornoAnualSim");
  const campoDY = document.getElementById("dyFuturoSim");
  if (campoRetorno) campoRetorno.value = passiveSettings.retornoAnual ?? 12;
  if (campoDY) campoDY.value = passiveSettings.dyFuturo ?? DY_FUTURO_PADRAO;
  const campoModo = document.getElementById("modoRendaSim");
  if (campoModo) campoModo.value = passiveSettings.modoRenda || "personalizado";
  metaMensalResumo.textContent = formatarMoeda(passiveSettings.metaMensal, "BRL");

  const meta = passiveSettings.metaMensal;
  const progresso = meta > 0 ? Math.min((consolidado.mensal / meta) * 100, 100) : 0;
  const falta = Math.max(meta - consolidado.mensal, 0);

  rendaAtualMeta.textContent = formatarMoeda(consolidado.mensal, "BRL");
  faltaMeta.textContent = formatarMoeda(falta, "BRL");
  barraMeta.style.width = `${progresso}%`;
  percentualMeta.textContent = `${formatarPercentual(progresso)} da meta atingida`;
  metaMensalProgresso.textContent =
    meta > 0 ? `${formatarPercentual(progresso)} da meta mensal` : "Defina sua meta abaixo";

  rendaHeroValor.textContent = `${formatarMoeda(consolidado.mensal, "BRL")} por mês`;
  rendaHeroMeta.textContent = formatarPercentual(progresso);
  rendaHeroBarra.style.width = `${progresso}%`;
  rendaHeroTexto.textContent = ativos.some((ativo) => indicadores12(ativo).unitario > 0)
    ? `Projeção anual de ${formatarMoeda(consolidado.anual, "BRL")}, com base nos proventos ou DY manual.`
    : "Atualize os proventos ou informe o DY manual.";


  const ausentes=elegiveis.filter(a=>indicadores12(a).unitario===null);
  if(ausentes.length) rendaHeroTexto.textContent+=" Projeção parcial. Sem base para "+ausentes.length+" ativo(s).";
  rendaMensalDetalhe.textContent = formatarLinhasMoeda(mensalBRL,mensalUSD) + (parcialCambio?" · BRL parcial":"");
  if(parcialCambio) rendaHeroTexto.textContent+=" Total parcial: aguardando câmbio para incluir o exterior.";
  else if(temUSD) rendaHeroTexto.textContent+=" Câmbio: US$ 1 = R$ "+fx.toFixed(4).replace(".",",")+" ("+formatarData(cambioWM.data)+").";
  if(temUSD&&temCambio&&(antigo||falhaFX)) rendaHeroTexto.textContent+=" Câmbio salvo; confira a atualização.";

  atualizarCenarioRenda(consolidado);
  renderizarTabelaRendaAtivos();
  renderizarDividendosReais();
}

function adicionarMes(data, quantidadeMeses) {
  const novaData = new Date(data.getFullYear(), data.getMonth() + quantidadeMeses, 1);
  return novaData.toLocaleDateString("pt-BR", { month: "short", year: "2-digit" })
    .replace(".", "")
    .replace(" de ", "/");
}

// Retorno total inclui os dividendos; não somar o DY novamente ao crescimento.
function lerTaxaSimulacao(id, padrao, minimo, maximo) {
  const campo = document.getElementById(id);
  if (!campo) return padrao;
  if (campo.value.trim() === "") return padrao;
  const n = Number(campo.value);
  return Number.isFinite(n) ? Math.max(minimo, Math.min(maximo, n)) : padrao;
}
function premissasRenda(grupo, config = passiveSettings) {
  const retornoAnual = Math.max(-50, Math.min(100, numeroSeguro(config.retornoAnual ?? 12, 12)));
  const dyAtual = Math.max(0, grupo.taxaMensal * 1200);
  const personalizado = Math.max(0, Math.min(30, numeroSeguro(config.dyFuturo ?? DY_FUTURO_PADRAO, DY_FUTURO_PADRAO)));
  const modo = MODOS_RENDA.includes(config.modoRenda) ? config.modoRenda : "personalizado";
  const dyAnual = modo === "retirada" ? 4 : personalizado;
  const taxaTotal = Math.pow(1 + retornoAnual / 100, 1 / 12) - 1;
  const taxaRenda = dyAnual / 1200;
  return { retornoAnual, dyAtual, dyAnual, taxaTotal, taxaRenda, modo, personalizado };
}
function projetarSerieRenda(grupo, meses, aporte = 0, reinvestir = true, config = passiveSettings) {
  const {taxaTotal, taxaRenda, dyAtual} = premissasRenda(grupo, config);
  let patrimonio = Math.max(0, numeroSeguro(grupo.mercado));
  // Sem reinvestir: retirar apenas os dividendos estimados da carteira atual durante a acumulação.
  const taxa = reinvestir ? taxaTotal : taxaTotal - dyAtual / 1200;
  const serie = [{mes:0, patrimonio, renda: patrimonio * taxaRenda}];
  for (let mes = 1; mes <= meses; mes++) {
    // Aporte ao final do mês; renda projetada sobre o saldo após o aporte.
    patrimonio = Math.max(0, patrimonio * (1 + taxa) + Math.max(0, numeroSeguro(aporte)));
    serie.push({mes, patrimonio, renda: patrimonio * taxaRenda});
  }
  return serie;
}
function periodoRendaSelecionado() {
  return Math.max(1, Math.min(120, Math.round(numeroSeguro(periodoProjecao.value || 12, 12))));
}
function rotuloPeriodoRenda(meses) {
  if (meses === 0) return "Hoje";
  const anos = Math.floor(meses / 12), resto = meses % 12;
  return [anos ? anos + (anos === 1 ? " ano" : " anos") : "", resto ? resto + (resto === 1 ? " mês" : " meses") : ""].filter(Boolean).join(" e ");
}
function atualizarCenarioRenda(grupo, config = passiveSettings) {
  const meses = periodoRendaSelecionado();
  const serie = projetarSerieRenda(grupo, 120, config.aporteMensal, true, config);
  const sem = projetarSerieRenda(grupo, 120, config.aporteMensal, false, config);
  const p = premissasRenda(grupo, config);
  renderizarGraficoProjecao(serie, meses);
  renderizarSimulacaoReinvestimento(grupo, serie, sem);
  const set = (id, txt) => { const el = document.getElementById(id); if(el) el.textContent=txt; };
  set("patrimonioBaseSim", formatarMoeda(grupo.mercado, "BRL"));
  set("dyAtualSim", formatarPercentual(p.personalizado));
  set("dyFuturoResumo", formatarPercentual(p.dyAnual));
  const retirada = p.modo === "retirada";
  set("tituloProjecaoRenda", retirada ? "Projeção de retirada patrimonial" : "Projeção de dividendos");
  set("rotuloDyFuturo", retirada ? "Taxa inicial de retirada" : "DY futuro usado");
  const campoDY = document.getElementById("dyFuturoSim");
  if (campoDY) {
    const editavel = true;
    campoDY.disabled = !editavel;
    campoDY.parentElement.style.display = editavel ? "" : "none";
  }
  const saldo = serie[meses].patrimonio;
  set("compararDyRotulo", "Renda pelo DY de " + formatarPercentual(p.personalizado));
  set("compararAtual", formatarMoeda(saldo * p.personalizado / 1200, "BRL"));
  set("compararRetirada", formatarMoeda(saldo * 0.04 / 12, "BRL"));
  set("rendaHorizonteRotulo", (retirada ? "Retirada inicial após " : "Renda após ") + rotuloPeriodoRenda(meses));
  set("rendaHorizonteSim", formatarMoeda(serie[meses].renda, "BRL"));
  set("patrimonioHorizonteSim", formatarMoeda(serie[meses].patrimonio, "BRL"));
  const meta = Math.max(0, numeroSeguro(config.metaMensal));
  const atingiu = meta > 0 ? serie.slice(1).find(x=>x.renda>=meta) : null;
  set("prazoMetaSim", !meta ? "Defina uma meta mensal." :
    serie[0].renda >= meta ? "Meta já alcançada na hipótese de renda sobre o patrimônio de hoje." :
    atingiu ? "Meta no cenário: " + rotuloPeriodoRenda(atingiu.mes) + " (" + atingiu.mes + " meses)." :
    "Meta não alcançada no cenário em 10 anos.");
  const descricao = retirada
    ? "Retirada inicial de 4% ao ano sobre o patrimônio projetado (inclui dividendos e eventuais vendas; não é uma simulação de sustentabilidade ou de reajustes futuros)."
    : "DY de " + formatarPercentual(p.dyAnual) + " ao ano sobre todo o patrimônio projetado, supondo realocação para ativos de renda ao fim da acumulação." ;
  set("notaCenarioRenda", "Retorno total nominal de " + formatarPercentual(p.retornoAnual) +
    " ao ano, com 100% dos proventos reinvestidos na acumulação. " + descricao +
    " Na comparação sem reinvestir, desconta-se o DY efetivo estimado da carteira de hoje do retorno mensal, durante a acumulação. Aportes no fim do mês, câmbio constante; sem inflação, impostos ou custos de migração. Estimativa, não garantia; bases de cotações ou proventos podem ser parciais.");
}
function renderizarGraficoProjecao(serie, meses) {
  // Até um ano, exibir mês a mês. Em horizontes maiores, mostrar os pontos anuais.
  const pontos = serie.slice(1, meses + 1).filter(x => meses <= 12 || x.mes % 12 === 0 || x.mes === meses);
  const maiorValor = Math.max(...pontos.map(x=>x.renda), 1);
  const hoje = new Date();
  graficoProjecao.innerHTML = pontos.map(({renda:valor,mes}) => {
    const altura = Math.max((valor / maiorValor) * 100, valor > 0 ? 3 : 0);
    const rotulo = meses <= 12 ? adicionarMes(hoje, mes) : rotuloPeriodoRenda(mes);
    return `
      <div class="projection-column" style="min-width:84px">
        <span class="projection-value">${formatarMoeda(valor, "BRL")}</span>
        <div class="projection-bar-wrap"><span class="projection-bar" style="height:${altura}%"></span></div>
        <span class="projection-month">${rotulo}</span>
      </div>`;
  }).join("");
}
function renderizarSimulacaoReinvestimento(grupo, com, sem) {
  const periodos = [0, ...Array.from({length:10},(_,i)=>(i+1)*12)];
  tabelaReinvestimento.innerHTML = periodos.map(meses => {
    const semReinvestir = meses === 0 ? grupo.mensal : sem[meses].renda;
    const comReinvestimento = meses === 0 ? grupo.mensal : com[meses].renda;
    const diferenca = Math.max(comReinvestimento - semReinvestir, 0);
    return `<tr><td><strong>${rotuloPeriodoRenda(meses)}</strong></td>
        <td>${formatarMoeda(semReinvestir, "BRL")}</td>
        <td>${formatarMoeda(comReinvestimento, "BRL")}</td>
        <td class="${diferenca > 0 ? "positive" : "neutral"}">${formatarMoeda(diferenca, "BRL")}</td>
      </tr>`;
  }).join("");
}

function renderizarTabelaRendaAtivos() {
  const ativosComRenda = ativos
    .filter((ativo) => ativo.q > 0)
    .sort((a, b) => {
      const rendaA = a.q * (indicadores12(a).unitario ?? 0);
      const rendaB = b.q * (indicadores12(b).unitario ?? 0);
      return rendaB - rendaA;
    });

  rendaVazia.hidden = ativosComRenda.length > 0;

  tabelaRendaAtivos.innerHTML = ativosComRenda.map((ativo) => {
    const {unitario, dy, yoc} = indicadores12(ativo);
    const valor = divisor => unitario === null ? "—" : formatarMoeda(ativo.q * unitario / divisor, ativo.m);
    return `
      <tr>
        <td>
          <div class="asset-income-name">
            <strong>${escaparHtml(ativo.t)}</strong>
            <small>${escaparHtml(ativo.c)}</small>
          </div>
        </td>
        <td>${ativo.p > 0 ? formatarMoeda(ativo.p, ativo.m) : "Pendente"}</td>
        <td>${dy === null ? "—" : formatarPercentual(dy)}</td>
        <td>${yoc === null ? "—" : formatarPercentual(yoc)}</td>
        <td>${valor(12)}</td>
        <td>${valor(1)}</td>
        <td>${unitario === null ? "Sem dados de proventos" : unitario === 0 ? "Sem distribuição no período" : "Com base de cálculo"}${ativo.cot > 0 ? "" : " · sem cotação"}</td>
      </tr>
    `;
  }).join("");
}


function quantidadeNaData(ativo, dataReferencia) {
  const data = String(dataReferencia || "").slice(0, 10);
  if (!data) return numeroSeguro(ativo.q);

  const movimentos = [...(ativo.movimentacoes || [])]
    .filter((mov) => mov.data && mov.data <= data && (mov.tipo === "compra" || mov.tipo === "venda"))
    .sort((a, b) => String(a.data).localeCompare(String(b.data)));

  const ajuste=(ativo.ajustes||[]).filter(e=>e.data<=data).reduce((s,e)=>s+e.delta,0);
  if (!movimentos.length && (ativo.movimentacoes||[]).some(m=>m.data&&m.tipo==="compra"))return 0;
  if (!movimentos.length) {
    return ativo.data && ativo.data <= data ? numeroSeguro(ativo.q) : 0;
  }

  return Math.max(0, ajuste + movimentos.reduce((qtd, mov) => {
    return mov.tipo === "venda"
      ? qtd - numeroSeguro(mov.q)
      : qtd + numeroSeguro(mov.q);
  }, 0));
}

function diaBrasil() {
  return new Intl.DateTimeFormat("sv-SE", {timeZone:"America/Sao_Paulo"}).format(new Date());
}

function chaveProvento(e) {
  return JSON.stringify([e.label.toUpperCase(), e.lastDatePrior, e.paymentDate, Number(e.rate), e.parcela || ""]);
}

function unirProventos(anteriores, novos) {
  const mapa = new Map();
  for (const e of [...anteriores, ...novos]) mapa.set(chaveProvento(e), e);
  // Uma previsão sem pagamento pode receber a data na consulta seguinte.
  const base = e => JSON.stringify([e.label.toUpperCase(), e.lastDatePrior, Number(e.rate), e.parcela || ""]);
  const datados = new Set([...mapa.values()].filter(e => e.paymentDate).map(base));
  return [...mapa.values()].filter(e => e.paymentDate || !datados.has(base(e)));
}

function linhasDividendos(lista, hoje) {
  const linhas = [];
  for (const a of lista) {
    const ignorarEventos=a.pendenciaSaldo || (a.saldoAntesEncerramento && !a.q);
    const creditos = (a.movimentacoes || []).filter(m => m.tipo === "rendimento" && m.data && m.data <= hoje);
    const livres = new Set(creditos);
    const eventos = ignorarEventos ? [] : unirProventos([], a.dividendosImportados || []);
    const saldoHistorico=(a.movimentacoes||[]).filter(m=>m.data&&m.data<=hoje).reduce((s,m)=>s+(m.tipo==="compra"?m.q:m.tipo==="venda"?-m.q:0),0)+(a.ajustes||[]).filter(e=>e.data<=hoje).reduce((s,e)=>s+e.delta,0);
    const divergente=Math.abs(saldoHistorico-a.q)>1e-6;
    for (const e of eventos) {
      const chave = chaveProvento(e);
      const mov = creditos.find(m => m.proventoId === chave && m.data === e.paymentDate);
      const qtd = e.lastDatePrior ? quantidadeNaData(a, e.lastDatePrior) : null;
      if (qtd === 0 && !mov) continue;
      if (mov) livres.delete(mov);
      const estado = mov ? "Recebido" : divergente || !e.paymentDate || qtd === null ? "Revisar" :
        e.paymentDate > hoje ? "Previsto" : "A conferir";
      linhas.push({a,e,qtd,chave,mov,estado,data:e.paymentDate,estimado:qtd === null || divergente ? null : qtd * e.rate});
    }
    for (const m of livres) linhas.push({a,mov:m,estado:"Lançado",data:m.data});
  }
  return linhas.sort((x,y) => (y.data || "").localeCompare(x.data || ""));
}

function conciliar(linha, valor, id, hoje) {
  const {a,e,chave,estado} = linha;
  const movimentos = a.movimentacoes || [];
  if (estado !== "A conferir" || !e.paymentDate || e.paymentDate > hoje ||
      movimentos.some(m => m.proventoId === chave)) throw Error("Atualize a lista antes de confirmar.");
  if (id) {
    const alvo = movimentos.find(m => m.id === id && !m.proventoId && m.tipo === "rendimento" && m.data === e.paymentDate);
    if (!alvo) throw Error("Lançamento indisponível.");
    return movimentos.map(m => m === alvo ? {...m,proventoId:chave} : m);
  }
  const centavos = Math.round(valor * 100);
  if (!Number.isSafeInteger(centavos) || centavos <= 0) throw Error("Confira o valor líquido.");
  if (movimentos.some(m => m.tipo === "rendimento" && !m.proventoId && m.data === e.paymentDate &&
      Math.round(m.preco * 100) === centavos)) throw Error("Já existe esse valor na data. Vincule o lançamento.");
  return [...movimentos,{id:criarId(),tipo:"rendimento",data:e.paymentDate,q:0,preco:centavos/100,
    corretora:a.corretora || "",observacao:e.label+" · Dados B3",proventoId:chave}];
}

function totaisCreditos(linhas,desde,ate){
  let recebido=0,estimado=0,previsto=0,n=0;
  for(const l of linhas){
    if(!l.data||l.data<desde||l.data>ate)continue;
    if(l.mov){recebido+=Math.round(l.mov.preco*100);n++}
    else if(l.estado==="A conferir")estimado+=Math.round(l.estimado*100);
    else if(l.estado==="Previsto")previsto+=Math.round(l.estimado*100);
  }
  return {recebido:n?recebido/100:null,estimado:estimado/100,previsto:previsto/100,n};
}

function prepararCreditos(lista,texto,hoje){
  const copia=lista.map(a=>({...a,movimentacoes:[...a.movimentacoes]}));
  let novos=0,ignorados=0;
  const totais={BRL:0,USD:0};
  for(const linha of texto.trim().split(/\n/)){
    if(!linha.trim())continue;
    const [dia,t,natureza,valor,b,i,extra]=linha.trim().toUpperCase().split(/[;\s]+/);
    const data=dia.includes("/")?dia.split("/").reverse().join("-"):dia;
    const tipo=new Map([["DIV","DIVIDENDO"],["DIVIDENDO","DIVIDENDO"],["JCP","JCP"],["FII","RENDIMENTO FII"],["OUTRO",""]]).get(natureza);
    const preco=Number(valor?.replace(",","."));
    const bruto=b===undefined?null:Number(b.replace(",","."));
    const imposto=i===undefined?null:Number(i.replace(",","."));
    if((b!==undefined&&(![b,i].every(n=>/^\d{1,10}([.,]\d{1,2})?$/.test(n))||Math.abs(bruto-imposto-preco)>.005))||extra||tipo===undefined||!validarData(data)||!Number.isFinite(Date.parse(data))||new Date(data).toISOString().slice(0,10)!==data||
       data>hoje||!/^\d+([.,]\d{1,2})?$/.test(valor||"")||!(preco>0&&Number.isSafeInteger(Math.round(preco*100))))
      throw Error("Confira a data, natureza e valor de "+(t||"cada crédito")+".");
    const candidatos=copia.filter(a=>a.t===t||a.tickerMercado===t||Patrimonio.lse(a)===t);
    if(candidatos.length!==1)throw Error("Ticker ausente ou ambíguo: "+t);
    const a=candidatos[0];
    const eventos=a.dividendosImportados||[];
    const rotulo=e=>e.label==="RENDIMENTO"&&a.c==="FII"?"RENDIMENTO FII":e.label;
    const existe=a.movimentacoes.some(m=>{
      if(m.tipo!=="rendimento"||m.data!==data||Math.abs(m.preco-preco)>0.0049)return false;
      const e=eventos.find(e=>chaveProvento(e)===m.proventoId);
      const nome=e?rotulo(e):m.natureza;
      return !nome||!tipo||nome===tipo;
    });
    if(existe){ignorados++;continue}
    const possiveis=unirProventos([],eventos).filter(e=>e.paymentDate===data&&rotulo(e)===tipo&&
      !a.movimentacoes.some(m=>m.proventoId===chaveProvento(e)));
    a.movimentacoes.push({id:criarId(),tipo:"rendimento",data,q:0,preco,bruto,imposto,natureza:tipo,
      proventoId:possiveis.length===1?chaveProvento(possiveis[0]):"",observacao:"Crédito informado por extrato",corretora:a.corretora||""});
    totais[a.m]+=Math.round(preco*100);
    novos++;
  }
  if(!novos)throw Error("Nenhum crédito novo. Possíveis duplicatas: "+ignorados);
  return {copia,novos,ignorados,totais};
}

document.getElementById("abrirCreditos").onclick=()=>document.getElementById("loteCreditos").showModal();
document.getElementById("revisarCreditos").onclick=()=>{
  try{
    const r=prepararCreditos(ativos,document.getElementById("dadosCreditos").value,diaBrasil());
    dadosImportacaoPendentes=r.copia;
    serieImportacao=serieMercado;refPendente=referencia;
    document.getElementById("textoImportacao").textContent=r.novos+" créditos a registrar · "+
      Object.entries(r.totais).filter(([,v])=>v).map(([m,v])=>formatarMoeda(v/100,m)).join(" · ")+
      ". Possíveis duplicatas ignoradas: "+r.ignorados+". Confirme apenas se os valores líquidos conferem com o extrato.";
    document.getElementById("loteCreditos").close();
    modalImportacao.showModal();
  }catch(e){document.getElementById("erroCreditos").textContent=e.message}
};
document.getElementById("buscarCNPJ").onclick=async ev=>{
  const botao=ev.currentTarget;
  botao.disabled=true;botao.textContent="Consultando…";
  try{
    const resultados=(await consultarCNPJs(ativos)).filter(x=>ativos.includes(x.a)&&!x.a.idFiscal&&(x.a.tickerMercado||x.a.t)===x.symbol);
    if(!resultados.length)return mostrarToast("Nenhum CNPJ novo encontrado. Confira o informe ou a disponibilidade da brapi.");
    if(!window.confirm("Confira os CNPJs da brapi antes de salvar.\n"+resultados.map(x=>x.symbol+" · "+x.cnpj).join("\n")))return;
    for(const x of resultados)x.a.idFiscal=x.cnpj;
    try{salvarLocalmente()}catch{
      for(const x of resultados)x.a.idFiscal="";
      return mostrarToast("Não foi possível salvar. Recarregue a página.","error");
    }
    atualizar();
  }finally{botao.disabled=false;botao.textContent="Buscar CNPJs"}
};

function renderizarDividendosReais() {
  if (!tabelaDividendosReais) return;
  const hoje = diaBrasil();
  const ano = hoje.slice(0,4);
  const moeda=campoWM("moedaAgenda").value||"BRL";
  const carteiraMoeda=ativos.filter(a=>a.m===moeda);
  const linhas = linhasDividendos(carteiraMoeda, hoje);
  const revisar=carteiraMoeda.filter(a=>a.q>0&&a.c!=="Reserva de valor"&&a.dividendosImportados?.length&&Math.abs(Patrimonio.saldo(a,hoje)-a.q)>1e-6);
  campoWM("revisarSaldo").textContent=revisar.length?"Para estimar proventos passados, confira os eventos de "+revisar.map(a=>a.t).join(", ")+".":"";

  const busca = document.getElementById("tickerProvento").value.trim().toUpperCase();
  const visiveis = calendarioWM(linhas,hoje,moeda,busca);
  const inicio = new Date(hoje+"T12:00:00Z");
  inicio.setUTCMonth(inicio.getUTCMonth()-11,1);
  const reais = v => formatarMoeda(v,moeda);
  const selecionado=campoWM("anoAgenda").value||ano;
  mostrarEventosFonte(selecionado);
  const filtradas=filtrarRenda(linhas,busca);
  const periodo=totaisCreditos(filtradas,selecionado+"-01-01",selecionado+"-12-31");
  const doze=totaisCreditos(filtradas,inicio.toISOString().slice(0,10),hoje);
  const todos=totaisCreditos(filtradas,"",hoje);
  campoWM("notaCreditos").textContent=todos.n?"Créditos líquidos do extrato. Estimativas mantidas à parte.":"Nenhum crédito detalhado nesse filtro. As estimativas são parciais e não entram no IR.";
  const exibir=(campo,detalhe,r,titulo,periodo)=>{
    const estimativa=!r.n&&r.estimado>0;
    campoWM(titulo).textContent=(estimativa?"A conferir":"Créditos")+" · "+periodo;
    campo.textContent=r.n?reais(r.recebido):estimativa?reais(r.estimado):"—";
    detalhe.textContent=(estimativa?"Estimativa parcial":r.n+" crédito(s)")+" · "+moeda+(r.n&&r.estimado?" · A conferir "+reais(r.estimado):"")+(r.previsto?" · Previsto "+reais(r.previsto):"");
  };
  exibir(dividendosAnoAtual,campoWM("detalheAno"),periodo,"anoProvento",selecionado);
  exibir(dividendos12Meses,campoWM("detalheDoze"),doze,"rotuloDoze","últimos 12 meses");
  exibir(dividendosTotal,dividendosTotalDetalhe,todos,"rotuloTodos","todo o histórico");
  dividendosVazios.hidden = !!visiveis.length;
  dividendosVazios.querySelector("strong").textContent = linhas.length ? "Sem resultados para os filtros" : "Nenhum provento para exibir";
  document.getElementById("pendenciasProvento").textContent = linhas.filter(l=>l.estado==="A conferir").length+" a conferir · "+
    linhas.filter(l=>l.estado==="Previsto").length+" previstos";
  tabelaDividendosReais.innerHTML = visiveis.map(({a,e,mov,data,qtd,estimado,estado},i) => `
    <tr><td>${formatarData(data)}</td><td><strong>${escaparHtml(a.t)}</strong><br>${escaparHtml(e?.label || mov?.natureza || "Lançamento")}</td>
    <td>${formatarData(e?.lastDatePrior)}<br>${qtd == null ? "—" : qtd.toLocaleString("pt-BR")+" un."}</td>
    <td>${e ? e.rate.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:10}) : "—"}</td>
    <td>${estimado == null ? "—" : reais(estimado)}</td><td><strong>${mov ? reais(mov.preco) : "—"}</strong></td>
    <td>${estado === "A conferir" ? '<button type="button" class="compact-button" data-conferir="'+i+'">Conferir</button>' : estado}</td></tr>`).join("");
  tabelaDividendosReais.onclick = ev => {
    const botao = ev.target.closest("[data-conferir]");
    if (botao) abrirConferencia(visiveis[Number(botao.dataset.conferir)]);
  };
}

function abrirConferencia(linha) {
  const {a,data,e,estimado} = linha;
  const modal = document.getElementById("conferencia");
  const form = modal.querySelector("form");
  const campo = form.elements.liquido;
  const select = form.elements.vinculo;
  const aviso = form.querySelector("output");
  aviso.textContent = "";
  form.querySelector("p").textContent = a.t+" · "+e.label+" · "+formatarData(data)+" · Estimativa "+formatarMoeda(estimado,a.m);
  const candidatos = a.movimentacoes.filter(m=>m.tipo==="rendimento" && m.data===data && !m.proventoId);
  select.replaceChildren(...candidatos.map(m=>new Option("Vincular "+formatarMoeda(m.preco,a.m)+" "+m.observacao,m.id)),
    new Option("Registrar novo crédito",""));
  campo.value = "";
  select.onchange = () => { campo.disabled = !!select.value; };
  select.onchange();
  form.onsubmit = ev => {
    ev.preventDefault();
    const anterior = a.movimentacoes;
    try {
      if (!ativos.includes(a)) throw Error("Reabra a conferência.");
      a.movimentacoes = conciliar(linha, campo.valueAsNumber, select.value, diaBrasil());
      salvarLocalmente();
    } catch (err) {
      a.movimentacoes = anterior;
      aviso.textContent = err.message;
      return;
    }
    modal.close();
    atualizar();
    mostrarToast("Crédito conciliado em Movimentações.");
  };
  modal.showModal();
}

document.getElementById("filtroProvento").onchange = renderizarDividendosReais;
document.getElementById("tickerProvento").oninput = renderizarDividendosReais;
document.getElementById("cancelarConferencia").onclick = () => document.getElementById("conferencia").close();

function elegivelB3(a) {
  return a.m === "BRL" && ["Ação","FII"].includes(a.c) && /\d/.test(a.tickerMercado || a.t);
}

function indicadores12(a, hoje = diaBrasil()) {
  const base = a.baseProventos;
  let unitario = null;
  let fonte = "Sem dados de proventos";
  if ((elegivelB3(a)||a.m==="USD") && base && Number.isFinite(base.valor) && base.valor >= 0 && base.simbolo === (a.tickerMercado || a.t)) {
    unitario = base.valor;
    fonte = (a.m==="USD"?"Yahoo Finance · data ex":"Dados B3")+" · 12 meses · consulta de "+formatarData(base.data);
  } else if (elegivelB3(a)) {
    const inicio = new Date(hoje+"T12:00:00Z");
    inicio.setUTCFullYear(inicio.getUTCFullYear()-1);
    const limite = inicio.toISOString().slice(0,10);
    const pagos = unirProventos([], a.dividendosImportados || []).filter(e=>e.paymentDate > limite && e.paymentDate <= hoje);
    if (pagos.length) {
      unitario = pagos.reduce((s,e)=>s+e.rate,0);
      fonte = "Pagamentos importados · 12 meses · histórico possivelmente parcial";
    }
  }
  if (unitario === null && a.dy > 0) {
    if (a.cot > 0) unitario = a.cot * a.dy / 100;
    fonte = "Estimativa pelo DY manual";
  }
  return {unitario,fonte,dy:unitario !== null && a.cot>0 ? 100*unitario/a.cot : unitario===null && a.dy>0 ? a.dy : null,
    yoc:unitario !== null && a.p>0 ? 100*unitario/a.p : null};
}

function pintarIndicadores(a) {
  const {unitario,fonte,dy,yoc} = indicadores12(a);
  const anual = v => v === null ? "—" : formatarPercentual(v)+" ao ano";
  drawerDy.textContent = anual(dy);
  drawerYoc.textContent = anual(yoc);
  drawerYocMensal.textContent = fonte + (unitario === null ? "" : " · "+formatarMoeda(unitario,a.m)+" por unidade") +
    (a.p > 0 ? "" : " · Informe o preço médio") + (a.cot > 0 ? "" : " · Falta cotação");
  drawerRendaMensal.textContent = unitario === null ? "—" : formatarMoeda(unitario*a.q/12,a.m);
  drawerRendaAnual.textContent = unitario === null ? "—" : formatarMoeda(unitario*a.q,a.m);
}

const consultasProvento = new Map();
const tentativasProvento = new Set();
function sincronizarAtivo(a) {
  if (consultasProvento.has(a)) return consultasProvento.get(a);
  const simbolo = a.tickerMercado || a.t;
  const tarefa = (a.m==="USD"?proventosUSD(a):buscarDividendosDadosB3(a)).then(dados=>{
    if (!ativos.includes(a) || simbolo !== (a.tickerMercado || a.t)) throw Error("O ativo mudou durante a consulta.");
    const novos = dados.dividends.map(e=>({
      symbol:simbolo, label:String(e.label || "DIVIDENDO").toUpperCase(), rate:numeroSeguro(e.rate),
      paymentDate:validarData(e.paymentDate), lastDatePrior:validarData(e.lastDatePrior), exDate:validarData(e.exDate),
      parcela:String(e.parcela || ""), source:"Dados B3"
    })).filter(e=>e.rate>0 && (e.paymentDate || e.lastDatePrior));
    if(dados.fonte)guardarEventosFonte(a,dados.fonte);
    const anteriores = a.dividendosImportados || [];
    // Na migração, substitui entradas antigas sem número de parcela.
    const originais = anteriores.filter(e=>{
      if(e.parcela)return true;
      const par=novos.find(n=>n.parcela && chaveProvento({...n,parcela:""})===chaveProvento(e));
      if(!par)return true;
      for(const m of a.movimentacoes||[])if(m.proventoId===chaveProvento(e))m.proventoId=chaveProvento(par);
      return false;
    });
    a.dividendosImportados = unirProventos(originais,novos);
    if (a.m==="USD" && dados.porUnidade12m===null) a.baseProventos=null;
    if (Number.isFinite(dados.porUnidade12m) && dados.porUnidade12m >= 0) {
      a.baseProventos = {simbolo,valor:dados.porUnidade12m,data:diaBrasil()};
    }
    return novos.length;
  }).finally(()=>consultasProvento.delete(a));
  consultasProvento.set(a,tarefa);
  return tarefa;
}

async function consultarNoPainel(a, forcar=false) {
  const botao = document.getElementById("consultarAtivo");
  const status = document.getElementById("estadoAtivo");
  botao.hidden = a.c==="Reserva de valor" || (!elegivelB3(a)&&a.m!=="USD");
  botao.onclick = () => consultarNoPainel(a,true);
  status.textContent = "";
  botao.disabled = false;
  if (a.c==="Reserva de valor" || (!elegivelB3(a)&&a.m!=="USD")) return;
  const chave = JSON.stringify([a.id,a.tickerMercado || a.t,diaBrasil()]);
  if (!forcar && (a.baseProventos?.data===diaBrasil() || tentativasProvento.has(chave)) && !consultasProvento.has(a)) return;
  tentativasProvento.add(chave);
  botao.disabled = true;
  status.textContent = "Consultando proventos…";
  try {
    await sincronizarAtivo(a);
    atualizar();
    if (ativoNoDrawerId===a.id) {
      pintarIndicadores(a);
      status.textContent = "Consulta concluída.";
    }
  } catch {
    if (ativoNoDrawerId===a.id) status.textContent = "Não foi possível atualizar. Confira os dados anteriores ou tente novamente.";
  } finally {
    if (ativoNoDrawerId===a.id) botao.disabled = false;
  }
}

async function buscarDividendosDadosB3(ativo) {
  const symbol = String(ativo.tickerMercado || ativo.t || "").trim().toUpperCase();
  const kind = ativo.c === "FII" ? "fii" : "stock";
  const resposta = await fetch(`${DADOSB3_DIVIDENDS_PROXY_URL}?symbol=${encodeURIComponent(symbol)}&kind=${kind}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store"
  });

  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    const erro = new Error(dados?.error || dados?.message || `Dados B3: HTTP ${resposta.status}`);
    erro.status = resposta.status;
    throw erro;
  }

  if (!Array.isArray(dados.dividends)) throw Error("Resposta inválida do Dados B3.");
  return dados;
}

async function atualizarDividendosAutomaticos() {
  if(btnAtualizarDividendos.disabled)return;
  const elegiveis = ativos.filter(a=>a.q>0&&a.c!=="Reserva de valor"&&(elegivelB3(a)||a.m==="USD")).sort((a,b)=>a.m.localeCompare(b.m));
  if (!elegiveis.length) {
    mostrarToast("Não há ativos elegíveis para consultar.", "error");
    return;
  }

  btnAtualizarDividendos.disabled = true;
  dividendsStatus.classList.remove("is-error");
  dividendsStatusTitle.textContent = "Consultando dividendos...";
  dividendsStatusText.textContent = `Verificando ${elegiveis.length} ativos. No exterior, a consulta atualiza o DY pela data ex.`;

  let atualizados = 0;
  let eventosImportados = 0;
  const erros = [];

  let suspenderB3=false,alternativos=0;
  for (const ativo of elegiveis) {
    const br=elegivelB3(ativo),symbol=ativo.tickerMercado||ativo.t;
    let falhou=br&&suspenderB3;
    if(!falhou){
      try{
        eventosImportados+=await sincronizarAtivo(ativo);
        atualizados++;
      }catch(erro){
        falhou=true;
        erros.push(ativo.t+" · "+erro.message);
        if(br&&[401,403,429].includes(erro.status))suspenderB3=true;
      }
    }
    if(br){
      try{
        const d=await mercadoWM("br",symbol);
        if(!ativos.includes(ativo)||symbol!==(ativo.tickerMercado||ativo.t))continue;
        guardarEventosFonte(ativo,d);
        if(falhou)alternativos++;
      }catch{erros.push(symbol+" · eventos alternativos indisponíveis")}
    }
  }

  try { atualizar(); }
  catch { erros.push("Não foi possível salvar a atualização neste navegador."); }
  finally { btnAtualizarDividendos.disabled = false; }

  if (erros.length) {
    dividendsStatus.classList.add("is-error");
    dividendsStatusTitle.textContent = atualizados
      ? `${atualizados} ativo(s) atualizados com ressalvas`
      : "Não foi possível importar dividendos";

    dividendsStatusText.textContent=erros.slice(0,2).join(" · ")+
      (alternativos?" · Yahoo Finance consultado para "+alternativos+" ativo(s) brasileiros. Apenas datas ex e ajustes.":"")+
      " Confira o extrato. Nenhum crédito foi criado automaticamente.";
  } else {
    dividendsStatusTitle.textContent = `${eventosImportados} anúncios de proventos consultados`;
    dividendsStatusText.textContent = `${atualizados} ativos consultados. Exterior por data ex para DY. Confira os créditos no extrato.`;
  }
}

function rotuloTipoMovimentacao(tipo) {
  if (tipo === "venda") return "Venda";
  if (tipo === "rendimento") return "Rendimento";
  return "Compra";
}

function classeTipoMovimentacao(tipo) {
  if (tipo === "venda") return "movement-type-sale";
  if (tipo === "rendimento") return "movement-type-income";
  return "movement-type-buy";
}

function obterMovimentacoesConsolidadas() {
  return ativos.flatMap((ativo) => (ativo.movimentacoes || []).map((movimentacao) => ({
    ...movimentacao,
    ativoId: ativo.id,
    ticker: ativo.t,
    moeda: ativo.m,
    categoria: ativo.c
  })));
}

function totalMovimentacao(movimentacao) {
  return movimentacao.tipo === "rendimento"
    ? numeroSeguro(movimentacao.preco)
    : numeroSeguro(movimentacao.q) * numeroSeguro(movimentacao.preco);
}

function renderizarHistoricoDrawer(ativo) {
  const lista = [...(ativo.movimentacoes || [])]
    .sort((a, b) => String(b.data || "").localeCompare(String(a.data || "")))
    .slice(0, 5);

  drawerHistoricoResumo.textContent = ativo.movimentacoes?.length
    ? `${ativo.movimentacoes.length} ${ativo.movimentacoes.length === 1 ? "movimentação" : "movimentações"}`
    : "Nenhuma movimentação registrada";

  if (!lista.length) {
    drawerHistorico.innerHTML = '<div class="drawer-history-empty">O histórico aparecerá aqui.</div>';
    return;
  }

  drawerHistorico.innerHTML = lista.map((mov) => {
    const total = totalMovimentacao(mov);
    const detalhe = mov.tipo === "rendimento"
      ? formatarMoeda(total, ativo.m)
      : `${numeroSeguro(mov.q).toLocaleString("pt-BR")} × ${formatarMoeda(mov.preco, ativo.m)}`;
    return `
      <div class="drawer-history-row">
        <span class="movement-type ${classeTipoMovimentacao(mov.tipo)}">${rotuloTipoMovimentacao(mov.tipo)}</span>
        <div><strong>${formatarData(mov.data)}</strong><small>${detalhe}</small></div>
        <strong>${formatarMoeda(total, ativo.m)}</strong>
      </div>`;
  }).join("");
}

function preencherSelectMovimentacoes(ativoSelecionadoId = "") {
  const ordenados = [...ativos].sort((a, b) => a.t.localeCompare(b.t, "pt-BR"));
  movAtivo.innerHTML = ordenados.length
    ? ordenados.map((ativo) => `<option value="${escaparHtml(ativo.id)}">${escaparHtml(ativo.t)} · ${escaparHtml(ativo.c)} · ${ativo.m}</option>`).join("")
    : '<option value="">Nenhum ativo cadastrado</option>';

  if (ativoSelecionadoId && ordenados.some((ativo) => ativo.id === ativoSelecionadoId)) {
    movAtivo.value = ativoSelecionadoId;
  }
}

function atualizarCamposMovimentacao() {
  const rendimento = movTipo.value === "rendimento";
  document.getElementById("tipoCredito").hidden=!rendimento;
  movQuantidadeGrupo.hidden = rendimento;
  movQuantidade.required = !rendimento;
  movPrecoLabel.textContent = rendimento ? "Valor recebido" : "Preço por unidade";
  movPreco.placeholder = rendimento ? "Valor total recebido" : "0,00";
  atualizarPreviewMovimentacao();
}

function atualizarPreviewMovimentacao() {
  const ativo = ativos.find((item) => item.id === movAtivo.value);
  const moedaCodigo = ativo?.m || "BRL";
  const total = movTipo.value === "rendimento"
    ? numeroSeguro(movPreco.value)
    : numeroSeguro(movQuantidade.value) * numeroSeguro(movPreco.value);
  movPreview.textContent = `${rotuloTipoMovimentacao(movTipo.value)}: ${formatarMoeda(total, moedaCodigo)}`;
}

function abrirModalMovimentacao(ativoId = "", somenteCompra = false, voltarDrawer = false) {
  if (!ativos.length) {
    mostrarToast("Cadastre um ativo antes de registrar movimentações.", "error");
    return;
  }

  formMovimentacao.reset();
  preencherSelectMovimentacoes(ativoId);
  movTipo.value = "compra";
  movTipo.disabled = somenteCompra;
  movAtivo.disabled = somenteCompra;
  modalMovimentacao.dataset.voltarDrawer = voltarDrawer ? ativoId : "";
  document.getElementById("tituloModalMovimentacao").textContent = somenteCompra ? "Adicionar compra" : "Nova movimentação";
  formMovimentacao.querySelector("[type=submit]").textContent = somenteCompra ? "Registrar compra" : "Salvar movimentação";
  movData.value = diaBrasil();
  const ativo = ativos.find((item) => item.id === movAtivo.value);
  movCorretora.value = ativo?.corretora || "";
  atualizarCamposMovimentacao();
  modalMovimentacao.showModal();
  if (somenteCompra) movQuantidade.focus();
}

function fecharModalMovimentacao() {
  modalMovimentacao.close();
}

function excluirMovimentacao(ativoId, movimentacaoId) {
  const ativo = ativos.find((item) => item.id === ativoId);
  const mov = ativo?.movimentacoes?.find((item) => item.id === movimentacaoId);
  if (!ativo || !mov) return;

  if (!window.confirm(`Excluir esta ${rotuloTipoMovimentacao(mov.tipo).toLowerCase()} de ${ativo.t}?`)) return;

  // A reversão simples só vale se não houve negociações ou ajustes posteriores.
  const posteriores = ativo.movimentacoes.some((m,i) =>
    m.tipo !== "rendimento" && m !== mov &&
    (m.data > mov.data || (m.data === mov.data && i > ativo.movimentacoes.indexOf(mov))));
  if (mov.tipo !== "rendimento" && (posteriores || ativo.ajustes?.some(e=>e.data>=mov.data))) {
    window.alert("Revise os eventos e operações posteriores antes de excluir esta movimentação.");
    return;
  }
  if (mov.tipo === "compra") {
    const qtdAtual = numeroSeguro(ativo.q);
    const qtdMov = numeroSeguro(mov.q);
    if (qtdMov>qtdAtual) return window.alert("Quantidade incompatível com o saldo.");
    const qtdNova = qtdAtual - qtdMov;
    const custoAtual = qtdAtual * numeroSeguro(ativo.p);
    const custoMov = qtdMov * numeroSeguro(mov.preco);
    ativo.q = qtdNova;
    ativo.p = qtdNova > 0 && mov.preco>0 ? Math.max(0, (custoAtual - custoMov) / qtdNova) : 0;
  } else if (mov.tipo === "venda") {
    ativo.q = numeroSeguro(ativo.q) + numeroSeguro(mov.q);
  }

  ativo.movimentacoes = ativo.movimentacoes.filter((item) => item.id !== movimentacaoId);
  atualizar();
  atualizarMovimentacoes();
  if (ativoNoDrawerId === ativo.id) renderizarHistoricoDrawer(ativo);
  mostrarToast("Movimentação excluída.");
}

function atualizarMovimentacoes() {
  if (!tabelaMovimentacoes) return;

  const termo = buscaMovimentacao.value.trim().toUpperCase();
  const tipoFiltro = filtroTipoMovimentacao.value;
  const todas = obterMovimentacoesConsolidadas();
  const filtradas = todas
    .filter((mov) => (!termo || mov.ticker.includes(termo)) && (tipoFiltro === "Todos" || mov.tipo === tipoFiltro))
    .sort((a, b) => {
      const dataCmp = String(b.data || "").localeCompare(String(a.data || ""));
      return dataCmp || String(b.id).localeCompare(String(a.id));
    });

  tabelaMovimentacoes.innerHTML = filtradas.map((mov) => {
    const total = totalMovimentacao(mov);
    const quantidadeTexto = mov.tipo === "rendimento" ? "—" : numeroSeguro(mov.q).toLocaleString("pt-BR");
    const precoTexto = formatarMoeda(mov.preco, mov.moeda);
    return `
      <tr>
        <td>${formatarData(mov.data)}</td>
        <td><strong>${escaparHtml(mov.ticker)}</strong><small class="movement-asset-type">${escaparHtml(mov.categoria)}</small></td>
        <td><span class="movement-type ${classeTipoMovimentacao(mov.tipo)}">${rotuloTipoMovimentacao(mov.tipo)}</span></td>
        <td>${quantidadeTexto}</td>
        <td>${precoTexto}</td>
        <td><strong>${formatarMoeda(total, mov.moeda)}</strong></td>
        <td>${escaparHtml(mov.corretora || "—")}</td>
        <td>${escaparHtml(mov.observacao || "—")}</td>
        <td><button type="button" class="table-action delete" data-delete-movement="${escaparHtml(mov.id)}" data-asset-id="${escaparHtml(mov.ativoId)}">Excluir</button></td>
      </tr>`;
  }).join("");

  movimentacoesVazias.hidden = filtradas.length > 0;
  contadorMovimentacoes.textContent = `${filtradas.length} ${filtradas.length === 1 ? "movimentação" : "movimentações"}`;
  movTotalRegistros.textContent = todas.length.toLocaleString("pt-BR");

  const moeda = moedaMovimentacoes;
  const naMoeda = todas.filter((mov) => mov.moeda === moeda);
  const compras = naMoeda.filter((mov) => mov.tipo === "compra").reduce((soma, mov) => soma + totalMovimentacao(mov), 0);
  const vendas = naMoeda.filter((mov) => mov.tipo === "venda").reduce((soma, mov) => soma + totalMovimentacao(mov), 0);
  const rendimentos = naMoeda.filter((mov) => mov.tipo === "rendimento").reduce((soma, mov) => soma + totalMovimentacao(mov), 0);

  movTotalCompras.textContent = formatarMoeda(compras, moeda);
  movTotalVendas.textContent = formatarMoeda(vendas, moeda);
  movTotalRendimentos.textContent = formatarMoeda(rendimentos, moeda);
  const rotuloMoeda = moeda === "USD" ? "Total em Dólar" : "Total em Real";
  movComprasDetalhe.textContent = rotuloMoeda;
  movVendasDetalhe.textContent = rotuloMoeda;
  movRendimentosDetalhe.textContent = moeda === "USD" ? "Rendimentos em Dólar" : "Rendimentos em Real";

  movementCurrencyButtons.forEach((botao) => {
    const ativo = botao.dataset.movementCurrency === moeda;
    botao.classList.toggle("active", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });
}

function taxaReferencia(cambio,erro,hoje){
  const dias=(Date.parse(hoje)-Date.parse(cambio?.data))/86400000;
  return !erro && dias>=0 && dias<=7 && Number.isFinite(cambio?.valor)&&cambio.valor>0?cambio.valor:null;
}
function renderizarReservas(){
  const lista=ativos.filter(a=>a.q>0&&a.c==="Reserva de valor");
  const painel=document.getElementById("listaReservas");
  painel.replaceChildren();
  if(!lista.length)painel.textContent="Cadastre uma reserva para acompanhar o valor investido e a variação.";
  for(const a of lista){
    const cartao=document.createElement("article");
    const dinheiro=v=>v>0?formatarMoeda(v,a.m):"—";
    const campos=[
      ["Quantidade",a.q.toLocaleString("pt-BR",{maximumFractionDigits:10})],
      ["Preço médio",dinheiro(a.p)],[a.cotPendente?"Última cotação salva":"Cotação",dinheiro(a.cot)],
      ["Valor atualizado",dinheiro(a.q*a.cot)],["Aporte total",dinheiro(a.q*a.p)],
      ["Variação",a.p>0&&a.cot>0?formatarPercentual((a.cot/a.p-1)*100):"—"]
    ];
    const fx=taxaReferencia(cambioWM,falhaFX,diaBrasil());
    if(a.m==="BRL")campos.splice(3,0,["Equivalente em dólar",fx&&a.cot>0?formatarMoeda(a.q*a.cot/fx,"USD"):"Câmbio ou cotação pendente"]);
    cartao.innerHTML=`<h3>${escaparHtml(a.t)} · ${escaparHtml(a.corretora||a.m)}</h3>
      <div class="triCards">${campos.map(([k,v])=>`<div>${k}<strong>${v}</strong></div>`).join("")}</div>
      <p>${escaparHtml(a.fonteCot||"Cotação manual")} · Incluída no patrimônio. Aporte calculado pela quantidade × PM. ${fx&&a.m==="BRL"?"Conversão de "+formatarData(cambioWM.data)+" a R$ "+fx.toLocaleString("pt-BR",{maximumFractionDigits:6})+" por dólar.":""}</p>
      <button type="button" class="secondary">Editar reserva</button>`;
    cartao.querySelector("button").onclick=()=>abrirModalEdicao(a.id);
    painel.append(cartao);
  }
}

function conferirPosicoes(lista,texto,data){
  if(!validarData(data)||!Number.isFinite(Date.parse(data))||new Date(data).toISOString().slice(0,10)!==data||data>diaBrasil())throw Error("Confira a data de referência.");
  const copia=lista.map(a=>({...a})), vistos=new Set(), mudancas=[];
  for(const linha of texto.trim().split(/[;\n]/)){
    if(!linha.trim())continue;
    const partes=linha.trim().toUpperCase().split(/\s+/);
    const reserva=partes[0]==="RESERVA";
    const moeda=reserva?partes.splice(0,2)[1]:null;
    const [simbolo,qtd,pm,cot,extra]=partes;
    if(reserva&&(!["BRL","USD"].includes(moeda)||!/^[A-Z0-9.-]{1,16}$/.test(simbolo||"")))throw Error("Confira o ticker e a moeda da reserva.");
    const numero=s=>/^\d+([.,]\d+)?$/.test(s)?Number(s.replace(",",".")):NaN;
    const q=numero(qtd),p=numero(pm),valor=numero(cot);
    if(extra||![q,p].every(n=>Number.isFinite(n)&&n>0)||!Number.isFinite(p*q)||
      (cot!==undefined&&(!(valor>0)||!Number.isFinite(valor*q))))throw Error("Confira os números de "+simbolo);
    const opcoes=copia.filter(a=>a.q>0&&[a.t,a.tickerMercado,Patrimonio.lse(a)].includes(simbolo));
    if(reserva&&!opcoes.length&&!copia.some(a=>a.t===simbolo)){
      const novo=normalizarAtivo({t:simbolo,m:moeda,c:"Reserva de valor",q,p});
      copia.push(novo);opcoes.push(novo);
      mudancas.push("Incluir reserva "+simbolo+" · "+q+" × "+moeda+" "+p);
    }
    if(reserva&&opcoes.some(a=>a.c!=="Reserva de valor"||a.m!==moeda))throw Error("Confira a classe e moeda de "+simbolo);
    if(opcoes.length!==1)throw Error("Posição ausente ou ambígua: "+simbolo);
    const a=opcoes[0];
    if(vistos.has(a.id))throw Error("Ativo repetido: "+simbolo);
    vistos.add(a.id);
    if(Math.abs(q-a.q)>1e-9)throw Error("Quantidade divergente para "+simbolo+". Confira a carteira antes de aplicar.");
    if(a.p.toFixed(2)!==p.toFixed(2)||!a.p){
      mudancas.push(a.t+" "+(a.p||"pendente")+" → "+p);
      a.p=p;
    }
    if(cot!==undefined&&(!a.cot||a.cotPendente||!a.fonteCot)){
      a.cot=valor;a.cotPendente=true;a.fonteCot="Referência manual de "+data;
    }
  }
  if(!vistos.size)throw Error("Cole ao menos uma posição.");
  return {copia,resumo:vistos.size+" posições conferidas. Alterações de PM: "+(mudancas.join(", ")||"nenhuma")+". As cotações informadas serão marcadas como referência. O histórico será preservado."};
}
document.getElementById("novaReserva").onclick=()=>{
  abrirModalNovoAtivo();modoCadastroReserva=true;categoria.value="Reserva de valor";moeda.value="BRL";
  dataCompra.value="";dataCompra.required=false;
  tituloModal.textContent="Adicionar reserva";
  subtituloModal.textContent="Use a quantidade e o preço médio para cadastrar o saldo inicial. Deixe a data vazia se não souber a data da compra.";
};
document.getElementById("abrirConferencia").onclick=()=>{
  document.getElementById("erroPosicoes").textContent="";
  document.getElementById("dataReferencia").value=diaBrasil();
  document.getElementById("conferenciaPM").showModal();
};
document.getElementById("revisarPosicoes").onclick=()=>{
  try{
    const {copia,resumo}=conferirPosicoes(ativos,document.getElementById("textoPosicoes").value,document.getElementById("dataReferencia").value);
    dadosImportacaoPendentes=copia;serieImportacao=serieMercado;refPendente=referencia;
    document.getElementById("textoImportacao").textContent=resumo;
    document.getElementById("conferenciaPM").close();
    modalImportacao.showModal();
  }catch(e){document.getElementById("erroPosicoes").textContent=e.message}
};

function abrirView(nomeView) {
  fecharDrawerAtivo();
  const rendaAtiva = nomeView === "renda-passiva";
  const movimentacoesAtiva = nomeView === "movimentacoes";
  const dividendosAtiva = nomeView === "dividendos";
  const painel = document.getElementById("viewDividendos");
  painel.hidden = !dividendosAtiva;
  painel.classList.toggle("active",dividendosAtiva);
  const fiscal = nomeView === "imposto-de-renda";
  const aba = document.getElementById("viewIR");
  aba.hidden = !fiscal;
  aba.classList.toggle("active",fiscal);
  const tri=nomeView==="demonstrativos";
  document.getElementById("viewTri").hidden=!tri;
  document.getElementById("viewTri").classList.toggle("active",tri);
  const reservas=nomeView==="reservas";
  const painelReserva=document.getElementById("viewReservas");
  painelReserva.hidden=!reservas;
  painelReserva.classList.toggle("active",reservas);
  const carteiraAtiva=nomeView==="carteira";
  const viewCarteira=document.getElementById("viewCarteira");
  viewCarteira.hidden=!carteiraAtiva;
  viewCarteira.classList.toggle("active",carteiraAtiva);
  const dashboardAtivo = !carteiraAtiva && !reservas && !tri && !fiscal && !rendaAtiva && !movimentacoesAtiva && !dividendosAtiva;

  viewDashboard.hidden = !dashboardAtivo;
  viewDashboard.classList.toggle("active", dashboardAtivo);
  viewRendaPassiva.hidden = !rendaAtiva;
  viewRendaPassiva.classList.toggle("active", rendaAtiva);
  viewMovimentacoes.hidden = !movimentacoesAtiva;
  viewMovimentacoes.classList.toggle("active", movimentacoesAtiva);

  if(carteiraAtiva){
    tituloPagina.textContent="Carteira";
    subtituloPagina.textContent="Ativos por classe, cotações e movimentações";
  }else if(reservas){
    tituloPagina.textContent="Reserva de valor";
    subtituloPagina.textContent="Saldos e cotações manuais";
    renderizarReservas();
  }else if(tri){
    tituloPagina.textContent="Demonstrativos";
    subtituloPagina.textContent="Movimentações e evolução do custo de aquisição";
    mostrarRelatorio(ativos,diaBrasil());
  } else if (fiscal) {
    tituloPagina.textContent = "Imposto de Renda";
    subtituloPagina.textContent = "Conferência anual da carteira";
    painelIR(ativos,diaBrasil(),chaveProvento,abrirDrawerAtivo);
  } else if (dividendosAtiva) {
    tituloPagina.textContent = "Dividendos";
    subtituloPagina.textContent = "Créditos, calendário e eventos";
    renderizarDividendosReais();
  } else if (rendaAtiva) {
    tituloPagina.textContent = "Renda Passiva";
    subtituloPagina.textContent = "Projeções simples para acompanhar sua renda e seus reinvestimentos";
  } else if (movimentacoesAtiva) {
    tituloPagina.textContent = "Movimentações";
    subtituloPagina.textContent = "Histórico de compras, vendas e rendimentos da carteira";
  } else {
    tituloPagina.textContent = "Dashboard";
    subtituloPagina.textContent = "Visão consolidada da sua carteira";
  }

  menuViewLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.view === nomeView);
  });

  if (rendaAtiva) atualizarRendaPassiva();
  if (movimentacoesAtiva) atualizarMovimentacoes();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function formatarDataHoraCotacoes(dataIso) {
  if (!dataIso) return "Nunca verificado";

  const data = new Date(dataIso);
  if (Number.isNaN(data.getTime())) return "Nunca verificado";

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(data);
}

function configurarBrapi() {
  window.alert(
    "As APIs de cotações usam integrações seguras pelo Netlify.\n\n" +
    "Brasil: BRAPI_TOKEN\n" +
    "Internacional (EUA/UCITS Londres): FINNHUB_TOKEN\n\n" +
    "Os tokens ficam nas variáveis de ambiente do Netlify e não são expostos no navegador."
  );
}

function tickerConsultaBrapi(ativo) {
  const tickerResolvido = String(ativo?.tickerMercado || "").trim().toUpperCase().replace(/\s+/g, "");
  if (tickerResolvido) return tickerResolvido;

  const tickerBase = String(ativo?.t || "").trim().toUpperCase().replace(/\s+/g, "");

  if (ativo?.c === "FII" && /^[A-Z]{4}$/.test(tickerBase)) return `${tickerBase}11`;
  if (ativo?.c === "ETF Brasil" && /^[A-Z]{4}$/.test(tickerBase)) return `${tickerBase}11`;

  return tickerBase;
}

function candidatosTickerBrapi(ativo) {
  const resolvido = String(ativo?.tickerMercado || "").trim().toUpperCase().replace(/\s+/g, "");
  if (resolvido) return [resolvido];

  const base = String(ativo?.t || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!base) return [];
  if (/\d/.test(base)) return [base];

  if (ativo?.c === "FII" || ativo?.c === "ETF Brasil") return [`${base}11`];
  if (ativo?.c === "BDR") return [34, 35, 32, 33, 39].map((sufixo) => `${base}${sufixo}`);
  if (ativo?.c === "Ação") return [3, 4, 5, 6, 7, 8, 11].map((sufixo) => `${base}${sufixo}`);

  return [base];
}

function extrairPrecoBrapi(resultado) {
  return numeroSeguro(resultado?.price ?? resultado?.regularMarketPrice ?? resultado?.data?.regularMarketPrice, NaN);
}


function escolherTickerB3(ativo, candidatos) {
  return new Promise((resolve) => {
    if (!modalEscolhaTicker || !tickerChoiceOptions) {
      resolve(null);
      return;
    }

    const opcoes = [...new Set((candidatos || []).map((item) => String(item || "").trim().toUpperCase()).filter(Boolean))];
    if (!opcoes.length) {
      resolve(null);
      return;
    }

    tickerChoiceSubtitle.textContent = `${String(ativo?.t || "Ativo").toUpperCase()} possui ${opcoes.length} classes disponíveis na B3.`;
    tickerChoiceOptions.innerHTML = "";

    let finalizado = false;
    const concluir = (valor) => {
      if (finalizado) return;
      finalizado = true;
      modalEscolhaTicker.removeEventListener("close", aoFechar);
      if (modalEscolhaTicker.open) modalEscolhaTicker.close();
      resolve(valor);
    };
    const aoFechar = () => concluir(null);

    opcoes.forEach((simbolo) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "ticker-choice-button";
      botao.innerHTML = `<strong>${escaparHtml(simbolo)}</strong><span>Usar este ticker</span>`;
      botao.addEventListener("click", () => concluir(simbolo), { once: true });
      tickerChoiceOptions.appendChild(botao);
    });

    btnFecharEscolhaTicker.onclick = () => concluir(null);
    btnCancelarEscolhaTicker.onclick = () => concluir(null);
    modalEscolhaTicker.addEventListener("close", aoFechar, { once: true });
    modalEscolhaTicker.showModal();
  });
}

async function buscarCotacaoBrapiAtivo(ativo) {
  const candidatos = candidatosTickerBrapi(ativo);
  let ultimoErro = null;
  const encontrados = [];
  const tickerJaResolvido = Boolean(String(ativo?.tickerMercado || "").trim());
  const tickerDigitadoCompleto = /\d/.test(String(ativo?.t || ""));
  const precisaChecarAmbiguidade = !tickerJaResolvido && !tickerDigitadoCompleto && candidatos.length > 1;

  for (const simbolo of candidatos) {
    try {
      const resultados = await buscarLoteBrapi([simbolo]);
      const resultado = resultados.find((item) => {
        const recebido = String(item?.symbol || item?.stock || "").trim().toUpperCase();
        return recebido === simbolo && (!item.currency || item.currency==="BRL");
      });
      const preco = extrairPrecoBrapi(resultado);
      if (Number.isFinite(preco) && preco > 0) {
        encontrados.push({
          symbol: String(resultado?.symbol || resultado?.stock || simbolo).trim().toUpperCase(),
          price: preco
        });
        if (!precisaChecarAmbiguidade) break;
      }
    } catch (erro) {
      ultimoErro = erro;
      const mensagem = String(erro?.message || "").toLowerCase();
      const naoEncontrado = erro?.status === 404 || erro?.code === "QUOTE_NOT_FOUND" || mensagem.includes("nenhum resultado") || mensagem.includes("não encontrado") || mensagem.includes("nao encontrado");
      if (naoEncontrado) continue;
      throw erro;
    }
  }

  if (encontrados.length === 1) return encontrados[0];
  if (encontrados.length > 1) return { ambiguous: true, candidates: encontrados.map((item) => item.symbol) };
  if (ultimoErro) throw ultimoErro;
  return null;
}

function ativosElegiveisBrapi() {
  const categoriasB3 = new Set(["Ação", "FII", "ETF Brasil", "BDR"]);
  return ativos.filter((ativo) => ativo.m === "BRL" && ativo.q>0 && categoriasB3.has(ativo.c) && ativo.t);
}


function ativosElegiveisFinnhub() {
  const categoriasInternacionais = new Set(["Stock", "ETF Internacional", "REIT"]);
  return ativos.filter((ativo) => ativo.m === "USD" && ativo.q>0 && categoriasInternacionais.has(ativo.c) && ativo.t);
}

function simbolosConsultaFinnhub(ativo) {
  const tickerBase = String(ativo?.t || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!tickerBase) return [];


  return [tickerBase];
}

async function buscarCotacaoFinnhub(tickerAtivo) {
  const parametros = new URLSearchParams({ symbol: String(tickerAtivo || "").trim().toUpperCase() });
  const resposta = await fetch(`${FINNHUB_PROXY_URL}?${parametros.toString()}`, {
    headers: { Accept: "application/json" },
    cache: "no-store"
  });

  let dados = null;
  try { dados = await resposta.json(); } catch (_) {}

  if (!resposta.ok) {
    const detalhe = dados?.message || dados?.error || `Proxy Finnhub respondeu HTTP ${resposta.status}.`;
    const erro = new Error(detalhe);
    erro.status = resposta.status;
    erro.code = dados?.code || "";
    throw erro;
  }

  return dados;
}

async function buscarCotacaoFinnhubAtivo(ativo) {
  const candidatos = simbolosConsultaFinnhub(ativo);
  let ultimoErro = null;

  for (const simbolo of candidatos) {
    try {
      const dados = await buscarCotacaoFinnhub(simbolo);
      if (dados?.symbol!==simbolo || dados.currency!=="USD" || !(dados.price>0) ||
          !dados.timestamp || Math.abs(Date.now()-dados.timestamp*1000)>7*86400000)
        throw Error("Cotação inválida ou antiga");
      return { ...dados, symbolRequested: simbolo };
    } catch (erro) {
      ultimoErro = erro;
      // Ticker não encontrado: tenta o próximo formato, como CSPX -> CSPX.L.
      if (erro?.status === 404 || erro?.code === "QUOTE_NOT_FOUND") continue;
      throw erro;
    }
  }

  throw ultimoErro || new Error(`Nenhuma cotação válida encontrada para ${ativo?.t || "o ativo"}.`);
}

async function buscarLoteBrapi(tickers) {
  const parametros = new URLSearchParams({ symbols: tickers.join(",") });
  const resposta = await fetch(`${BRAPI_PROXY_URL}?${parametros.toString()}`, {
    headers: { Accept: "application/json" },
    cache: "no-store"
  });

  let dados = null;
  try {
    dados = await resposta.json();
  } catch (_) {
    // Mantemos o tratamento abaixo para respostas sem JSON.
  }

  if (!resposta.ok) {
    const detalhe = dados?.message || dados?.error || `Proxy BRAPI respondeu HTTP ${resposta.status}.`;
    const erro = new Error(detalhe);
    erro.status = resposta.status;
    erro.code = dados?.code || "";
    throw erro;
  }

  return Array.isArray(dados?.results) ? dados.results : [];
}

function carregarStatusCotacoes() {
  let ultimaVerificacao = "";

  try {
    // Remove o token antigo que a v1.9.7 guardava no navegador.
    armazenamentoCervi.removeItem("planner-brapi-token");
    ultimaVerificacao = armazenamentoCervi.getItem(QUOTES_STATUS_KEY) || "";
  } catch (erro) {
    console.warn("Não foi possível ler o status das cotações.", erro);
  }

  quotesStatusTime.textContent = formatarDataHoraCotacoes(ultimaVerificacao);

  if (ultimaVerificacao) {
    quotesStatusPanel.classList.add("is-success");
    quotesStatusIcon.textContent = "✓";
    quotesStatusTitle.textContent = "Cotações atualizadas";
    quotesStatusText.textContent = "A última consulta usou as funções seguras do Netlify para B3, EUA e ETFs internacionais/UCITS.";
  } else {
    quotesStatusTitle.textContent = "Cotações seguras via Netlify";
    quotesStatusText.textContent = "O Planner consulta BRAPI e Finnhub pelo backend do Netlify, sem expor tokens no navegador.";
  }
}

async function listaB3(){
  const resposta=await fetch("https://brapi.dev/api/quote/list",{signal:AbortSignal.timeout(10000)});
  if(!resposta.ok)throw Error("Lista B3 indisponível");
  const {stocks}=await resposta.json();
  return new Map(stocks.filter(x=>Number.isFinite(x.close)&&x.close>0).map(x=>[x.stock,x.close]));
}

function reservasBTC(){
  return ativos.filter(a=>a.q>0&&a.c==="Reserva de valor"&&a.m==="BRL"&&["BTC","BITCOIN"].includes(a.t));
}
async function atualizarCotacoes() {
  if (!btnAtualizarCotacoes || btnAtualizarCotacoes.disabled) return;

  const consultaFX=atualizarFX();
  const ativosB3 = ativosElegiveisBrapi();
  const ativosInternacionais = ativosElegiveisFinnhub();
  const reservas=reservasBTC();
  if (!ativosB3.length && !ativosInternacionais.length && !reservas.length) {
    quotesStatusPanel.classList.remove("is-success", "is-loading", "is-error");
    quotesStatusIcon.textContent = "i";
    quotesStatusTitle.textContent = "Nenhum ativo elegível para atualizar";
    quotesStatusText.textContent = "Cadastre ativos da B3 em Real ou Stocks/ETFs internacionais em Dólar.";
    mostrarToast("Nenhum ativo elegível encontrado na carteira.");
    return;
  }

  btnAtualizarCotacoes.disabled = true;
  btnAtualizarCotacoes.classList.add("is-loading");
  btnAtualizarCotacoes.textContent = "Atualizando...";
  quotesStatusPanel.classList.remove("is-success", "is-error");
  quotesStatusPanel.classList.add("is-loading");
  quotesStatusIcon.textContent = "↻";
  quotesStatusTitle.textContent = "Atualizando cotações";
  quotesStatusText.textContent = `Consultando ${ativosB3.length} ativo(s) da B3 e ${ativosInternacionais.length} ativo(s) internacional(is)...`;
  quotesStatusTime.textContent = "Em andamento";

  for(const a of [...ativosB3,...ativosInternacionais,...reservas])a.cotPendente=true;
  const precoBTC=reservas.length?mercadoWM("btc","BTC-BRL").catch(()=>null):null;
  let atualizadosB3 = 0;
  let atualizadosInternacionais = 0;
  const falhas = [];
  const naoEncontrados = [];
  const ambiguos = [];

  if (ativosB3.length) {
    const precos=await listaB3().catch(()=>new Map());
    for (const ativo of ativosB3) {
      const codigo=ativo.tickerMercado||ativo.t;
      if(precos.has(codigo)){
        ativo.cot=precos.get(codigo);
        ativo.fonteCot="brapi • consulta "+new Date().toISOString();
        ativo.cotPendente=false;
        atualizadosB3++;
        continue;
      }
      try {
        let cotacaoB3;
        try { cotacaoB3 = await buscarCotacaoBrapiAtivo(ativo); }
        catch (erro) {
          if (!/^[A-Z0-9]{4}\d{1,2}$/.test(ativo.tickerMercado || ativo.t)) throw erro;
        }
        if (!cotacaoB3 && /^[A-Z0-9]{4}\d{1,2}$/.test(ativo.tickerMercado || ativo.t)) {
          const symbol=ativo.tickerMercado || ativo.t;
          cotacaoB3={symbol,price:(await mercadoWM("br",symbol)).valor};
        }
        if (cotacaoB3?.ambiguous) {
          const escolhido = await escolherTickerB3(ativo, cotacaoB3.candidates);
          if (escolhido) {
            const escolhidoCotacao = await buscarCotacaoBrapiAtivo({ ...ativo, tickerMercado: escolhido });
            if (escolhidoCotacao && Number.isFinite(escolhidoCotacao.price) && escolhidoCotacao.price > 0) {
              ativo.tickerMercado = escolhido;
              ativo.t = escolhido;
              ativo.cotPendente=false; ativo.cot = escolhidoCotacao.price;
              atualizadosB3 += 1;
            } else {
              naoEncontrados.push(escolhido);
            }
          } else {
            ambiguos.push(`${ativo.t} → ${cotacaoB3.candidates.join(" / ")}`);
          }
        } else if (cotacaoB3 && Number.isFinite(cotacaoB3.price) && cotacaoB3.price > 0) {
          ativo.cotPendente=false; ativo.cot = cotacaoB3.price;
          ativo.tickerMercado = cotacaoB3.symbol;
          atualizadosB3 += 1;
        } else {
          naoEncontrados.push(ativo.t);
        }
      } catch (erro) {
        console.error(`Falha na BRAPI para ${ativo.t}:`, erro);
        const detalhe = erro?.code === "BRAPI_TOKEN_MISSING" ? "BRAPI_TOKEN não configurado" : `BRAPI: ${erro?.message || "falha na consulta"}`;
        if (!falhas.includes(detalhe)) falhas.push(detalhe);
      }
    }
  }

  if (ativosInternacionais.length && location.protocol==="file:") {
    falhas.push("Exterior requer o servidor local");
  } else if (ativosInternacionais.length) {
    for (const ativo of ativosInternacionais) {
      try {
        const ric=Patrimonio.lse(ativo);
        let dados;
        if (ric) dados={price:(await mercadoWM("lse",ric)).valor};
        else {
          if (!/^[A-Z]{1,6}$/.test(ativo.t)) throw Error("Confirme a bolsa e a moeda");
          try { dados=await buscarCotacaoFinnhubAtivo(ativo); }
          catch { dados={price:(await mercadoWM("us",ativo.t)).valor}; }
        }
        const novoPreco = numeroSeguro(dados?.price ?? dados?.c, NaN);
        if (Number.isFinite(novoPreco) && novoPreco > 0) {
          ativo.cotPendente=false; ativo.cot = novoPreco;
          ativo.fonteCot="Consulta USD "+new Date().toISOString();
          atualizadosInternacionais += 1;
        } else naoEncontrados.push(ativo.t);
      } catch (erro) {
        console.error(`Falha na Finnhub para ${ativo.t}:`, erro);
        const detalhe = erro?.code === "FINNHUB_TOKEN_MISSING" ? "FINNHUB_TOKEN não configurado" : `Finnhub: ${erro?.message || "falha na consulta"}`;
        falhas.push(ativo.t + " · " + (Patrimonio.lse(ativo)?"Londres sem preço em USD":detalhe));
      }
    }
  }

  const [btc]=await Promise.all([precoBTC,consultaFX]);
  let atualizadosBTC=0;
  for(const a of reservas){
    if(!btc){falhas.push("BTC sem cotação recente");continue}
    a.cot=btc.valor;
    a.cotPendente=false;
    a.fonteCot=btc.fonte+" · "+formatarData(btc.data);
    atualizadosBTC++;
  }
  apresentarTotal();
  const totalAtualizados = atualizadosB3 + atualizadosInternacionais + atualizadosBTC;
  if (totalAtualizados > 0) {
    const agora = new Date().toISOString();
    armazenamentoCervi.setItem(QUOTES_STATUS_KEY, agora);
    if([...ativosB3,...ativosInternacionais,...reservas].every(a=>ativos.includes(a))){
      serieMercado=registrarMercado(serieMercado,ativos,diaBrasil(),taxaReferencia(cambioWM,falhaFX,diaBrasil()));
      armazenamentoCervi.setItem("planner-serie-v1",JSON.stringify(serieMercado));
    }
    atualizar();
    quotesStatusPanel.classList.remove("is-loading", "is-error");
    quotesStatusPanel.classList.add("is-success");
    quotesStatusIcon.textContent = "✓";
    quotesStatusTitle.textContent = `${totalAtualizados} de ${ativosB3.length + ativosInternacionais.length + reservas.length} ${totalAtualizados === 1 ? "cotação atualizada" : "cotações atualizadas"}`;
    const partes = [`Brasil: ${atualizadosB3}`, `Internacional: ${atualizadosInternacionais}`];
    if(reservas.length)partes.push("BTC: "+atualizadosBTC);
    partes.push(falhaFX?"Dólar: última cotação preservada":cambioWM?"Dólar: "+formatarData(cambioWM.data)+" · "+cambioWM.fonte:"Dólar: indisponível");
    if (naoEncontrados.length) partes.push(`sem cotação: ${naoEncontrados.join(", ")}`);
    if (ambiguos.length) partes.push(`escolha o ticker: ${ambiguos.join("; ")}`);
    if (falhas.length) partes.push(`falhas em ${falhas.length} consulta(s) • preços anteriores sinalizados`);
    quotesStatusText.textContent = partes.join(" · ");
    quotesStatusTime.textContent = formatarDataHoraCotacoes(agora);
    mostrarToast(`${totalAtualizados} cotações atualizadas.`);
  } else {
    atualizar();
    quotesStatusPanel.classList.remove("is-loading", "is-success");
    quotesStatusPanel.classList.add("is-error");
    quotesStatusIcon.textContent = "!";
    quotesStatusTitle.textContent = "Não foi possível atualizar as cotações";
    quotesStatusText.textContent = `${falhas.join("; ") || "Nenhuma cotação válida foi retornada."} Os preços anteriores foram preservados.`;
    quotesStatusTime.textContent = "Falha na atualização";
    mostrarToast("Falha ao atualizar cotações. Os valores anteriores foram preservados.", true);
  }

  btnAtualizarCotacoes.disabled = false;
  btnAtualizarCotacoes.classList.remove("is-loading");
  btnAtualizarCotacoes.textContent = "↻ Atualizar cotações";
}


function ultimaCotacaoAindaRecente() {
  try {
    const ultima = armazenamentoCervi.getItem(QUOTES_STATUS_KEY);
    if (!ultima) return false;
    const tempo = new Date(ultima).getTime();
    return Number.isFinite(tempo) && (Date.now() - tempo) < BRAPI_AUTO_FRESHNESS_MS;
  } catch (_) {
    return false;
  }
}

async function atualizarCotacoesAutomaticamente({ forcar = false } = {}) {
  if (atualizacaoAutomaticaEmAndamento || document.hidden) return;

  const ativosB3 = ativosElegiveisBrapi();
  const ativosInternacionais = ativosElegiveisFinnhub();
  if (!ativosB3.length && !ativosInternacionais.length && !reservasBTC().length) return;

  if (!forcar && ultimaCotacaoAindaRecente()) return;

  atualizacaoAutomaticaEmAndamento = true;
  try {
    await atualizarCotacoes();
  } finally {
    atualizacaoAutomaticaEmAndamento = false;
  }
}

function iniciarAtualizacaoAutomaticaCotacoes() {
  // Executa logo após a interface carregar.
  window.setTimeout(() => atualizarCotacoesAutomaticamente(), 500);

  // Enquanto o Planner permanecer aberto, verifica novamente a cada 15 minutos.
  window.setInterval(() => {
    if(!document.hidden) atualizarFX();
    atualizarCotacoesAutomaticamente({ forcar: true });
  }, BRAPI_AUTO_INTERVAL_MS);

  // Ao voltar para uma aba que ficou em segundo plano, verifica se os preços ficaram antigos.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) { atualizarFX(); atualizarCotacoesAutomaticamente(); }
  });
}

document.getElementById("btnAdicionar").addEventListener("click", abrirModalNovoAtivo);
document.getElementById("btnCancelar").addEventListener("click", fecharModalCadastro);
document.getElementById("btnFecharModal").addEventListener("click", fecharModalCadastro);
document.getElementById("btnCancelarExclusao").addEventListener("click", fecharModalExclusao);
document.getElementById("btnExportar").addEventListener("click", exportarBackup);
document.getElementById("btnImportar").addEventListener("click", () => arquivoImportacao.click());
btnAtualizarCotacoes.addEventListener("click", atualizarCotacoes);
btnConfigurarBrapi?.addEventListener("click", configurarBrapi);
document.getElementById("btnConfirmarImportacao").addEventListener("click", confirmarImportacao);
document.getElementById("btnCancelarImportacao").addEventListener("click", cancelarImportacao);


menuViewLinks.forEach((link) => {
  link.addEventListener("click", (evento) => {
    evento.preventDefault();
    abrirView(link.dataset.view);
    history.replaceState(null, "", link.getAttribute("href"));
  });
});

menuScrollLinks.forEach((link) => {
  link.addEventListener("click", (evento) => {
    evento.preventDefault();
    abrirView("dashboard");
    history.replaceState(null,"","#dashboard");
    document.getElementById(link.dataset.scroll)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

document.querySelectorAll('.menu a[aria-disabled="true"]').forEach((link) => {
  link.addEventListener("click", (evento) => {
    evento.preventDefault();
    mostrarToast("Este módulo será liberado em uma próxima atualização.");
  });
});

metaRendaMensal.addEventListener("change", salvarConfiguracoesRenda);
aporteMensal.addEventListener("change", salvarConfiguracoesRenda);
for (const id of ["retornoAnualSim", "dyFuturoSim", "modoRendaSim"]) {
  document.getElementById(id)?.addEventListener("change", salvarConfiguracoesRenda);
}
for (const id of ["aporteMensal", "retornoAnualSim", "dyFuturoSim", "metaRendaMensal"]) {
  document.getElementById(id)?.addEventListener("input", () => {
    const campo = document.getElementById(id);
    if (!campo.validity.valid) return;
    const config = { ...passiveSettings,
      aporteMensal: Math.max(0, numeroSeguro(aporteMensal.value)),
      metaMensal: Math.max(0, numeroSeguro(metaRendaMensal.value)),
      retornoAnual: lerTaxaSimulacao("retornoAnualSim", passiveSettings.retornoAnual ?? 12, -50, 100),
      modoRenda: document.getElementById("modoRendaSim")?.value || "personalizado",
    dyFuturo: lerTaxaSimulacao("dyFuturoSim", DY_FUTURO_PADRAO, 0, 30) };
    atualizarCenarioRenda(consolidarRendaPassiva(obterDadosRendaPassiva(), cambioWM?.valor), config);
  });
}
periodoProjecao.addEventListener("change", atualizarRendaPassiva);

btnTema.addEventListener("click", () => {
  const temaAtual = document.documentElement.dataset.theme;
  aplicarTema(temaAtual === "dark" ? "light" : "dark");
});

categoria.addEventListener("change", ajustarMoedaPeloTipo);
buscaAtivo.addEventListener("input", atualizar);
filtroCategoria.addEventListener("change", atualizar);
categoryQuickFilters?.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-category-filter]");
  if (!botao) return;
  filtroCategoria.value = botao.dataset.categoryFilter || "Todos";
  atualizar();
});
somenteFavoritos.addEventListener("change", atualizar);
arquivoImportacao.addEventListener("change", prepararImportacao);

document.querySelectorAll(".sort-button").forEach((botao) => {
  botao.addEventListener("click", () => alternarOrdenacao(botao.dataset.sort));
});

tabela.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-action]");

  if (botao) {
    evento.stopPropagation();
    const { action, id } = botao.dataset;

    if (action === "favorito") {
      alternarFavorito(id);
    } else if (action === "detalhes") {
      abrirDrawerAtivo(id);
    }
    return;
  }

  const linha = evento.target.closest("tr[data-id]");
  if (linha) abrirDrawerAtivo(linha.dataset.id);
});

tabela.addEventListener("keydown", (evento) => {
  if (evento.key !== "Enter" && evento.key !== " ") return;
  const linha = evento.target.closest("tr[data-id]");
  if (!linha) return;
  evento.preventDefault();
  abrirDrawerAtivo(linha.dataset.id);
});



summaryCurrencyButtons.forEach((botao) => {
  botao.addEventListener("click", () => {
    moedaResumo = botao.dataset.summaryCurrency === "USD" ? "USD" : "BRL";
    armazenamentoCervi.setItem(SUMMARY_CURRENCY_KEY, moedaResumo);
    atualizar();
  });
});

btnFecharDrawer.addEventListener("click", fecharDrawerAtivo);
assetDrawerBackdrop.addEventListener("click", fecharDrawerAtivo);

btnDrawerEditar.addEventListener("click", () => {
  const id = ativoNoDrawerId;
  fecharDrawerAtivo();
  if (id) abrirModalEdicao(id);
});

document.getElementById("encerrarPosicao").onclick=()=>{
  const a=ativos.find(item=>item.id===ativoNoDrawerId);
  if(!a||!(a.q>0)||!window.confirm("Confirmar venda integral de "+a.t+"? O histórico será mantido. Data e valor da venda ficarão pendentes no IR."))return;
  a.saldoAntesEncerramento=a.q;
  a.q=0;
  a.pendenciaSaldo=0;
  a.revisao="Venda integral confirmada • data e valor pendentes";
  fecharDrawerAtivo();
  atualizar();
};
btnDrawerExcluir.addEventListener("click", () => {
  const id = ativoNoDrawerId;
  fecharDrawerAtivo();
  if (id) solicitarExclusao(id);
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && assetDrawer.classList.contains("open")) {
    fecharDrawerAtivo();
  }
});

btnNovaMovimentacao.addEventListener("click", () => abrirModalMovimentacao());
document.getElementById("btnFecharMovimentacao").addEventListener("click", fecharModalMovimentacao);
document.getElementById("btnCancelarMovimentacao").addEventListener("click", fecharModalMovimentacao);
movTipo.addEventListener("change", atualizarCamposMovimentacao);
movAtivo.addEventListener("change", () => {
  const ativo = ativos.find((item) => item.id === movAtivo.value);
  if (ativo && !movCorretora.value) movCorretora.value = ativo.corretora || "";
  atualizarPreviewMovimentacao();
});
movQuantidade.addEventListener("input", atualizarPreviewMovimentacao);
movPreco.addEventListener("input", atualizarPreviewMovimentacao);
buscaMovimentacao.addEventListener("input", atualizarMovimentacoes);
filtroTipoMovimentacao.addEventListener("change", atualizarMovimentacoes);
movementCurrencyButtons.forEach((botao) => {
  botao.addEventListener("click", () => {
    moedaMovimentacoes = botao.dataset.movementCurrency === "USD" ? "USD" : "BRL";
    armazenamentoCervi.setItem(MOVEMENT_CURRENCY_KEY, moedaMovimentacoes);
    atualizarMovimentacoes();
  });
});

tabelaMovimentacoes.addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-delete-movement]");
  if (!botao) return;
  excluirMovimentacao(botao.dataset.assetId, botao.dataset.deleteMovement);
});

document.getElementById("btnDrawerComprar").addEventListener("click", () => {
  const id = ativoNoDrawerId;
  fecharDrawerAtivo();
  if (id) abrirModalMovimentacao(id, true, true);
});

btnDrawerMovimentacao.addEventListener("click", () => {
  const id = ativoNoDrawerId;
  fecharDrawerAtivo();
  if (id) abrirModalMovimentacao(id);
});

formMovimentacao.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const ativo = ativos.find((item) => item.id === movAtivo.value);
  if (!ativo) {
    mostrarToast("Selecione um ativo válido.", "error");
    return;
  }

  const tipo = movTipo.value;
  const qtd = tipo === "rendimento" ? 0 : numeroSeguro(movQuantidade.value);
  const preco = numeroSeguro(movPreco.value);

  if (!movData.value || preco <= 0 || (tipo !== "rendimento" && qtd <= 0)) {
    mostrarToast("Preencha os dados da movimentação com valores válidos.", "error");
    return;
  }

  if (tipo === "venda" && qtd > numeroSeguro(ativo.q)) {
    mostrarToast(`A venda excede a posição atual de ${ativo.q.toLocaleString("pt-BR",{maximumFractionDigits:8})} ${ativo.t}.`, "error");
    return;
  }

  const movimentacao = {
    id: criarId(),
    tipo,
    data: validarData(movData.value),
    q: qtd,
    preco,
    corretora: movCorretora.value.trim(),
    natureza:tipo==="rendimento"?document.getElementById("naturezaCredito").value:"",
    observacao: movObservacao.value.trim()
  };

  if (tipo === "compra") {
    const qtdAnterior = numeroSeguro(ativo.q);
    const qtdNova = qtdAnterior + qtd;
    ativo.p = qtdNova > 0 && (qtdAnterior === 0 || ativo.p > 0) ? ((qtdAnterior * numeroSeguro(ativo.p)) + (qtd * preco)) / qtdNova : 0;
    ativo.q = qtdNova;
  } else if (tipo === "venda") {
    ativo.q = Math.max(0, numeroSeguro(ativo.q) - qtd);
  }

  ativo.corretora = movimentacao.corretora || ativo.corretora;
  ativo.data = movimentacao.data || ativo.data;
  ativo.movimentacoes = [...(ativo.movimentacoes || []), movimentacao];
  const voltar = modalMovimentacao.dataset.voltarDrawer;
  modalMovimentacao.close();
  atualizar();
  if (voltar) abrirDrawerAtivo(voltar);
  mostrarToast(`${rotuloTipoMovimentacao(tipo)} de ${ativo.t} registrada.`);
});

formAtivo.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  let tickerNormalizado = ticker.value.trim().toUpperCase();
  const existentesExatos = !ativoEmEdicaoId ? ativos.filter(a=>a.m===moeda.value && codigosBuscaAtivo(a).includes(tickerNormalizado)) : [];
  if (existentesExatos.length>1) {
    mostrarToast("Há mais de uma posição para este ticker. Selecione o ativo nos detalhes da carteira.","error");
    return;
  }
  if (existentesExatos.length===1) {
    if (existentesExatos[0].c!==categoria.value) {
      mostrarToast("Confira a categoria do ativo já cadastrado.","error");
      return;
    }
    tickerNormalizado=existentesExatos[0].t;
  }
  const quantidadeInformada = numeroSeguro(quantidade.value);
  const precoInformado = numeroSeguro(precoMedio.value);
  const cotacaoInformada = numeroSeguro(cotacao.value);
  const dadosBase = {
    id: ativoEmEdicaoId || criarId(),
    t: tickerNormalizado,
    fonteCot:categoria.value==="Reserva de valor"?"Cotação manual":"",
    idFiscal:document.getElementById("idFiscal").value.trim(),
    tickerMercado: "",
    c: categoria.value,
    m: moeda.value,
    q: quantidadeInformada,
    p: precoInformado,
    cot: cotacaoInformada,
    dy: numeroSeguro(dividendYield.value),
    data: validarData(dataCompra.value),
    corretora: corretora.value.trim(),
    favorito: favorito.checked
  };

  if (!dadosBase.t || dadosBase.q <= 0 || dadosBase.p < 0 || dadosBase.cot < 0 || dadosBase.dy < 0) {
    alert("Preencha todos os campos obrigatórios com valores válidos.");
    return;
  }

  const categoriasB3 = new Set(["Ação", "FII", "ETF Brasil", "BDR"]);
  const precisaResolverTicker =
    !ativoEmEdicaoId &&
    !existentesExatos.length &&
    dadosBase.m === "BRL" &&
    categoriasB3.has(dadosBase.c) &&
    !/\d/.test(dadosBase.t);

  if (precisaResolverTicker) {
    const btnSalvar = document.getElementById("btnSalvar");
    const textoAnterior = btnSalvar.textContent;
    btnSalvar.disabled = true;
    btnSalvar.textContent = "Identificando ticker...";

    try {
      const resultado = await buscarCotacaoBrapiAtivo(dadosBase);
      let escolhido = null;

      if (resultado?.ambiguous) {
        escolhido = await escolherTickerB3(dadosBase, resultado.candidates);
        if (!escolhido) {
          btnSalvar.disabled = false;
          btnSalvar.textContent = textoAnterior;
          mostrarToast("Escolha uma classe para concluir o cadastro.", "error");
          return;
        }
      } else if (resultado?.symbol) {
        escolhido = resultado.symbol;
      }

      if (escolhido) {
        dadosBase.t = escolhido;
        dadosBase.tickerMercado = escolhido;
        ticker.value = escolhido;
        if (dadosBase.cot <= 0) {
          const cotacaoEscolhida = resultado?.symbol === escolhido
            ? resultado
            : await buscarCotacaoBrapiAtivo({ ...dadosBase, t: escolhido, tickerMercado: escolhido });
          if (cotacaoEscolhida?.price > 0) dadosBase.cot = cotacaoEscolhida.price;
        }
      } else {
        mostrarToast(`Não foi possível identificar automaticamente ${dadosBase.t}.`, "error");
        btnSalvar.disabled = false;
        btnSalvar.textContent = textoAnterior;
        return;
      }
    } catch (erro) {
      console.error("Falha ao identificar ticker no cadastro:", erro);
      mostrarToast(`Não foi possível validar ${dadosBase.t} na B3.`, "error");
      btnSalvar.disabled = false;
      btnSalvar.textContent = textoAnterior;
      return;
    }

    btnSalvar.disabled = false;
    btnSalvar.textContent = textoAnterior;
  }

  let mensagem = "";

  if (ativoEmEdicaoId) {
    const indice = ativos.findIndex((ativo) => ativo.id === ativoEmEdicaoId);
    if (indice >= 0) {
      const atual = ativos[indice];
      ativos[indice] = {
        ...atual,
        ...dadosBase,
        fonteCot:dadosBase.cot===atual.cot?atual.fonteCot:dadosBase.fonteCot,
        pendenciaSaldo:0,
        tickerMercado: dadosBase.tickerMercado || atual.tickerMercado || "",
        cot: dadosBase.cot > 0 ? dadosBase.cot : atual.cot,
        movimentacoes: [...(atual.movimentacoes || [])],
        eventosFonte:atual.t===dadosBase.t?atual.eventosFonte:[],
        ajustes: atual.t===dadosBase.t?atual.ajustes:[],
        cotPendente: atual.cotPendente && dadosBase.cot===atual.cot,
        baseProventos: atual.t === dadosBase.t ? atual.baseProventos : null,
        dividendosImportados: atual.t === dadosBase.t ? [...(atual.dividendosImportados || [])] : []
      };
      mensagem = `${dadosBase.t} foi atualizado.`;
    }
  } else {
    const existente = ativos.find((ativo) =>
      (ativo.t === dadosBase.t || ativo.tickerMercado === dadosBase.t) && ativo.m === dadosBase.m
    );

    if(existente&&!(dadosBase.p>0)){
      mostrarToast("Informe o preço por unidade da nova compra.","error");
      return;
    }
    if(existente&&existente.c!==dadosBase.c){
      mostrarToast("Esse ticker já existe em outra categoria.","error");
      return;
    }
    const novaMovimentacao = {
      id: criarId(),
      tipo: "compra",
      data: dadosBase.data,
      q: dadosBase.q,
      preco: dadosBase.p,
      corretora: dadosBase.corretora
    };

    if (existente) {
      const quantidadeAnterior = numeroSeguro(existente.q);
      const custoAnterior = quantidadeAnterior * numeroSeguro(existente.p);
      const custoNovaCompra = dadosBase.q * dadosBase.p;
      const quantidadeTotal = quantidadeAnterior + dadosBase.q;

      existente.q = quantidadeTotal;
      existente.p = dadosBase.p>0 && (!quantidadeAnterior || existente.p>0) ? (custoAnterior + custoNovaCompra) / quantidadeTotal : 0;
      existente.cot = dadosBase.cot > 0 ? dadosBase.cot : existente.cot;
      existente.dy = dadosBase.dy > 0 ? dadosBase.dy : existente.dy;
      existente.data = dadosBase.data || existente.data;
      existente.corretora = dadosBase.corretora || existente.corretora;
      existente.favorito = existente.favorito || dadosBase.favorito;
      existente.idFiscal ||= dadosBase.idFiscal;
      existente.c = dadosBase.c || existente.c;
      existente.tickerMercado = dadosBase.tickerMercado || existente.tickerMercado || dadosBase.t;
      existente.movimentacoes = [...(existente.movimentacoes || []), novaMovimentacao];

      mensagem = `${dadosBase.t}: compra consolidada. Nova quantidade ${quantidadeTotal} e preço médio ${formatarMoeda(existente.p, existente.m)}.`;
    } else {
      const novoAtivo = {
        ...dadosBase,
        tickerMercado: dadosBase.tickerMercado || dadosBase.t,
        cot: dadosBase.cot,
        movimentacoes: dadosBase.c==="Reserva de valor"&&!dadosBase.data ? [] : [novaMovimentacao],
        dividendosImportados: []
      };
      ativos.push(novoAtivo);
      mensagem = `${dadosBase.t} foi adicionado à carteira.`;
    }
  }

  modal.close();
  atualizar();
  mostrarToast(mensagem);
});

btnAtualizarDividendos?.addEventListener("click", atualizarDividendosAutomaticos);

document.getElementById("btnConfirmarExclusao").addEventListener("click", () => {
  if (!ativoParaExcluirId) return;

  const ativo = ativos.find((item) => item.id === ativoParaExcluirId);
  ativos = ativos.filter((item) => item.id !== ativoParaExcluirId);
  fecharModalExclusao();
  atualizar();
  mostrarToast(`${ativo?.t || "Ativo"} foi excluído.`);
});

modal.addEventListener("close", limparFormulario);
modalExcluir.addEventListener("close", () => {
  ativoParaExcluirId = null;
});
modalImportacao.addEventListener("close", () => {
  dadosImportacaoPendentes = null;
});

const campoWM=id=>document.getElementById(id);
const dinheiroWM=(v,m="BRL")=>v==null?"—":formatarMoeda(v,m);
const paletaWM=["#27aa82","#e5b54a","#6097d2","#a18cd5","#de8061","#65c3c8","#98ae66"];
let cambioWM=null, falhaFX=false, mesWM="", pedindoFX;
cambioWM=lerCambioSalvoFX();
const META_CLASSE_KEY="planner-metas-classe-v1";
const classesComOutros=[...CLASSES_PAINEL,["Outros","classe:Outros"]];
function normalizarMetasClasse(salvas){
  const resultado={};
  if(!salvas||typeof salvas!=="object")return resultado;
  const valida=v=>Number.isFinite(v)&&v>=0&&v<=100;
  for(const [nome] of classesComOutros){
    if(valida(salvas[nome]))resultado[nome]=salvas[nome];
  }
  if(!Object.hasOwn(resultado,"ETFs Internacionais")&&(valida(salvas.Europa)||valida(salvas["ETFs exterior"]))){
    const centavos=[salvas.Europa,salvas["ETFs exterior"]].filter(valida).reduce((s,v)=>s+Math.round(v*100),0);
    if(centavos<=10000)resultado["ETFs Internacionais"]=centavos/100;
  }
  return resultado;
}
let metasClasse={};
try{metasClasse=normalizarMetasClasse(JSON.parse(armazenamentoCervi.getItem(META_CLASSE_KEY)||"{}"))}catch{}
function calcularClassesPainel(lista,fx){
  const mapa=new Map(classesComOutros.map(([nome])=>[nome,{br:0,usd:0,n:0,sem:0}]));
  for(const a of lista.filter(a=>a.q>0)){
    const g=mapa.get(classePainel(a));g.n++;
    if(!(a.cot>0)){g.sem++;continue}
    g[a.m==="USD"?"usd":"br"]+=a.q*a.cot;
  }
  return mapa;
}
// Só altera a divisão visual do Dashboard. A moeda dos ativos, o IR,
 // os movimentos e o patrimônio consolidado continuam na base original.
function dividirMoedasPainel(lista,fx){
  const mapa=calcularClassesPainel(lista,fx),btc=mapa.get("Bitcoin");
  const cotacao=Number.isFinite(fx)&&fx>0?fx:null,btcReal=btc.br;
  const pendente=btcReal>0&&!cotacao;
  btc.br=0;
  if(cotacao)btc.usd+=btcReal/cotacao;
  const totais=[...mapa.values()].reduce((s,g)=>({br:s.br+g.br,usd:s.usd+g.usd}),{br:0,usd:0});
  return {mapa,...totais,temBTC:btc.n>0,pendente,btcReal};
}
function valorClassePainel(g,fx){
  if(g.sem===g.n&&g.n)return "Sem cotação";
  const real=dinheiroWM(g.valor);
  if(!["Stocks","ETFs Internacionais","Bitcoin","REITs"].includes(g.nome))return real;
  const taxa=Number.isFinite(fx)&&fx>0?fx:null;
  const usd=taxa?g.usd+g.br/taxa:g.br>0?null:g.usd;
  return real+" ("+(usd===null?"USD · câmbio pendente":dinheiroWM(usd,"USD"))+")";
}
function navegarPainel(view){
  abrirView(view);history.replaceState(null,"","#"+view);
}
function roscaPainel(dados,total,moeda){
  let acumulado=0;
  const segmentos=total>0?dados.filter(g=>g.valor>0).map(g=>{const inicio=acumulado;acumulado+=g.valor/total*100;return g.cor+" "+inicio+"% "+Math.min(100,acumulado)+"%"}):[];
  return `<div class="allocation-chart rosca-painel" role="img" aria-label="Distribuição do valor de mercado" style="--chart-background:${segmentos.length?"conic-gradient("+segmentos.join(",")+")":"conic-gradient(var(--line) 0 100%)"}"><div class="allocation-center"><strong>${dinheiroWM(total,moeda)}</strong><span>Valor de mercado</span></div></div>`;
}
function apresentarClassesPainel(r,fx,parcial){
  const mapa=calcularClassesPainel(ativos,fx);
  const comMetas=Object.keys(metasClasse).length>0;
  const grupos=classesComOutros.map(([nome,filtro],i)=>{
    const g=mapa.get(nome), valor=g.usd&&!fx?null:g.br+g.usd*(fx||0);
    return {nome,filtro,...g,valor,peso:r.total>0&&valor!==null?100*valor/r.total:null,meta:metasClasse[nome]||0,cor:coresClasses[i]};
  });
  campoWM("barraGlobal").innerHTML=grupos.filter(g=>g.peso>0).map(g=>`<span style="background:${g.cor};width:${g.peso}%"></span>`).join("");
  const exibidos=grupos.filter(g=>g.n||g.meta);
  campoWM("graficoGlobal").innerHTML=roscaPainel(grupos,r.total,"BRL");
  campoWM("gruposGlobal").innerHTML=exibidos.length?exibidos.map(g=>`<button type="button" class="painel-classe" data-painel-filtro="${escaparHtml(g.filtro)}"><span><i style="background:${g.cor}"></i>${escaparHtml(g.nome)}<small>${valorClassePainel(g,fx)} · ${g.n} ativo(s)</small></span><b>${g.peso===null?"—":formatarPercentual(g.peso)}</b><span class="painel-meta-valor">${comMetas?formatarPercentual(g.meta):"—"}${comMetas&&!parcial&&g.peso!==null?`<small>${g.peso-g.meta>0?"+":""}${(g.peso-g.meta).toFixed(2).replace(".",",")} p.p.</small>`:""}</span></button>`).join(""):"<p>Cadastre ativos ou defina metas para acompanhar sua distribuição.</p>";

}
function calcularProventosPainel(lista,hoje){
  const ano=hoje.slice(0,4),mes=hoje.slice(0,7),tri=Math.floor((Number(hoje.slice(5,7))-1)/3);
  const resumo={BRL:{mes:null,tri:null,ano:null},USD:{mes:null,tri:null,ano:null}}, series={BRL:new Map(),USD:new Map()};
  for(const a of lista){
    const moeda=a.m==="USD"?"USD":"BRL";
    for(const m of a.movimentacoes||[]){
      if(m.tipo!=="rendimento"||!/^\d{4}-\d{2}-\d{2}$/.test(m.data||"")||m.data>hoje||!Number.isFinite(m.preco))continue;
      const y=Number(m.data.slice(0,4)),q=Math.floor((Number(m.data.slice(5,7))-1)/3);
      if(q<0||q>3)continue;
      const cent=Math.round(m.preco*100), chave=y*4+q, mapa=series[moeda];
      mapa.set(chave,(mapa.get(chave)||0)+cent);
      if(m.data.startsWith(ano)){
        resumo[moeda].ano=(resumo[moeda].ano||0)+cent;
        if(q===tri)resumo[moeda].tri=(resumo[moeda].tri||0)+cent;
        if(m.data.startsWith(mes))resumo[moeda].mes=(resumo[moeda].mes||0)+cent;
      }
    }
  }
  return {resumo,series,atual:Number(ano)*4+tri};
}
// A referência antiga (16 campos) continua válida. Novos anos são armazenados
// no mesmo campo de backup; TRI identifica valores recebidos informados por trimestre.
function lerHistoricoReferencias(texto){
  const calendario=new Map(),relatorio=new Map(),estimado=new Map();
  if(!texto)return {calendario,relatorio,estimado};
  if(typeof texto!=="string")throw Error("Histórico inválido.");
  const itens=texto.trim().split(/[;\s]+/);
  if(itens.length===1&&!itens[0])return {calendario,relatorio,estimado};
  for(let i=0;i<itens.length;){
    const est=itens[i]==="EST",tri=itens[i]==="TRI"||est,n=tri?6:16,partes=itens.slice(i,i+n);i+=n;
    if(partes.length!==n)throw Error("Confira os campos de cada ano.");
    if(tri){
      const ano=Number(partes[1]);
      if(!/^20\d\d$/.test(partes[1])||partes.slice(2).some(v=>v!=="-"&&!/^\d{1,10}([,.]\d{1,2})?$/.test(v)))throw Error("Trimestres inválidos.");
      const valores=partes.slice(2).map(v=>v==="-"?null:Math.round(Number(v.replace(",","."))*100));
      const mapa=est?estimado:relatorio;
      if(mapa.has(ano)||valores.every(v=>v===null))throw Error("Ano trimestral duplicado ou sem valores.");
      mapa.set(ano,{ano,valores,linha:partes.join(";")});
    }else{
      const r=lerReferencia(partes.join(";"));
      if(calendario.has(r.ano))throw Error("Ano do calendário duplicado: "+r.ano);
      calendario.set(r.ano,{...r,linha:partes.join(";")});
    }
  }
  return {calendario,relatorio,estimado};
}
function serializarHistorico(h){
  return [...h.calendario.values(),...h.relatorio.values(),...h.estimado.values()].sort((a,b)=>a.ano-b.ano).map(r=>r.linha).join("\n");
}
function serieHistoricoPainel(h,hoje,tipo){
  const ano=Number(hoje.slice(0,4)),mes=Number(hoje.slice(5,7))-1,atual=ano*4+Math.floor(mes/3),serie=new Map();
  if(tipo==="bastter"){
    for(const r of h.estimado.values())if(!h.calendario.has(r.ano)&&r.ano<ano)r.valores.forEach((v,i)=>{if(v!==null)serie.set(r.ano*4+i,v)});
    for(const r of h.calendario.values()){
    const ultimoMes=r.ano<ano?11:r.ano===ano?mes:-1;
    for(let i=0;i<=ultimoMes;i++){const k=r.ano*4+Math.floor(i/3);serie.set(k,(serie.get(k)||0)+r.meses[i]);}
  }
  }
  else for(const r of h.relatorio.values())r.valores.forEach((v,i)=>{const k=r.ano*4+i;if(k<=atual&&v!==null)serie.set(k,v)});
  return serie;
}
let fontePeriodoPainel="",fonteInicializada=false;
function apresentarProventosPainel(){
  const hoje=diaBrasil(),ano=Number(hoje.slice(0,4)),mes=Number(hoje.slice(5,7))-1,r=calcularProventosPainel(ativos,hoje),fonte=campoWM("painelFonteProventos");
  let h=lerHistoricoReferencias("");
  try{h=lerHistoricoReferencias(referencia)}catch{}
  const temHistorico=h.calendario.size||h.estimado.size;
  fonte.options[0].disabled=!temHistorico;fonte.options[2].disabled=!h.relatorio.size;
  if(fonte.options[fonte.selectedIndex]?.disabled)fonte.value=temHistorico?"bastter":h.relatorio.size?"relatorio":"creditos";
  if(!fonteInicializada){
    fonte.value=temHistorico?"bastter":h.relatorio.size?"relatorio":"creditos";fonteInicializada=true;
  }
  const tipo=fonte.value,usarRef=tipo!=="creditos";
  campoWM("painelMoedaLabel").hidden=usarRef;
  const moeda=usarRef?"BRL":campoWM("painelMoedaProventos").value, texto=(v,m)=>v==null?"—":formatarMoeda(v/100,m);
  const serie=usarRef?serieHistoricoPainel(h,hoje,tipo):r.series[moeda];
  const aproximado=k=>tipo==="bastter"&&serie.has(k)&&!h.calendario.has(Math.floor(k/4))&&h.estimado.has(Math.floor(k/4));
  let cards;
  if(tipo==="bastter"){
    const b=h.calendario.get(ano);
    campoWM("painelFonteNota").textContent="Bastter · Brasil e exterior consolidados em reais";
    cards=[["Mês atual · calendário",b?.meses[mes],"Valor do calendário, não crédito confirmado"],["Trimestre atual · calendário",serie.get(r.atual),"Até o mês atual, pode incluir previsões"],["Pagos em "+ano,b?.pagos,"A receber: "+texto(b?.pendentes,"BRL")]];
    campoWM("painelNotaProventos").textContent="Calendário do Bastter: pode incluir previsões e divergir dos créditos pagos. Não somado aos lançamentos ou relatórios. ≈ Estimativa visual de gráfico antigo, apenas referência (não crédito ou IR). — Sem informação. * Trimestre atual parcial.";
  }else if(tipo==="relatorio"){
    const b=h.relatorio.get(ano),valores=b?.valores.filter((v,i)=>v!==null&&ano*4+i<=r.atual)||[];
    campoWM("painelFonteNota").textContent="Recebimentos trimestrais informados em reais";
    cards=[["Mês atual",null,"Sem detalhamento mensal"],["Trimestre atual",serie.get(r.atual),"Total informado"],["Ano "+ano,valores.length?valores.reduce((s,v)=>s+v,0):null,valores.length+" trimestre(s) informado(s)"]];
    campoWM("painelNotaProventos").textContent="Totais recebidos informados a partir dos relatórios, sem somar outras fontes. — Sem informação. * Trimestre atual parcial.";
  }else{
    campoWM("painelFonteNota").textContent="Créditos líquidos registrados, sem previsões";
    cards=[["Neste mês","mes"],["Neste trimestre","tri"],["Neste ano","ano"]].map(([label,k])=>[label,r.resumo.BRL[k],"USD: "+texto(r.resumo.USD[k],"USD")]);
    campoWM("painelNotaProventos").textContent="Valores em moeda original. — Sem lançamentos registrados; não significa que nenhum pagamento ocorreu. * Trimestre atual parcial.";
  }
  campoWM("painelProventosCards").innerHTML=cards.map(([label,v,nota])=>`<article><small>${label}</small><strong>${texto(v,"BRL")}</strong><span>${nota}</span></article>`).join("");
  const anos=[...serie.keys()].map(k=>Math.floor(k/4)),primeiro=Math.max(2000,Math.min(ano,...anos));
  const ini=campoWM("painelAnoInicio"),fim=campoWM("painelAnoFim");
  if(!ini.options.length){
    for(let y=2000;y<=ano;y++){ini.add(new Option(y,y));fim.add(new Option(y,y))}
  }
  if(fontePeriodoPainel!==tipo+"|"+moeda){
    ini.value=String(primeiro);fim.value=String(ano);fontePeriodoPainel=tipo+"|"+moeda;
  }
  let de=Number(ini.value),ate=Number(fim.value);
  if(de>ate){ate=de;fim.value=String(ate)}
  const inicial=de*4,final=Math.min(ate*4+3,r.atual),chaves=Array.from({length:Math.max(0,final-inicial+1)},(_,i)=>inicial+i);
  const max=Math.max(1,...chaves.map(k=>serie.get(k)||0)),destino=campoWM("painelTrimestres");
  destino.style.gridTemplateColumns="repeat("+Math.max(chaves.length,1)+",minmax(77px,1fr))";
  destino.innerHTML=chaves.map(k=>{
    const valor=serie.get(k),rotulo=(k%4+1)+"T/"+String(Math.floor(k/4)).slice(-2);
    return `<div class="painel-trimestre ${k===r.atual?"parcial":""}"><span>${aproximado(k)?"≈ ":""}${texto(valor,moeda)}</span><div class="painel-barra-tri"><i style="height:${Math.max(0,(valor||0)/max*100)}%"></i></div><b>${rotulo}${k===r.atual?"*":""}</b></div>`;
  }).join("")||"<p>Sem histórico para o período.</p>";
  const completo=Math.min(final,r.atual-1),anterior=completo-1>=inicial?serie.get(completo-1):null,ultimo=serie.get(completo);
  campoWM("painelCrescimento").textContent=anterior>0&&ultimo!==undefined?(tipo==="bastter"?"Variação do calendário":"Variação dos recebimentos")+" entre os dois últimos trimestres completos do período: "+(aproximado(completo)||aproximado(completo-1)?"≈ ":"")+formatarPercentual((ultimo/anterior-1)*100):"Sem base registrada para comparar os dois últimos trimestres completos.";
}
campoWM("painelFonteProventos").onchange=apresentarProventosPainel;
campoWM("painelMoedaProventos").onchange=apresentarProventosPainel;
campoWM("painelAnoInicio").onchange=apresentarProventosPainel;
campoWM("painelAnoFim").onchange=()=>{if(+campoWM("painelAnoFim").value<+campoWM("painelAnoInicio").value)campoWM("painelAnoInicio").value=campoWM("painelAnoFim").value;apresentarProventosPainel()};
campoWM("painelHistoricoCompleto").onclick=()=>{fontePeriodoPainel="";apresentarProventosPainel()};
campoWM("painelEditarHistorico").onclick=()=>{navegarPainel("dividendos");campoWM("refTriPainel").open=true;campoWM("refPainel").open=true;campoWM("refEstPainel").open=true;campoWM("refEstPainel").scrollIntoView({behavior:"smooth"})};
campoWM("painelAbrirCarteira").onclick=()=>navegarPainel("carteira");
campoWM("painelAbrirDividendos").onclick=()=>navegarPainel("dividendos");
campoWM("gruposGlobal").onclick=e=>{
  const b=e.target.closest("[data-painel-filtro]");if(!b)return;
  filtroCategoria.value=b.dataset.painelFiltro;buscaAtivo.value="";somenteFavoritos.checked=false;
  atualizar();navegarPainel("carteira");
};
campoWM("editarMetasClasse").onclick=()=>{
  campoWM("metasClasseCampos").innerHTML=classesComOutros.map(([nome],i)=>`<label for="metaClasse${i}">${escaparHtml(nome)} <input id="metaClasse${i}" type="number" min="0" max="100" step="0.01" value="${metasClasse[nome]||0}"> %</label>`).join("");
  campoWM("metasClasseStatus").textContent="";
  campoWM("metasClasseDialog").showModal();
};
campoWM("cancelarMetasClasse").onclick=()=>campoWM("metasClasseDialog").close();
function persistirMetasClasse(novas){
  try{
    armazenamentoCervi.setItem(META_CLASSE_KEY,JSON.stringify(novas));metasClasse=novas;
    campoWM("metasClasseDialog").close();apresentarTotal();
  }catch{campoWM("metasClasseStatus").textContent="Não foi possível salvar as metas neste navegador."}
}
campoWM("metasClasseForm").onsubmit=e=>{
  e.preventDefault();
  const novas=Object.fromEntries(classesComOutros.map(([nome],i)=>[nome,Number(campoWM("metaClasse"+i).value)]));
  const soma=Object.values(novas).reduce((s,v)=>s+Math.round(v*100),0);
  if(Object.values(novas).some(v=>!Number.isFinite(v)||v<0||v>100)||soma!==10000){
    campoWM("metasClasseStatus").textContent="A soma deve ser 100%. Total informado: "+formatarPercentual(soma/100);return;
  }
  persistirMetasClasse(novas);
};
campoWM("limparMetasClasse").onclick=()=>persistirMetasClasse({});

function apresentarTotal(){
  const fx=cambioWM?.valor;
  const antigo=ativos.some(a=>a.q>0&&a.m==="USD") && fx && Math.abs(Date.now()-Date.parse(cambioWM.data))>8*86400000;
  const r=Patrimonio.consolidar(ativos,fx);
  const suspensos=ativos.filter(a=>a.pendenciaSaldo);
  const parcial=suspensos.length>0||r.sem.length>0||r.total==null||r.antigas.length>0||falhaFX||antigo;
  campoWM("rotuloTotal").textContent=parcial?"Patrimônio parcial em reais":"Patrimônio total de mercado";
  campoWM("totalGlobal").textContent=dinheiroWM(r.total);
  const divisao=dividirMoedasPainel(ativos,fx);
  campoWM("rotuloCarteiraUSD").textContent="Carteira em dólares";
  campoWM("valorBR").textContent=dinheiroWM(divisao.br);
  campoWM("valorUS").textContent=dinheiroWM(divisao.usd,"USD");
  campoWM("valorConvertido").textContent=divisao.pendente?"Subtotal USD · BTC aguarda câmbio":fx?dinheiroWM(divisao.usd*fx):"Aguardando câmbio";
  renderizarAlocacao(divisao);
  campoWM("fxBotao").textContent=fx?"↻ US$ 1 = R$ "+fx.toFixed(4).replace(".",",")+" · "+formatarData(cambioWM.data)+(cambioWM.timestamp?" "+new Intl.DateTimeFormat("pt-BR",{timeZone:"America/Sao_Paulo",hour:"2-digit",minute:"2-digit"}).format(new Date(cambioWM.timestamp*1000)):"")+" · "+cambioWM.fonte:"↻ Consultar dólar";
  campoWM("alertaGlobal").textContent=[
    suspensos.length?"Saldo em revisão, fora do total: "+suspensos.map(a=>a.t).join(", "):"",
    antigo?"Câmbio com mais de sete dias.":"",
    falhaFX?(fx?"Câmbio salvo. Falha ao atualizar.":"Câmbio indisponível."):"",
    fx&&tipoFX(cambioWM)==="referencia"?"Dólar comercial indisponível: usando referência diária, que pode diferir do fechamento.":"",
    fx&&prioridadeFX(cambioWM)===1?"Fonte brasileira sem cotação válida para a última sessão; usando Yahoo Finance como alternativa.":"",
    r.sem.length?"Sem preço: "+r.sem.join(", "):"",
    r.antigas.length?"Último preço salvo: "+r.antigas.join(", "):"",
    r.semPM.length?"Preço médio pendente: "+r.semPM.join(", "):""
  ].filter(Boolean).join(" • ");
  apresentarClassesPainel(r,fx,parcial);
  apresentarProventosPainel();
  campoWM("notaGlobal").textContent=(parcial?"Distribuição parcial. ":"")+"Percentuais sobre o valor consolidado disponível. UCITS e demais ETFs internacionais estão na mesma classe. Reservas cadastradas estão incluídas."+(divisao.temBTC?" Bitcoin integra a visão em dólares, convertido pelo câmbio do painel quando necessário. Sua moeda de registro não foi alterada."+ (divisao.pendente?" Valor em reais mantido no total geral, conversão para USD pendente.":""):"");
}
function tipoFX(d){
  return d?.tipoCotacao==="mercado"||/Yahoo Finance|AwesomeAPI/.test(d?.fonte||"")?"mercado":"referencia";
}
// Na mesma data, preferir o dólar comercial brasileiro; Yahoo e referência são alternativas.
function prioridadeFX(d){
  return /^AwesomeAPI/.test(d?.fonte||"")?2:tipoFX(d)==="mercado"?1:0;
}
function ultimaSessaoFX(hoje){
  const d=new Date(hoje+"T12:00:00Z");
  // Fins de semana, feriados fixos e vésperas sem pregão regular da B3.
  const semPregao=new Set(["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-24","12-25","12-31"]);
  while(d.getUTCDay()===0||d.getUTCDay()===6||semPregao.has(d.toISOString().slice(5,10)))d.setUTCDate(d.getUTCDate()-1);
  return d.toISOString().slice(0,10);
}
function dataComparavelFX(data,sessao){return data>=sessao?sessao:data;}
function compararFX(a,b){
  const sessao=ultimaSessaoFX(diaBrasil());
  return dataComparavelFX(b.data,sessao).localeCompare(dataComparavelFX(a.data,sessao))||
    prioridadeFX(b)-prioridadeFX(a)||
    (Number(b.timestamp)||0)-(Number(a.timestamp)||0)||b.data.localeCompare(a.data);
}
function lerCambioSalvoFX(){
  const candidatos=[];
  const ler=(storage,key)=>{
    try{
      const d=JSON.parse(storage.getItem(key)||"null");
      if(d&&Number.isFinite(d.valor)&&d.valor>0&&validarData(d.data)&&d.data<=diaBrasil()&&
        typeof d.fonte==="string"&&(!d.timestamp||Number.isFinite(Number(d.timestamp))))candidatos.push(d);
    }catch{}
  };
  ler(armazenamentoCervi,"planner-usdbrl-v1");
  // Apenas a cotação pública é compartilhada entre acesso local e nuvem, não a carteira.
  try{ler(window.localStorage,"cervi-fx-public-v1");ler(window.localStorage,"planner-usdbrl-v1");}catch{}
  return candidatos.sort(compararFX)[0]||null;
}
function salvarCambioFX(d){
  if(!d)return;
  cambioWM={valor:d.valor,data:d.data,fonte:d.fonte,tipoCotacao:tipoFX(d),timestamp:d.timestamp||null};
  const json=JSON.stringify(cambioWM);
  armazenamentoCervi.setItem("planner-usdbrl-v1",json);
  try{window.localStorage.setItem("cervi-fx-public-v1",json)}catch{}
}
async function mercadoWM(tipo,symbol=""){
  // A fonte diária pode ficar defasada durante o pregão. Consultar primeiro
  // o servidor (mercado) e usar a referência diária somente como contingência.
  if(tipo==="fx"){
    const valida=d=>d&&Number.isFinite(d.valor)&&d.valor>0&&validarData(d.data)
      &&d.data<=diaBrasil()&&Date.now()-Date.parse(d.data)<8*86400000;
    const servidor=async()=>{
      const r=await fetch("/.netlify/functions/mercado?tipo=fx",{cache:"no-cache",signal:AbortSignal.timeout(17000)});
      if(!r.ok)throw Error("Câmbio indisponível");
      const d=await r.json();if(d.moeda!=="BRL"||!valida(d))throw Error("Câmbio inválido");return d;
    };
    const diario=async()=>{
      const r=await fetch("https://api.frankfurter.dev/v2/rate/USD/BRL",{cache:"no-cache",signal:AbortSignal.timeout(5500)});
      if(!r.ok)throw Error("Referência indisponível");
      const d=await r.json();if(d.base!=="USD"||d.quote!=="BRL")throw Error("Moeda inválida");
      const v={valor:d.rate,data:d.date,fonte:"Frankfurter · referência diária"};if(!valida(v))throw Error("Referência inválida");return v;
    };
    const comercialDireto=async()=>{
      const r=await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL",{cache:"no-cache",signal:AbortSignal.timeout(5500)});
      if(!r.ok)throw Error("Mercado indisponível");
      const {USDBRL:m}=await r.json();
      const timestamp=Number(m?.timestamp),valor=Number(m?.bid);
      if(m?.code!=="USD"||m.codein!=="BRL"||!Number.isFinite(timestamp)||timestamp*1000>Date.now()+60000||Date.now()-timestamp*1000>7*86400000)throw Error("Mercado inválido");
      const data=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Sao_Paulo"}).format(new Date(timestamp*1000));
      const v={valor,data,timestamp,fonte:"AwesomeAPI · comercial (compra)",tipoCotacao:"mercado"};
      if(!valida(v))throw Error("Mercado inválido");
      return v;
    };
    const candidatos=(await Promise.allSettled([servidor(),comercialDireto(),diario()])).filter(x=>x.status==="fulfilled").map(x=>x.value);
    candidatos.sort(compararFX);
    if(!candidatos.length)throw Error("Sem câmbio válido");
    return candidatos[0];
  }
  const r=await fetch("/.netlify/functions/mercado?"+new URLSearchParams({tipo,symbol}),{signal:AbortSignal.timeout(17000)});
  if(!r.ok)throw Error("Sem dados de mercado");
  const d=await r.json();
  if(!Number.isFinite(Date.parse(d.data))||d.data>diaBrasil()||Date.now()-Date.parse(d.data)>8*86400000)throw Error("Data de mercado inválida");
  if(tipo!=="fx" && d.ticker!==(tipo==="br"?symbol+".SA":symbol))throw Error("Ticker divergente");
  if(!(d.valor>0)||!Number.isFinite(d.valor)||!validarData(d.data)||d.moeda!==(["fx","br","btc"].includes(tipo)?"BRL":"USD"))throw Error("Preço ou moeda inválida");
  return d;
}
function atualizarFX(){
  if(pedindoFX)return pedindoFX;
  campoWM("fxBotao").disabled=true;
  pedindoFX=mercadoWM("fx").then(d=>{
    const melhor=[d,cambioWM,lerCambioSalvoFX()].filter(Boolean).sort(compararFX)[0];
    salvarCambioFX(melhor);falhaFX=melhor.data<ultimaSessaoFX(diaBrasil());
  }).catch(()=>{falhaFX=true;const melhor=[cambioWM,lerCambioSalvoFX()].filter(Boolean).sort(compararFX)[0];if(melhor)salvarCambioFX(melhor)}).finally(()=>{
    pedindoFX=null;campoWM("fxBotao").disabled=false;if(!campoWM("viewReservas").hidden)renderizarReservas();apresentarTotal();atualizarRendaPassiva();
  });
  return pedindoFX;
}
campoWM("fxBotao").onclick=atualizarFX;

function selecionarWM(id,valores,padrao){
  const campo=campoWM(id),anterior=campo.value;
  campo.replaceChildren(...valores.map(([v,l])=>new Option(l,v)));
  campo.value=valores.some(([v])=>v===anterior)?anterior:padrao;
  return campo.value;
}
function calendarioWM(linhas,hoje,moeda,busca){
  const anoAtual=hoje.slice(0,4);
  const anos=[...new Set([anoAtual,...linhas.map(l=>l.data?.slice(0,4)).filter(Boolean)])].sort().reverse();
  const ano=selecionarWM("anoAgenda",anos.map(y=>[y,y]),anoAtual);
  const cat=campoWM("categoriaAgenda").value;
  const rotulo=l=>l.e?.label||l.mov?.natureza||"Lançamento";
  const tipo=selecionarWM("tipoAgenda",[["","Todos os tipos"],...[...new Set(linhas.map(rotulo))].sort().map(t=>[t,t])],"");
  const grupo=filtrarRenda(linhas,busca);
  const serie=Patrimonio.meses(grupo,ano);
  const cores=["#28a880","#e6b14b","#629ada"],chaves=["confirmado","pendente","previsto"];
  const somenteCreditos=campoWM("apenasRecebidos").checked;
  if(somenteCreditos)for(const m of serie){m.pendente=0;m.previsto=0}
  const total=m=>m.confirmado+m.pendente+m.previsto;
  const max=Math.max(1,...serie.map(total));
  const fmt=v=>dinheiroWM(v,moeda);
  const nomes=["Recebido","A conferir","Previsto"],meses="Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez".split(" ");
  campoWM("legendaAgenda").innerHTML=chaves.slice(0,somenteCreditos?1:3).map((k,i)=>`<span><i style="background:${cores[i]}"></i>${nomes[i]} · <strong>${fmt(serie.reduce((s,m)=>s+m[k],0))}</strong></span>`).join("");
  campoWM("trimestres").innerHTML=Patrimonio.trimestres(serie).map((valor,i)=>
    `<span>${i+1}º tri · ${ano}<strong>${valor?fmt(valor):"Sem registro"}</strong></span>`).join("");
  campoWM("serieAgenda").innerHTML=serie.map((m,i)=>{
    const id=String(i+1).padStart(2,"0");
    const dica=chaves.map((k,j)=>nomes[j]+" "+fmt(m[k])).join(" · ");
    return `<button type="button" data-mes="${id}" aria-pressed="${mesWM===id}" title="${dica}">${total(m)?total(m).toLocaleString("pt-BR",{maximumFractionDigits:0}):"—"}<b>${chaves.map((k,j)=>`<i style="height:${100*m[k]/max}%;background:${cores[j]}"></i>`).join("")}</b>${meses[i]}</button>`;
  }).join("");
  campoWM("notaAgenda").textContent="Clique em um mês para filtrar a tabela. Valores a conferir e previstos são estimativas. "+(moeda==="USD"?"Créditos em dólar usam os lançamentos de Movimentações.":"Eventos sem data ou com saldo divergente ficam em Revisar e não entram nas estimativas.")+" "+(mesWM?"Filtro: "+mesWM+"/"+ano:"");
  const agenda=grupo.filter(l=>l.estado==="Previsto").sort((a,b)=>a.data.localeCompare(b.data));
  campoWM("agenda").innerHTML=agenda.length?agenda.slice(0,6).map(l=>`<div>${formatarData(l.data)} · ${escaparHtml(l.a.t)}<br>${escaparHtml(rotulo(l))} · <strong>${fmt(l.estimado)}</strong></div>`).join(""):"Sem pagamentos futuros com data e posição confirmadas.";
  const filtro=campoWM("filtroProvento").value;
  return grupo.filter(l=>(!somenteCreditos||l.mov)&&(!l.data?!mesWM:l.data.startsWith(ano+(mesWM?"-"+mesWM:"")))&&(!filtro||(filtro==="creditos"?l.mov:filtro===l.estado)));
}
campoWM("apenasRecebidos").onchange=renderizarDividendosReais;
for(const id of ["moedaAgenda","anoAgenda","tipoAgenda","categoriaAgenda","filtroProvento"])campoWM(id).onchange=()=>{
  if(id==="moedaAgenda"){campoWM("categoriaAgenda").value="";campoWM("tipoAgenda").value=""}
  mesWM="";renderizarDividendosReais();
};
campoWM("serieAgenda").onclick=ev=>{
  const m=ev.target.closest("[data-mes]")?.dataset.mes;
  if(m){mesWM=m===mesWM?"":m;renderizarDividendosReais()}
};
campoWM("limparMes").onclick=()=>{mesWM="";renderizarDividendosReais()};
function papelWM(){return ativos.find(a=>a.id===campoWM("papelEvento").value)}
function listaAjustes(){
  const anterior=campoWM("papelEvento").value;
  selecionarWM("papelEvento",[["","Escolha um ativo"],...ativos.map(a=>[a.id,a.t]).sort((a,b)=>a[1].localeCompare(b[1]))],"");
  if(anterior!==campoWM("papelEvento").value)limparAjuste();
}
function limparAjuste(){
  const a=papelWM();
  campoWM("eventoForm").reset();
  campoWM("classeEvento").onchange();
  campoWM("sugestoesEvento").textContent="";
  campoWM("erroEvento").textContent="";
  campoWM("historicoEvento").textContent=a?"Carteira: "+a.q+" · Histórico: "+Number(Patrimonio.saldo(a,diaBrasil()).toFixed(8))+" · "+(a.ajustes||[]).map(e=>e.tipo+" "+formatarData(e.data)+" ("+e.delta+")").join(" · "):"";
  campoWM("pmEvento").value=a?.p||"";
}
campoWM("papelEvento").onchange=limparAjuste;
campoWM("classeEvento").onchange=()=>{
  const bonus=campoWM("classeEvento").value==="Bonificação";
  campoWM("campoBonus").hidden=!bonus;
  campoWM("campoAntes").hidden=campoWM("campoDepois").hidden=bonus;
};
campoWM("buscarEvento").onclick=async()=>{
  const a=papelWM(),destino=campoWM("sugestoesEvento");
  if(!a)return;
  destino.textContent="Consultando…";
  try{
    const d=await mercadoWM(a.m==="BRL"?"br":Patrimonio.lse(a)?"lse":"us",Patrimonio.lse(a)||a.tickerMercado||a.t);
    if(a!==papelWM())return;
    destino.textContent=d.eventos.length?"Sugestões da fonte. Verifique a data no extrato. ":"Nenhum ajuste retornado pela fonte.";
    for(const e of d.eventos){
      const b=document.createElement("button");b.type="button";
      b.textContent=formatarData(e.data)+" · "+e.antes+" → "+e.depois;
      b.onclick=()=>{
        campoWM("diaEvento").value=e.data;
        campoWM("classeEvento").value=e.depois>e.antes?"Desdobramento":"Grupamento";
        campoWM("classeEvento").onchange();
        campoWM("antesEvento").value=e.antes;campoWM("depoisEvento").value=e.depois;
      };
      destino.append(b);
    }
  }catch{destino.textContent="Fonte indisponível. Confira o extrato para incluir manualmente."}
};
campoWM("eventoForm").onsubmit=ev=>{
  ev.preventDefault();
  const a=papelWM();if(!a)return;
  try{
    const tipo=campoWM("classeEvento").value,antes=campoWM("antesEvento").valueAsNumber,depois=campoWM("depoisEvento").valueAsNumber;
    if((tipo==="Desdobramento"&&depois<=antes)||(tipo==="Grupamento"&&depois>=antes))throw Error("Confira a proporção do evento.");
    const novo=Patrimonio.ajuste(a,{tipo,antes,depois,data:campoWM("diaEvento").value,modo:campoWM("modoEvento").value,bonus:campoWM("bonusEvento").valueAsNumber,pm:campoWM("pmEvento").valueAsNumber},diaBrasil());
    if(!confirm(a.t+" · "+tipo+"\nQuantidade: "+a.q+" → "+novo.q+"\nPreço médio: "+dinheiroWM(novo.p,a.m)+"\nHistórico após o ajuste: "+Patrimonio.saldo(novo,diaBrasil()).toFixed(6)+"\nAplicar?"))return;
    armazenamentoCervi.setItem("planner-antes-evento",JSON.stringify(ativos));
    const indice=ativos.indexOf(a);
    ativos[indice]=novo;
    try {salvarLocalmente()}catch(err){ativos[indice]=a;throw err}
    atualizar();limparAjuste();
  }catch(e){campoWM("erroEvento").textContent=e.message}
};

async function proventosUSD(a){
  const ric=Patrimonio.lse(a);
  const d=await mercadoWM(ric?"lse":"us",ric||a.t);
  const hoje=diaBrasil(),inicio=new Date(hoje+"T12:00:00Z");
  inicio.setUTCFullYear(inicio.getUTCFullYear()-1);
  const de=inicio.toISOString().slice(0,10);
  const eventos=d.distribuicoes.filter(e=>e.ex>de&&e.ex<=hoje);
  return {dividends:[],fonte:d,porUnidade12m:eventos.length?eventos.reduce((s,e)=>s+e.valor,0):null};
}
document.getElementById("pdfCliente").onclick=abrirCliente;
inicializarTema();
carregarStatusCotacoes();
const classeInicial=CLASSES_PAINEL.find(([,cat])=>ativos.some(a=>a.q>0&&correspondeClassePainel(a,cat)));
if(classeInicial)filtroCategoria.value=classeInicial[1];
atualizar();
abrirView(
  location.hash === "#carteira"?"carteira":location.hash === "#reservas"?"reservas":location.hash === "#demonstrativos" ? "demonstrativos" : location.hash === "#imposto-de-renda" ? "imposto-de-renda" : location.hash === "#dividendos" ? "dividendos" : location.hash === "#renda-passiva"
    ? "renda-passiva"
    : location.hash === "#movimentacoes"
      ? "movimentacoes"
      : "dashboard"
);
iniciarAtualizacaoAutomaticaCotacoes();

atualizarFX();
// As cotações já chamam o câmbio a cada 15 min. Uma consulta diária de proventos
// por conjunto de ativos evita repetir a carga ao alternar de tela.
function sincronizarDia(){
  if(location.protocol==="file:"||document.hidden||!ativos.length||btnAtualizarDividendos.disabled)return;
  const chave="planner-proventos-dia";
  const assinatura=diaBrasil()+"|"+ativos.map(a=>a.t+":"+a.m).sort().join(",");
  if(armazenamentoCervi.getItem(chave)===assinatura)return;
  armazenamentoCervi.setItem(chave,assinatura);
  atualizarDividendosAutomaticos();
}
window.setTimeout(sincronizarDia,3000);
window.setInterval(sincronizarDia,900000);


function filtrarRenda(linhas,busca){
  const cat=campoWM("categoriaAgenda").value,tipo=campoWM("tipoAgenda").value;
  return linhas.filter(l=>(!cat||l.a.c===cat)&&(!tipo||(l.e?.label||l.mov?.natureza||"Lançamento")===tipo)&&l.a.t.toUpperCase().includes(busca));
}

function desenharReferencia(){
  const h=lerHistoricoReferencias(referencia),destino=campoWM("refResumo"),cards=campoWM("refCards"),seletor=campoWM("refAno");
  destino.replaceChildren();cards.replaceChildren();
  const anterior=Number(seletor.value),anos=[...h.calendario.keys()].sort((a,b)=>b-a);
  seletor.replaceChildren(...anos.map(y=>new Option(y,y)));
  if(anos.includes(anterior))seletor.value=String(anterior);
  const r=h.calendario.get(Number(seletor.value)),real=n=>formatarMoeda(n/100,"BRL");
  campoWM("refEntrada").value=r?.linha||"";
  campoWM("refExcluir").disabled=!r;
  if(r){
    const max=Math.max(1,...r.meses),titulo=document.createElement("h3");
    titulo.textContent="Bastter · "+r.ano+" · Brasil e exterior em reais";
    const grade=document.createElement("section");grade.className="passive-summary dividends-summary";
    cards.append(titulo,grade);
    for(const [nome,v,nota] of [["Pagos",r.pagos,"Lista de proventos"],["A receber",r.pendentes,"Lista de proventos"],["Calendário anual",r.total,"Outra base · não somar aos pagos"]]){
      const bloco=document.createElement("article");bloco.className="card passive-card";
      for(const [tag,txt] of [["small",nome],["h2",real(v)],["span",nota]]){const el=document.createElement(tag);el.textContent=txt;bloco.append(el)}
      grade.append(bloco);
    }
    destino.textContent=r.ano+" · Total informado "+real(r.total)+" · Soma mensal "+real(r.soma)+" · Diferença "+real(r.diferenca);
    r.meses.forEach((v,i)=>{const linha=document.createElement("div"),barra=document.createElement("meter");barra.max=max;barra.value=v;barra.style.width="45%";linha.append("Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez".split(" ")[i]+" ",barra," "+real(v));destino.append(linha)});
  }
  campoWM("refEstAnos").textContent="Anos aproximados cadastrados: "+([...h.estimado.keys()].sort().join(", ")||"nenhum");
  campoWM("refEstExcluir").disabled=!h.estimado.size;
  campoWM("refTriAnos").textContent="Anos trimestrais cadastrados: "+([...h.relatorio.keys()].sort().join(", ")||"nenhum");
}
function gravarHistorico(h){
  if(!leituraSegura||armazenamentoCervi.getItem(STORAGE_KEY)!==ultimaGravacao||(armazenamentoCervi.getItem("planner-ref")||"")!==referencia)
    throw Error("Confira a carteira e recarregue a página.");
  const valor=serializarHistorico(h);armazenamentoCervi.setItem("planner-ref",valor);referencia=valor;
  desenharReferencia();fontePeriodoPainel="";apresentarProventosPainel();
}
campoWM("refAno").onchange=desenharReferencia;
campoWM("refSalvar").onclick=()=>{
  campoWM("refErro").textContent="";
  try{
    const novos=lerHistoricoReferencias(campoWM("refEntrada").value.trim()),h=lerHistoricoReferencias(referencia);
    if(!novos.calendario.size||novos.relatorio.size||novos.estimado.size)throw Error("Informe uma ou mais referências anuais do calendário.");
    const repetidos=[...novos.calendario.keys()].filter(y=>h.calendario.has(y)&&h.calendario.get(y).linha!==novos.calendario.get(y).linha);
    if(repetidos.length&&!confirm("Atualizar somente estes anos: "+repetidos.join(", ")+"?"))return;
    for(const [y,r] of novos.calendario)h.calendario.set(y,r);
    gravarHistorico(h);campoWM("painelFonteProventos").value="bastter";apresentarProventosPainel();
  }catch(e){campoWM("refErro").textContent=e.message}
};
campoWM("refExcluir").onclick=()=>{
  try{
    const h=lerHistoricoReferencias(referencia),y=Number(campoWM("refAno").value);
    if(h.calendario.has(y)&&confirm("Remover somente o calendário de "+y+"?")){h.calendario.delete(y);gravarHistorico(h)}
  }catch(e){campoWM("refErro").textContent=e.message}
};
function preencherRefTri(){
  const ano=Number(campoWM("refTriAno").value),r=lerHistoricoReferencias(referencia).relatorio.get(ano);
  for(let i=0;i<4;i++)campoWM("refTri"+i).value=r?.valores[i]!=null?r.valores[i]/100:"";
}
campoWM("refTriAno").value=diaBrasil().slice(0,4);
campoWM("refTriAno").max=diaBrasil().slice(0,4);
campoWM("refTriAno").onchange=preencherRefTri;
campoWM("refTriForm").onsubmit=e=>{
  e.preventDefault();campoWM("refTriErro").textContent="";
  try{
    const ano=Number(campoWM("refTriAno").value),hoje=diaBrasil(),atual=Number(hoje.slice(0,4))*4+Math.floor((Number(hoje.slice(5,7))-1)/3);
    const valores=Array.from({length:4},(_,i)=>campoWM("refTri"+i).value);
    if(valores.some((v,i)=>v!==""&&ano*4+i>atual))throw Error("Não informe recebimentos de trimestres futuros.");
    const novo=lerHistoricoReferencias(["TRI",ano,...valores.map(v=>v===""?"-":v)].join(";")),h=lerHistoricoReferencias(referencia);
    if(h.relatorio.has(ano)&&!confirm("Atualizar os recebimentos trimestrais de "+ano+"?"))return;
    h.relatorio.set(ano,novo.relatorio.get(ano));gravarHistorico(h);campoWM("painelFonteProventos").value="relatorio";apresentarProventosPainel();campoWM("refTriErro").textContent="Ano salvo.";
  }catch(e){campoWM("refTriErro").textContent=e.message}
};
campoWM("refTriExcluir").onclick=()=>{
  try{
    const ano=Number(campoWM("refTriAno").value),h=lerHistoricoReferencias(referencia);
    if(h.relatorio.has(ano)&&confirm("Remover somente os trimestres informados de "+ano+"?")){h.relatorio.delete(ano);gravarHistorico(h);preencherRefTri()}
  }catch(e){campoWM("refTriErro").textContent=e.message}
};
campoWM("refEstSalvar").onclick=()=>{
  const status=campoWM("refEstStatus");
  try{
    const h=lerHistoricoReferencias(referencia),novos=lerHistoricoReferencias(campoWM("refEstEntrada").value),ano=Number(diaBrasil().slice(0,4));
    if(!novos.estimado.size||novos.calendario.size||novos.relatorio.size)throw Error("Use apenas linhas EST;ano;T1;T2;T3;T4.");
    if([...novos.estimado.keys()].some(y=>y>=ano))throw Error("Importe estimativas somente de anos anteriores.");
    if([...novos.estimado].some(([y,r])=>h.estimado.has(y)&&h.estimado.get(y).linha!==r.linha)&&!confirm("Substituir as estimativas dos anos informados?"))return;
    for(const [y,r] of novos.estimado)h.estimado.set(y,r);
    gravarHistorico(h);campoWM("painelFonteProventos").value="bastter";apresentarProventosPainel();
    campoWM("refEstEntrada").value="";status.textContent=novos.estimado.size+" ano(s) importado(s) como aproximações. Calendários e créditos preservados.";
  }catch(e){status.textContent=e.message}
};
campoWM("refEstExcluir").onclick=()=>{
  try{
    const h=lerHistoricoReferencias(referencia);
    if(h.estimado.size&&confirm("Remover somente as estimativas antigas?")){h.estimado.clear();gravarHistorico(h);campoWM("refEstStatus").textContent="Estimativas removidas."}
  }catch(e){campoWM("refEstStatus").textContent=e.message}
};
desenharReferencia();preencherRefTri();

// Importação privada por fragmento: nada do histórico é enviado ao servidor.
function importarEstimativasLink(){
  const prefixo="#historico-estimado=";
  if(!location.hash.startsWith(prefixo))return;
  const fragmento=location.hash.slice(prefixo.length);
  try{
    if(fragmento.length>15000)throw Error("Link de histórico muito longo.");
    const linhas=decodeURIComponent(fragmento).replace(/\|/g,"\n");
    const novos=lerHistoricoReferencias(linhas),h=lerHistoricoReferencias(referencia),ano=Number(diaBrasil().slice(0,4));
    if(!novos.estimado.size||novos.calendario.size||novos.relatorio.size||[...novos.estimado.keys()].some(y=>y>=ano))throw Error("Link de estimativas inválido.");
    if(!ativos.length)throw Error("Abra este link no navegador onde sua carteira já está cadastrada.");
    const alterados=[...novos.estimado].filter(([y,r])=>h.estimado.get(y)?.linha!==r.linha);
    if(alterados.length){
      const substituir=alterados.filter(([y])=>h.estimado.has(y)).map(([y])=>y);
      if(!confirm("Importar "+alterados.length+" ano(s) de estimativas para o gráfico desta carteira? "+(substituir.length?"Substitui somente as estimativas de "+substituir.join(", ")+". ":"")+"Não altera créditos, calendário ou IR.")){navegarPainel("dashboard");return}
      for(const [y,r] of alterados)h.estimado.set(y,r);
      gravarHistorico(h);
    }
    campoWM("painelFonteProventos").value="bastter";fontePeriodoPainel="";apresentarProventosPainel();
    navegarPainel("dashboard");mostrarToast("Histórico aproximado disponível no gráfico.");
  }catch(e){
    navegarPainel("dashboard");alert(e.message);
  }
}
window.addEventListener("hashchange",importarEstimativasLink);
importarEstimativasLink();

function mostrarEventosFonte(ano){
  const linhas=[];
  for(const a of ativos){
    for(const e of a.eventosFonte||[]){
      if(e.data?.slice(0,4)!==ano)continue;
      if(e.valor)linhas.push(e.data+" · "+a.t+" · Data ex · "+a.m+" "+e.valor+" por unidade");
      else if(!a.ajustes?.some(x=>x.data===e.data)&&e.antes&&e.depois)
        linhas.push(e.data+" · "+a.t+" · "+e.antes+" → "+e.depois+" unidades");
    }
  }
  campoWM("tituloAlertas").textContent="Eventos da fonte para conferência · "+ano+" · "+linhas.length;
  campoWM("listaAlertas").replaceChildren(...linhas.sort().reverse().map(s=>{
    const p=document.createElement("p");p.textContent=s;return p;
  }));
}

function guardarEventosFonte(a,d){
  const eventos=new Map();
  const novos=[...(d.eventos||[]),...(d.distribuicoes||[]).map(e=>({data:e.ex,valor:e.valor}))];
  for(const e of [...(a.eventosFonte||[]),...novos]){
    if(!validarData(e.data)||!(e.valor>0||e.antes>0&&e.depois>0))continue;
    eventos.set(e.data+(e.valor?"-ex":"-ajuste"),e);
  }
  a.eventosFonte=Array.from(eventos.values());
}


