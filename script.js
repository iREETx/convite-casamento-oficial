// Edite apenas este bloco com os dados reais da comemoração.
const config = {
  noiva: "Izabela Modesto",
  noivo: "Caio Henrique",
  dataISO: "2026-07-17T12:00:00-03:00",
  dataTexto: "Sábado, 18 de julho de 2026",
  horaAlmocoTexto: "12h00",
  horaJantarTexto: "19h00",
  local: "Gennaro Belvedere",
  endereco: "GENNARO BELVEDERE - R. Fausto Nunes Viêira, 103 - Belvedere, Belo Horizonte",
  mapaUrl: "https://www.google.com/maps/place/Gennaro+Belvedere/@-19.973799,-43.9369956,17z/data=!3m1!4b1!4m6!3m5!1s0xa699041b05ba6d:0x195f17a6232f413!8m2!3d-19.973799!4d-43.9369956!16s%2Fg%2F11x97qq0p6?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D",
  dataLimiteConfirmacao: "12/07/2026",

  // Cole aqui a URL do Google Apps Script publicado como Web App.
  // Exemplo: "https://script.google.com/macros/s/SEU_CODIGO/exec"
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbxI5ysCIGBJU6oLNJNiaXUJK2TpCjN3hpvFcWvpXQyhJj_q9huCLa5SamkVv3Oi79ORyA/exec",

  // Opcional: se quiser abrir WhatsApp depois de salvar na planilha, coloque true.
  enviarWhatsappTambem: false,
  whatsappNoivos: "5531989876493", // Exemplo: 5531999999999, sem +, sem espaços e sem traços.

  // Presente via Pix.
  // Link de pagamento Pix e imagem do QR Code.
  pixLink: "https://link.mercadopago.com.br/chaizaecaio",
  pixQrCodeImagem: "assets/qrcodepix.png", // Coloque aqui o caminho para a imagem do QR Code do Pix.

  // Foto usada na tela inicial e também como plano de fundo ao rolar a página.
  // Troque este arquivo por uma foto real de vocês dentro da pasta assets.
  fotoPrincipal: "assets/foto.jpeg",

  // Ajuste se a foto cortar o rosto: "center top", "center center" ou "center 35%".
  posicaoFoto: "center 65%",
  posicaoFotoMobile: "center top",

  // Quando true, o convidado só consegue confirmar se abrir um link com ?convite=almoco ou ?convite=jantar.
  bloquearEnvioSemConvite: true
};

// Lista de links do convite.
// Você publica um único site, mas envia links diferentes:
// - Almoço: https://SEU-SITE.com/?convite=almoco
// - Jantar: https://SEU-SITE.com/?convite=jantar
//
// Os códigos antigos ?convite=familia e ?convite=amigos continuam aceitos como apelidos,
// mas os links oficiais desta versão são almoco e jantar.
//
// Se quiser criar links individuais, adicione novos códigos aqui. Exemplo:
// "joao-e-maria": { ...tipo do almoço ou jantar..., nomeSugerido: "João e Maria" }
function obterConvitesDisponiveis() {
  const almoco = {
    titulo: "Almoço",
    tipoConvite: "Almoço",
    publico: "Família",
    horario: config.horaAlmocoTexto,
    icone: "🍽️",
    subtituloPagina: "Será no restaurante GENNARO no Belvedere, o prato principal será oferecido por nós, já as bebidas serão à parte, conforme seu consumo.",
    descricao: `Você recebeu o convite para o almoço, às ${config.horaAlmocoTexto}.`,
    descricaoProgramacao: `Almoço no restaurante ${config.local}.`,
    textoHero: "Nosso casamento será celebrado em uma cerimônia reservada, apenas no cartório. No dia seguinte, iremos comemorar esse momento ao lado das pessoas que fazem parte da nossa história com um almoço especial.",
    textoHistoria: "Por isso, preparamos um almoço especial em um restaurante. Será uma alegria dividir esse momento com você.",
    textoTraje: "Use um traje confortável e arrumado para almoço em restaurante."
  };

  const jantar = {
    titulo: "Jantar",
    tipoConvite: "Jantar",
    publico: "Amigos",
    horario: config.horaJantarTexto,
    icone: "🥂",
    subtituloPagina: "Será no restaurante GENNARO no Belvedere, o prato principal será oferecido por nós, já as bebidas serão à parte, conforme seu consumo.",
    descricao: `Você recebeu o convite para o jantar, às ${config.horaJantarTexto}.`,
    descricaoProgramacao: `Jantar no restaurante ${config.local}.`,
    textoHero: "Nosso casamento será celebrado em uma cerimônia reservada, apenas no cartório. No dia seguinte, iremos comemorar esse momento ao lado das pessoas que fazem parte da nossa história com um jantar especial.",
    textoHistoria: "Por isso, preparamos um jantar especial em um restaurante. Será uma alegria dividir esse momento com você.",
    textoTraje: "Use um traje confortável e arrumado para jantar em restaurante."
  };

  return {
    almoco,
    jantar,
    // Compatibilidade com os links da versão anterior.
    familia: { ...almoco, codigoPreferido: "almoco" },
    amigos: { ...jantar, codigoPreferido: "jantar" }
  };
}

