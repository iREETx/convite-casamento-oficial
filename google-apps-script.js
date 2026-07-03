/**
 * Convite de casamento - Confirmações no Google Sheets
 * Versão com diagnóstico e suporte a JSONP.
 *
 * Como usar:
 * 1. Abra sua planilha Google Sheets.
 * 2. Vá em Extensões > Apps Script.
 * 3. Cole este código no arquivo Code.gs.
 * 4. Clique em Salvar.
 * 5. Rode a função testarGravacao uma vez e autorize.
 * 6. Implante como Aplicativo da Web.
 *    - Executar como: Eu
 *    - Quem pode acessar: Qualquer pessoa
 * 7. Copie a URL que termina com /exec e cole em googleScriptUrl no script.js do site.
 *
 * Se você criou o Apps Script fora da planilha, preencha SPREADSHEET_ID.
 */

const SPREADSHEET_ID = ''; // Opcional. Cole aqui o ID da planilha se o script NÃO estiver vinculado a ela.
const NOME_ABA = 'Confirmacoes';
const CABECALHOS = [
  'Recebido em',
  'Nome',
  'Convite',
  'Presença',
  'Mensagem',
  'Noivos',
  'Data do evento',
  'Página',
  'Navegador',
  'Origem',
  'Código do convite',
  'Público',
  'Horário'
];

function doGet(e) {
  const params = e && e.parameter ? e.parameter : {};
  const callback = params.callback;
  const resultado = processarRequisicao_(params, 'GET');
  return responder_(resultado, callback);
}

function doPost(e) {
  const dados = lerPayload_(e);
  const resultado = processarRequisicao_(dados, 'POST');
  return responder_(resultado, dados.callback);
}

function processarRequisicao_(dados, metodo) {
  let lock;

  try {
    if (dados.action === 'status') {
      const planilhaStatus = obterPlanilha_();
      return {
        ok: true,
        message: 'Web App do convite ativo.',
        metodo: metodo,
        planilha: planilhaStatus.getName(),
        planilhaId: planilhaStatus.getId()
      };
    }

    if (dados.action === 'test') {
      dados = Object.assign({}, dados, {
        nome: dados.nome || 'Teste pelo navegador',
        tipoConvite: dados.tipoConvite || 'Teste',
        codigoConvite: dados.codigoConvite || 'teste',
        publicoConvite: dados.publicoConvite || 'Teste',
        horarioConvite: dados.horarioConvite || 'Teste',
        presenca: dados.presenca || 'Teste',
        mensagem: dados.mensagem || 'Linha de teste criada pelo Apps Script',
        noivos: dados.noivos || 'Teste',
        eventoData: dados.eventoData || new Date().toLocaleDateString('pt-BR'),
        source: dados.source || 'teste-navegador'
      });
    }

    if (!dados.nome && !dados.action) {
      const planilhaInicial = obterPlanilha_();
      return {
        ok: true,
        message: 'Web App do convite ativo. Use ?action=status para diagnosticar ou envie o formulário do site.',
        planilha: planilhaInicial.getName(),
        planilhaId: planilhaInicial.getId()
      };
    }

    lock = LockService.getScriptLock();
    lock.waitLock(10000);

    const planilha = obterPlanilha_();
    const aba = obterOuCriarAba_(planilha);

    if (String(dados.website || '').trim() !== '') {
      return { ok: true, ignored: true, message: 'Envio ignorado pelo anti-spam.' };
    }

    validarDados_(dados);
    garantirCabecalhos_(aba);

    const linha = montarLinhaPorCabecalho_(aba, dados, metodo);
    aba.appendRow(linha);

    return { ok: true, message: 'Confirmação salva na planilha.' };
  } catch (erro) {
    return {
      ok: false,
      error: String(erro),
      message: 'Não foi possível salvar na planilha.'
    };
  } finally {
    if (lock) {
      try {
        lock.releaseLock();
      } catch (erro) {}
    }
  }
}

