# Convite de casamento com links separados e confirmação no Google Sheets

## v1.5.4 - Ajuste mobile

Esta versão melhora o celular: a foto de fundo usa uma camada própria (`.background-photo`) e os cards/textos foram compactados. Para ajustar o enquadramento da foto no celular, edite no `script.js`:

```js
posicaoFotoMobile: "center top"
```

Você pode testar também `"center center"` ou `"center 35%"`.


Este site é um convite online para a comemoração do casamento no restaurante.

A regra principal desta versão é: **o convidado não escolhe o horário**. O horário é definido automaticamente pelo link recebido.

As confirmações são salvas automaticamente em uma planilha Google Sheets usando Google Apps Script.

## Versão atual

`v1.4-paleta-pix`

## Como os links funcionam

Você publica apenas **um único site**, mas envia links diferentes:

```txt
https://SEU-SITE.com/?convite=almoco
```

Use esse link para quem foi chamado para o **almoço**.

```txt
https://SEU-SITE.com/?convite=jantar
```

Use esse link para quem foi chamado para o **jantar**.

Quando a pessoa abre o link do almoço, o site mostra somente as informações do almoço.

Quando a pessoa abre o link do jantar, o site mostra somente as informações do jantar.

Se a pessoa abrir o site sem `?convite=almoco` ou `?convite=jantar`, o botão de confirmação fica bloqueado para evitar confirmação no horário errado.

Os links antigos da versão anterior também continuam funcionando:

```txt
?convite=familia
?convite=amigos
```

Mas os links recomendados agora são:

```txt
?convite=almoco
?convite=jantar
```

## Como deixar os dois links ativos no GitHub Pages

Depois que o site estiver publicado no GitHub Pages, você não precisa criar duas páginas.

Exemplo: se o GitHub Pages gerar este endereço:

```txt
https://SEU-USUARIO.github.io/convite-casamento/
```

Os dois links ativos serão:

```txt
https://SEU-USUARIO.github.io/convite-casamento/?convite=almoco
```

```txt
https://SEU-USUARIO.github.io/convite-casamento/?convite=jantar
```

O GitHub publica o mesmo `index.html`, e o JavaScript lê o parâmetro `convite` da URL para mostrar o conteúdo correto.

## Publicar pelo GitHub Pages

### Opção A: pelo site do GitHub, sem terminal

1. Crie um repositório no GitHub, por exemplo: `convite-casamento`.
2. Envie todos os arquivos desta pasta para a raiz do repositório:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `google-apps-script.js`
   - pasta `assets`
   - `README.md`
   - `CHANGELOG.md`
   - `VERSION.txt`
   - `.nojekyll`
3. Abra o repositório no GitHub.
4. Vá em **Settings**.
5. No menu lateral, clique em **Pages**.
6. Em **Build and deployment**, escolha **Deploy from a branch**.
7. Em **Branch**, selecione:
   - Branch: `main`
   - Folder: `/root`
8. Clique em **Save**.
9. Aguarde o GitHub gerar a URL do site.
10. Use a URL gerada para montar os dois links:

```txt
URL_GERADA_PELO_GITHUB/?convite=almoco
```

```txt
URL_GERADA_PELO_GITHUB/?convite=jantar
```

### Opção B: pelo terminal

Dentro da pasta do projeto, rode:

```bash
git init
git add .
git commit -m "Publica convite de casamento"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/convite-casamento.git
git push -u origin main
```

Depois ative o GitHub Pages em **Settings > Pages**, usando `main` e `/root`.

## Configurar dados do casamento

Abra o arquivo `script.js` e altere o bloco `config`:

```js
const config = {
  noiva: "Nome da Noiva",
  noivo: "Nome do Noivo",
  dataISO: "2026-12-12T12:00:00-03:00",
  dataTexto: "Sábado, 12 de dezembro de 2026",
  horaAlmocoTexto: "12h00",
  horaJantarTexto: "19h30",
  local: "Nome do Restaurante",
  endereco: "Rua Exemplo, 123 - Cidade/UF",
  mapaUrl: "https://maps.google.com/",
  dataLimiteConfirmacao: "30/11/2026",
  googleScriptUrl: "https://script.google.com/macros/s/SEU_CODIGO/exec",
  enviarWhatsappTambem: false,
  whatsappNoivos: "5500000000000",
  pixChave: "COLOQUE_SUA_CHAVE_PIX_AQUI",
  pixQrCodeImagem: "assets/qrcode-pix.svg",
  fotoPrincipal: "assets/foto.jpeg",
  posicaoFoto: "center center",
  bloquearEnvioSemConvite: true
};
```