function normalizarCodigoConvite(valor) {
  return String(valor || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

function obterCodigoConviteDaUrl() {
  const parametros = new URLSearchParams(window.location.search);
  return normalizarCodigoConvite(
    parametros.get("convite") ||
    parametros.get("grupo") ||
    parametros.get("evento") ||
    ""
  );
}

function obterConviteAtual() {
  const codigo = obterCodigoConviteDaUrl();
  const convites = obterConvitesDisponiveis();

  if (!codigo || !convites[codigo]) {
    return null;
  }

  return {
    codigo,
    ...convites[codigo]
  };
}

function definirTexto(id, texto) {
  const elemento = document.getElementById(id);
  if (elemento) elemento.textContent = texto;
}

function aplicarConviteDaUrl() {
  const convite = obterConviteAtual();
  const box = document.getElementById("conviteRecebidoBox");
  const titulo = document.getElementById("conviteRecebidoTitulo");
  const detalhes = document.getElementById("conviteRecebidoDetalhes");
  const tipoConvite = document.getElementById("tipoConvite");
  const nomeConvidado = document.getElementById("nomeConvidado");
  const botao = document.getElementById("botaoConfirmar");

  document.body.dataset.convite = convite ? (convite.codigoPreferido || convite.codigo) : "sem-convite";

  if (!box || !titulo || !detalhes || !tipoConvite) return;

  box.hidden = false;
  box.classList.remove("warning");

  if (!convite) {
    tipoConvite.value = "";
    titulo.textContent = "Convite não identificado";
    detalhes.textContent = "Abra o link enviado pelos noivos para visualizar e confirmar o horário correto da sua comemoração.";
    box.classList.add("warning");

    definirTexto("heroTexto", "Nosso casamento civil será reservado no cartório. Para confirmar presença na comemoração, abra o link enviado pelos noivos.");
    definirTexto("historiaConviteTexto", "O convite correto aparece automaticamente quando você acessa o link recebido. Assim evitamos confirmações no horário errado.");
    definirTexto("eventoTitulo", "Use o link recebido para ver seu convite");
    definirTexto("eventoSubtitulo", "O horário da comemoração é definido pelo link enviado pelos noivos.");
    definirTexto("eventoIcone", "💌");
    definirTexto("eventoCardTitulo", "Convite");
    definirTexto("eventoNome", "Horário não identificado");
    definirTexto("eventoHorario", "Abra o link correto para confirmar");
    definirTexto("linhaHoraEvento", "--");
    definirTexto("linhaDescricaoEvento", "Abra o link enviado pelos noivos para visualizar a programação correta.");
    definirTexto("scheduleNote", "Não é necessário escolher horário. O próprio link recebido define o convite correto.");
    definirTexto("rsvpTextoHorario", "O botão será liberado quando você abrir o link correto enviado pelos noivos.");
    definirTexto("faqTrajeTexto", "Use um traje confortável e arrumado para a comemoração no restaurante.");

    if (botao && config.bloquearEnvioSemConvite) {
      botao.disabled = true;
      botao.textContent = "Use o link recebido para confirmar";
    }
    return;
  }

  tipoConvite.value = convite.tipoConvite;
  titulo.textContent = convite.titulo;
  detalhes.textContent = `${convite.descricao} Restaurante: ${config.local}.`;

  definirTexto("heroTexto", convite.textoHero);
  definirTexto("historiaConviteTexto", convite.textoHistoria);
  definirTexto("eventoTitulo", `Detalhes do ${convite.titulo.toLowerCase()}`);
  definirTexto("eventoSubtitulo", `${convite.subtituloPagina} A cerimônia no cartório será apenas para nossos pais.`);
  definirTexto("eventoIcone", convite.icone || "💌");
  definirTexto("eventoCardTitulo", "Horário");
  definirTexto("eventoNome", convite.titulo);
  definirTexto("eventoHorario", convite.horario);
  definirTexto("linhaHoraEvento", convite.horario);
  definirTexto("linhaDescricaoEvento", convite.descricaoProgramacao);
  definirTexto("scheduleNote", ``);
  definirTexto("rsvpTextoHorario", ``);
  definirTexto("faqTrajeTexto", convite.textoTraje);

  if (nomeConvidado && convite.nomeSugerido && !nomeConvidado.value) {
    nomeConvidado.value = convite.nomeSugerido;
  }


  if (botao) {
    botao.disabled = false;
    botao.textContent = "Enviar confirmação";
  }
};

function preencherConteudo() {
  const pares = [
    ["nomeNoiva", config.noiva],
    ["nomeNoivo", config.noivo],
    ["dataEvento", config.dataTexto],
    ["nomeLocal", config.local],
    ["enderecoLocal", config.endereco],
    ["dataLimiteConfirmacao", config.dataLimiteConfirmacao],
    ["rodapeNomes", `${config.noiva} & ${config.noivo}`]
  ];

  pares.forEach(([id, valor]) => definirTexto(id, valor));

  document.title = `Comemoração de casamento de ${config.noiva} & ${config.noivo}`;
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', `Comemoração de casamento de ${config.noiva} & ${config.noivo}`);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', `Convite de comemoração de casamento de ${config.noiva} & ${config.noivo}. O horário é definido pelo link recebido.`);
  document.querySelector('meta[name="description"]')?.setAttribute('content', `Convite de comemoração de casamento de ${config.noiva} & ${config.noivo}.`);

  if (config.fotoPrincipal) {
    document.documentElement.style.setProperty("--foto-principal", `url("${config.fotoPrincipal}")`);
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', config.fotoPrincipal);
    document.querySelector('link[rel="preload"][as="image"]')?.setAttribute('href', config.fotoPrincipal);
  }

  document.documentElement.style.setProperty("--foto-position", config.posicaoFoto || "center center");
  document.documentElement.style.setProperty("--foto-position-mobile", config.posicaoFotoMobile || config.posicaoFoto || "center center");

  const linkMapa = document.getElementById("linkMapa");
  if (linkMapa) linkMapa.href = config.mapaUrl || "#";

  const pixLinkButton = document.getElementById("pixLinkButton");
  if (pixLinkButton) {
    const pixLink = String(config.pixLink || "").trim();
    pixLinkButton.href = pixLink || "#";
    pixLinkButton.setAttribute("target", "_blank");
    pixLinkButton.setAttribute("rel", "noopener noreferrer");

    if (!pixLink) {
      pixLinkButton.classList.add("disabled-link");
      pixLinkButton.setAttribute("aria-disabled", "true");
      pixLinkButton.textContent = "Link do Pix indisponível";
    }
  }

  const pixQrCode = document.getElementById("pixQrCode");
  if (pixQrCode && config.pixQrCodeImagem) {
    pixQrCode.src = config.pixQrCodeImagem;
  }

  aplicarConviteDaUrl();
}

function atualizarContagem() {
  const dataComemoracao = new Date(config.dataISO).getTime();
  const agora = new Date().getTime();
  const diferenca = dataComemoracao - agora;

  if (diferenca <= 0) {
    ["dias", "horas", "minutos", "segundos"].forEach(id => {
      const elemento = document.getElementById(id);
      if (elemento) elemento.textContent = "00";
    });
    return;
  }

  const segundo = 1000;
  const minuto = segundo * 60;
  const hora = minuto * 60;
  const dia = hora * 24;

  const valores = {
    dias: Math.floor(diferenca / dia),
    horas: Math.floor((diferenca % dia) / hora),
    minutos: Math.floor((diferenca % hora) / minuto),
    segundos: Math.floor((diferenca % minuto) / segundo)
  };

  Object.entries(valores).forEach(([id, valor]) => {
    const elemento = document.getElementById(id);
    if (elemento) elemento.textContent = String(valor).padStart(2, "0");
  });
}

function configurarMenu() {
  const nav = document.querySelector(".nav");
  const botao = document.querySelector(".menu-button");
  const links = document.querySelectorAll(".nav-links a");

  botao?.addEventListener("click", () => {
    const aberto = nav.classList.toggle("open");
    botao.setAttribute("aria-expanded", String(aberto));
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      botao?.setAttribute("aria-expanded", "false");
    });
  });
}

