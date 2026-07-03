# Changelog

## v1.5.4-mobile-fundo-compacto

- Corrigida a exibição da foto de fundo no celular com uma camada fixa própria.
- Adicionada configuração `posicaoFotoMobile` para ajustar o enquadramento da imagem em telas pequenas.
- Reduzido o tamanho dos cards, caixas de texto, botões e espaçamentos no mobile.
- Deixado o fundo mais visível atrás dos blocos, mantendo a leitura confortável.

## v1.5.3-confirmacao-mensagem

- Corrigido o envio da confirmação quando o convidado preenche o campo de mensagem.
- O formulário agora envia para o Google Sheets usando POST com `URLSearchParams`.
- O site não espera mais a resposta do Google Apps Script, evitando erro falso mesmo quando a planilha grava corretamente.
- Mantida a confirmação apenas pela planilha, sem abertura de WhatsApp.


## v1.5.2-pix-link

- Corrigido o botão do Pix: agora ele é um link real (`<a>`) e abre corretamente a URL configurada em `pixLink`.
- Removida a exibição de chave Pix para copiar.
- Mantido o QR Code Pix dentro da janela de presente.

## v1.5.1-sem-quantidade

- Removido o campo “Quantidade de pessoas” do formulário de confirmação.
- Removida a quantidade da mensagem enviada pelo WhatsApp.
- Ajustado o envio para o Google Sheets para não depender mais do campo quantidade.
- Se a planilha antiga ainda tiver a coluna “Quantidade”, ela será preenchida em branco.

## v1.5-responsivo

- Ajustado layout para celulares.
- Corrigido espaçamento da tela inicial em telas pequenas.
- Botões passam a ocupar largura total no mobile.
- Cards, contagem regressiva, formulário e modal Pix foram compactados para celular.
- Inputs usam fonte mínima de 16px para evitar zoom automático em celulares.
- Adicionado suporte a área segura de tela em aparelhos com notch.
- Reduzido risco de rolagem horizontal indesejada.

## v1.4-paleta-pix - 2026-07-02

- Alterada a paleta visual para azul-marinho, vinho e branco.
- Removida a chamada de lista de presentes na seção de presentes.
- Adicionado botão único “Presentear via Pix”.
- Adicionado modal com QR Code Pix, chave Pix e botão para copiar a chave.
- Adicionado arquivo temporário `assets/qrcode-pix.svg` para ser substituído pelo QR Code real.
- Atualizado o `README.md` com instruções para configurar chave Pix e QR Code.

## v1.3-links-github - 2026-07-02

- Alterados os links oficiais para `?convite=almoco` e `?convite=jantar`.
- O site agora mostra somente o conteúdo do respectivo link: quem recebe almoço vê apenas almoço; quem recebe jantar vê apenas jantar.
- Removidas as exibições simultâneas de almoço e jantar na seção de detalhes e na programação.
- Mantido o bloqueio de confirmação quando o site é aberto sem link válido.
- Mantida compatibilidade com os links antigos `?convite=familia` e `?convite=amigos`.
- Adicionadas instruções completas para publicação pelo GitHub Pages e montagem dos dois links ativos.

## v1.2-links-convite - 2026-07-02

- Removida a escolha manual entre almoço e jantar no formulário.
- Adicionado controle por link: `?convite=familia` e `?convite=amigos`.
- O site identifica automaticamente o tipo de convite e salva essa informação na planilha.
- O botão de confirmação fica bloqueado caso o convidado acesse o site sem um link válido.
- Adicionados campos extras na planilha: código do convite, público e horário.
- Atualizado o Google Apps Script para manter novos cabeçalhos mesmo em planilhas já existentes.

## v1.1-foto-fundo - 2026-07-02

- Adicionada foto principal em tela cheia na apresentação do convite.
- A mesma foto passa a funcionar como plano de fundo fixo durante a rolagem.
- Adicionada configuração `fotoPrincipal` no `script.js`.
- Adicionada configuração `posicaoFoto` para ajustar o enquadramento da imagem.
- Adicionada imagem temporária `assets/foto-casal.svg`.
- Mantida a integração existente com Google Sheets e WhatsApp.

## v1.0-sheets-debug

- Convite online com confirmação de presença.
- Integração com Google Sheets via Google Apps Script.
- Testes de diagnóstico do Apps Script.