## Presente via Pix

Nesta versão, a seção de presentes tem apenas um botão:

```txt
Presentear via Pix
```

Ao clicar, abre uma janela com o QR Code e a chave Pix.

Para configurar, abra o arquivo `script.js` e altere:

```js
pixChave: "COLOQUE_SUA_CHAVE_PIX_AQUI",
pixQrCodeImagem: "assets/qrcode-pix.svg",
```

Exemplo:

```js
pixChave: "seuemail@email.com",
pixQrCodeImagem: "assets/qrcode-pix.png",
```

Para usar o QR Code real:

1. Gere ou baixe o QR Code Pix pelo aplicativo do banco.
2. Salve a imagem na pasta `assets`, por exemplo: `qrcode-pix.png`.
3. Atualize o caminho no `script.js`:

```js
pixQrCodeImagem: "assets/qrcode-pix.png",
```

O arquivo `assets/qrcode-pix.svg` é apenas temporário e deve ser substituído pelo QR Code real.

## Paleta de cores

A paleta atual do convite é:

```txt
Azul-marinho
Vinho
Branco
```

As cores principais ficam no início do arquivo `styles.css`, dentro de `:root`.

## Foto de apresentação e plano de fundo

A foto atual está em:

```txt
assets/foto.jpeg
```

Para trocar:

1. Substitua o arquivo `assets/foto.jpeg` por outra foto com o mesmo nome.
2. Se quiser usar outro nome, altere no `script.js`:

```js
fotoPrincipal: "assets/minha-foto.jpg"
```

Se o rosto ficar cortado, ajuste:

```js
posicaoFoto: "center top"
```

ou:

```js
posicaoFoto: "center 35%"
```

## Criar links individuais futuramente

Se quiser controlar por família, casal ou convidado, abra o arquivo `script.js` e adicione novos códigos na função `obterConvitesDisponiveis()`.

Exemplo para um casal chamado para o almoço:

```js
"joao-e-maria": {
  titulo: "Almoço",
  tipoConvite: "Almoço",
  publico: "Família",
  horario: config.horaAlmocoTexto,
  icone: "🍽️",
  nomeSugerido: "João e Maria",
  subtituloPagina: "Você recebeu o convite para o almoço no restaurante.",
  descricao: `Você recebeu o convite para o almoço, às ${config.horaAlmocoTexto}.`,
  descricaoProgramacao: `Almoço no restaurante ${config.local}.`,
  textoHero: "Nosso casamento civil será realizado em uma cerimônia reservada no cartório. Depois, queremos celebrar essa alegria com você em um almoço especial.",
  textoHistoria: "Por isso, preparamos um almoço especial no restaurante. Será uma alegria dividir esse momento com você.",
  textoTraje: "Use um traje confortável e arrumado para almoço em restaurante."
}
```

Depois envie o link assim:

```txt
https://SEU-SITE.com/?convite=joao-e-maria
```

Na planilha, essa confirmação será salva com o código `joao-e-maria`, o tipo do convite, o público e o horário.

## Google Sheets

### 1. Crie a planilha

1. Crie uma planilha no Google Sheets.
2. Dê um nome para ela, por exemplo: `Confirmações do casamento`.
3. A aba `Confirmacoes` será criada automaticamente no primeiro envio.

### 2. Configure o Google Apps Script

1. Dentro da planilha, clique em **Extensões > Apps Script**.
2. Apague o código atual.
3. Cole o conteúdo do arquivo `google-apps-script.js`.
4. Clique em **Salvar**.
5. No seletor de função, escolha `testarGravacao`.
6. Clique em **Executar** e autorize o acesso.
7. Volte para a planilha e veja se apareceu uma linha de teste.