function montarPayload() {
  const convite = obterConviteAtual();

  return {
    nome: document.getElementById("nomeConvidado").value.trim(),
    codigoConvite: convite?.codigoPreferido || convite?.codigo || obterCodigoConviteDaUrl(),
    tipoConvite: convite?.tipoConvite || document.getElementById("tipoConvite").value,
    publicoConvite: convite?.publico || "",
    horarioConvite: convite?.horario || "",
    presenca: document.getElementById("presenca").value,
    mensagem: document.getElementById("mensagem").value.trim(),
    website: document.getElementById("website").value.trim(), // Campo anti-spam invisível.
    noivos: `${config.noiva} & ${config.noivo}`,
    eventoData: config.dataTexto,
    enviadoEm: new Date().toISOString(),
    pageUrl: window.location.href,
    userAgent: navigator.userAgent
  };
}

function montarTextoWhatsapp(payload) {
  return [
    `Olá, ${config.noiva} e ${config.noivo}!`,
    `Meu nome é ${payload.nome}.`,
    `Convite: ${payload.tipoConvite}${payload.horarioConvite ? ` - ${payload.horarioConvite}` : ""}.`,
    `Confirmação: ${payload.presenca}.`,
    payload.mensagem ? `Mensagem: ${payload.mensagem}` : ""
  ].filter(Boolean).join("\n");
}