function montarLinhaPorCabecalho_(aba, dados, metodo) {
  const totalColunas = Math.max(aba.getLastColumn(), CABECALHOS.length);
  const cabecalhos = aba.getRange(1, 1, 1, totalColunas).getValues()[0].map(valor => String(valor).trim());
  const valores = {
    'Recebido em': new Date(),
    'Nome': dados.nome || '',
    'Convite': dados.tipoConvite || '',
    'Presença': dados.presenca || '',
    'Quantidade': '', // Mantido vazio apenas se a planilha antiga ainda tiver essa coluna.
    'Mensagem': dados.mensagem || '',
    'Noivos': dados.noivos || '',
    'Data do evento': dados.eventoData || '',
    'Página': dados.pageUrl || '',
    'Navegador': dados.userAgent || '',
    'Origem': dados.source || dados.origem || metodo || '',
    'Código do convite': dados.codigoConvite || '',
    'Público': dados.publicoConvite || '',
    'Horário': dados.horarioConvite || ''
  };

  return cabecalhos.map(cabecalho => Object.prototype.hasOwnProperty.call(valores, cabecalho) ? valores[cabecalho] : '');
}

function testarGravacao() {
  const resultado = processarRequisicao_({
    nome: 'Teste manual Apps Script',
    tipoConvite: 'Teste',
    codigoConvite: 'teste-manual',
    publicoConvite: 'Teste',
    horarioConvite: 'Teste',
    presenca: 'Teste',
    mensagem: 'Se esta linha apareceu, o Apps Script tem permissão para gravar.',
    noivos: 'Teste',
    eventoData: new Date().toLocaleDateString('pt-BR'),
    source: 'teste-manual'
  }, 'MANUAL');

  Logger.log(JSON.stringify(resultado));
  return resultado;
}

function obterPlanilha_() {
  if (SPREADSHEET_ID && String(SPREADSHEET_ID).trim() !== '') {
    return SpreadsheetApp.openById(String(SPREADSHEET_ID).trim());
  }

  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  if (!planilha) {
    throw new Error('Nenhuma planilha ativa encontrada. Abra a planilha, vá em Extensões > Apps Script e cole o código lá, ou preencha SPREADSHEET_ID no topo do script.');
  }

  return planilha;
}

function obterOuCriarAba_(planilha) {
  let aba = planilha.getSheetByName(NOME_ABA);
  if (!aba) {
    aba = planilha.insertSheet(NOME_ABA);
  }
  return aba;
}

function garantirCabecalhos_(aba) {
  const totalColunas = Math.max(aba.getLastColumn(), CABECALHOS.length);
  const primeiraLinha = aba.getRange(1, 1, 1, totalColunas).getValues()[0];
  const cabecalhosAtuais = primeiraLinha.map(valor => String(valor).trim());
  const temCabecalho = cabecalhosAtuais.some(valor => valor !== '');

  if (!temCabecalho) {
    aba.getRange(1, 1, 1, CABECALHOS.length).setValues([CABECALHOS]);
    aba.setFrozenRows(1);
    return;
  }

  const faltantes = CABECALHOS.filter(cabecalho => !cabecalhosAtuais.includes(cabecalho));
  if (faltantes.length > 0) {
    const proximaColuna = aba.getLastColumn() + 1;
    aba.getRange(1, proximaColuna, 1, faltantes.length).setValues([faltantes]);
  }

  aba.setFrozenRows(1);
}

function lerPayload_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (erro) {
      return e.parameter || {};
    }
  }

  if (e && e.parameter) {
    return e.parameter;
  }

  return {};
}

function validarDados_(dados) {
  if (!dados.nome || String(dados.nome).trim().length < 2) {
    throw new Error('Nome obrigatório.');
  }

  if (!dados.tipoConvite) {
    throw new Error('Tipo de convite obrigatório.');
  }

  if (!dados.presenca) {
    throw new Error('Confirmação de presença obrigatória.');
  }
}

function responder_(objeto, callback) {
  if (callback) {
    const nomeCallback = String(callback);
    if (!/^[a-zA-Z_$][\w$]*(\.[a-zA-Z_$][\w$]*)*$/.test(nomeCallback)) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: 'Callback inválido.' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService
      .createTextOutput(`${nomeCallback}(${JSON.stringify(objeto)});`)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService
    .createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}