Se a linha de teste aparecer, o Apps Script tem permissão para gravar na planilha.

### 3. Implante como Aplicativo da Web

1. No Apps Script, clique em **Implantar > Nova implantação**.
2. Clique na engrenagem ou em **Selecionar tipo**.
3. Escolha **Aplicativo da Web**.
4. Em **Executar como**, selecione **Eu**.
5. Em **Quem pode acessar**, selecione **Qualquer pessoa**.
6. Clique em **Implantar**.
7. Copie a URL que termina com `/exec`.

### 4. Teste a URL do Apps Script

Abra a URL no navegador adicionando `?action=status` no final.

Exemplo:

```txt
https://script.google.com/macros/s/SEU_CODIGO/exec?action=status
```

Ela deve mostrar algo parecido com:

```json
{"ok":true,"message":"Web App do convite ativo."}
```

Depois teste gravar pelo navegador:

```txt
https://script.google.com/macros/s/SEU_CODIGO/exec?action=test
```

Se aparecer uma nova linha na planilha, a implantação está correta.

### 5. Ligue o site à planilha

No arquivo `script.js`, cole a URL do Apps Script aqui:

```js
googleScriptUrl: "https://script.google.com/macros/s/SEU_CODIGO/exec",
```

Salve o arquivo e teste o formulário do site.

### 6. Atenção ao atualizar o Apps Script

Sempre que você alterar o código do Apps Script, publique uma nova versão:

**Implantar > Gerenciar implantações > Editar > Versão > Nova versão > Implantar**

Se você só salvar o código e não atualizar a implantação, o site continuará usando a versão antiga.

## Solução de problemas

### O site abre, mas o botão de confirmar está bloqueado

Verifique se o link termina com um convite válido:

```txt
?convite=almoco
```

ou:

```txt
?convite=jantar
```

### O site diz que enviou, mas a planilha está vazia

Verifique:

1. A URL em `googleScriptUrl` termina com `/exec`?
2. Você implantou como **Aplicativo da Web**?
3. Marcou **Executar como: Eu**?
4. Marcou **Quem pode acessar: Qualquer pessoa**?
5. Rodou `testarGravacao` e autorizou?
6. Depois de alterar o Apps Script, criou uma **nova versão** da implantação?

### Criei o Apps Script fora da planilha

Nesse caso, abra o arquivo `google-apps-script.js` e preencha:

```js
const SPREADSHEET_ID = 'ID_DA_SUA_PLANILHA';
```

O ID é a parte da URL da planilha entre `/d/` e `/edit`.

---

## v1.5 - Ajustes para celular

Esta versão melhora a experiência em celulares, que será o principal dispositivo usado pelos convidados.

Principais pontos ajustados:

- Tela inicial mais compacta em celulares.
- Botões com largura total no mobile.
- Contagem regressiva em duas colunas.
- Cards em uma coluna.
- Formulário mais confortável para toque.
- Modal do Pix adaptado para telas pequenas.
- Campos com fonte de 16px para evitar zoom automático no celular.
- Redução de rolagem horizontal indesejada.

Depois de enviar essa versão para o GitHub, teste os links em aba anônima no celular:

```text
https://SEU-USUARIO.github.io/convite-casamento/?convite=almoco
```

```text
https://SEU-USUARIO.github.io/convite-casamento/?convite=jantar
```

Se o navegador ainda mostrar a versão antiga, abra:

```text
https://SEU-USUARIO.github.io/convite-casamento/VERSION.txt
```

O correto é aparecer:

```text
v1.5-responsivo
```


## Pix por link

Nesta versão, o presente via Pix usa um link direto configurado no `script.js`:

```js
pixLink: "https://link.mercadopago.com.br/chaizaecaio",
pixQrCodeImagem: "assets/qrcodepix.png"
```

O botão dentro da janela do Pix abre esse link em uma nova aba.

Versão: `v1.5.2-pix-link`

### Correção da confirmação com mensagem

Nesta versão, o formulário envia os dados para o Google Sheets sem aguardar a resposta do Google Apps Script. Isso evita erro falso quando o convidado escreve mensagem com acento, emoji ou quebra de linha. A gravação continua sendo feita normalmente na planilha.