function atualizarStatusFormulario(tipo, texto) {
  const status = document.getElementById("formStatus");
  if (!status) return;

  status.className = `form-status ${tipo}`;
  status.textContent = texto;
  status.hidden = false;
}

function criarUrlComParametros(baseUrl, parametros) {
  const url = new URL(baseUrl);
  Object.entries(parametros).forEach(([chave, valor]) => {
    if (valor !== undefined && valor !== null) {
      url.searchParams.set(chave, String(valor));
    }
  });
  return url.toString();
}

function enviarParaGoogleSheets(payload) {
  if (!config.googleScriptUrl || config.googleScriptUrl.includes("SEU_CODIGO")) {
    throw new Error("Configure a URL do Google Apps Script no arquivo script.js.");
  }

  // Envio simples para evitar erro falso quando a mensagem tem acento, emoji ou quebra de linha.
  // O navegador dispara o envio para a planilha e não espera a resposta do Google Apps Script.
  const dados = new URLSearchParams();

  Object.entries({
    ...payload,
    source: "site-convite"
  }).forEach(([campo, valor]) => {
    dados.append(campo, valor == null ? "" : String(valor));
  });

  fetch(config.googleScriptUrl, {
    method: "POST",
    mode: "no-cors",
    body: dados
  }).catch(erro => {
    console.warn("Não foi possível confirmar a resposta do Google Sheets pelo navegador.", erro);
  });
}

function abrirWhatsapp(payload) {
  if (!config.whatsappNoivos || config.whatsappNoivos === "5500000000000") return;
  const texto = encodeURIComponent(montarTextoWhatsapp(payload));
  const url = `https://wa.me/${config.whatsappNoivos}?text=${texto}`;
  window.open(url, "_blank", "noopener,noreferrer");
}


function abrirModalPix() {
  const modal = document.getElementById("pixModal");
  const status = document.getElementById("pixStatus");
  if (!modal) return;

  if (status) {
    status.hidden = true;
    status.textContent = "";
  }

  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function fecharModalPix() {
  const modal = document.getElementById("pixModal");
  if (!modal) return;

  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function configurarPix() {
  const botaoPix = document.getElementById("botaoPix");
  const pixLinkButton = document.getElementById("pixLinkButton");
  const fechar = document.querySelectorAll("[data-close-pix]");

  botaoPix?.addEventListener("click", abrirModalPix);
  pixLinkButton?.addEventListener("click", () => {
    // Fecha o modal depois do clique no link, mantendo o usuário no fluxo do Pix.
    setTimeout(fecharModalPix, 300);
  });
  fechar.forEach(elemento => elemento.addEventListener("click", fecharModalPix));

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") fecharModalPix();
  });
}

function configurarConfirmacao() {
  const form = document.getElementById("rsvpForm");
  const botao = document.getElementById("botaoConfirmar");

  form?.addEventListener("submit", async event => {
    event.preventDefault();

    const payload = montarPayload();

    if (!payload.nome) {
      atualizarStatusFormulario("erro", "Por favor, informe seu nome completo.");
      return;
    }

    if (config.bloquearEnvioSemConvite && !obterConviteAtual()) {
      atualizarStatusFormulario("erro", "Convite não identificado. Abra o link enviado pelos noivos para confirmar no horário correto.");
      return;
    }

    if (!payload.tipoConvite) {
      atualizarStatusFormulario("erro", "Não foi possível identificar o horário deste convite.");
      return;
    }

    if (payload.website) {
      form.reset();
      atualizarStatusFormulario("sucesso", "Confirmação recebida. Obrigado!");
      return;
    }

    try {
      botao.disabled = true;
      botao.textContent = "Enviando...";
      atualizarStatusFormulario("carregando", "Enviando sua confirmação...");

      enviarParaGoogleSheets(payload);

      atualizarStatusFormulario("sucesso", "Confirmação enviada! Obrigado por responder.");
      form.reset();
      aplicarConviteDaUrl();

      if (config.enviarWhatsappTambem) {
        abrirWhatsapp(payload);
      }
    } catch (error) {
      console.error(error);
      atualizarStatusFormulario("erro", "Não foi possível enviar agora. Confira a configuração do Google Apps Script ou tente novamente.");
    } finally {
      botao.disabled = false;
      botao.textContent = "Enviar confirmação";
    }
  });
}

preencherConteudo();
atualizarContagem();
configurarMenu();
configurarConfirmacao();
configurarPix();
setInterval(atualizarContagem, 1000);
