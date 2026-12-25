# Ensaio

App de ensaio musical que junta um leitor de cifras com um player de prática. Funciona no navegador e pode ser instalado no celular, inclusive para usar sem internet.

## O que ele faz

- **Cifras em páginas:** toque na lateral direita ou esquerda (ou arraste o dedo) para virar a página. Na última página, o próximo toque abre a próxima música do dia.
- **Tom e capotraste**, botão para simplificar os acordes, diagramas de violão, fundo escuro e modo palco.
- **Agenda:** programe as músicas de cada dia (culto, show, ensaio), em ordem.
- **Player de prática:** velocidade e tom ajustáveis, loop A–B, metrônomo e mixer que reduz a voz (karaokê).
- **Tirar acordes do áudio:** abra uma música e o app detecta tom, andamento e acordes, no próprio aparelho.
- **Acervo livre:** canções de domínio público prontas para baixar, com o crédito da fonte.
- **Separar instrumentos:** voz, bateria, baixo e outros, no próprio aparelho (baixa 64 MB na primeira vez).
- **Metrônomo** junto da cifra, com andamento salvo por música.
- **Cores:** fundo escuro e fundo escuro com letras laranja.
- **Importar PDF** com texto e transformar em cifra (PDF escaneado não funciona).
- **Fontes** da letra e negrito.
- **Naipes do coro:** divide a voz em soprano, contralto, tenor e baixo pela altura das notas (aproximado). O metrônomo do separador segue a música.
- **Leitura no celular:** a letra não encolhe; linhas compridas quebram junto com os acordes.
- **Backup:** salve e restaure suas cifras e agenda num arquivo.

As cifras ficam guardadas só no aparelho (no navegador). Faça backup de vez em quando.

## Publicar com GitHub Pages

1. No repositório, abra **Settings** e depois **Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Em **Branch**, escolha **main** e **/ (root)**, e toque em **Save**.
4. Em 1 ou 2 minutos o endereço aparece no topo da página (algo como `https://USUARIO.github.io/ensaio/`).

## Instalar no celular

- **Android:** abra o endereço no Chrome e toque em **Instalar** (ou ⋮ e depois **Instalar app**).
- **iPhone:** abra no **Safari**, toque em Compartilhar e depois em **Adicionar à Tela de Início**.

Abra uma vez com internet; depois ele funciona sem sinal.

## Arquivos

- `index.html`: o app inteiro.
- `sw.js`: guarda o app no aparelho para abrir sem internet. Ao publicar uma versão nova, troque o número em `const V='ensaio-v7'`.
- `manifest.webmanifest` e `icon-*.png`: nome e ícones do app instalado.
- `livres.json`: canções de domínio público do repositório [pathawks/christmas-songs](https://github.com/pathawks/christmas-songs) (CC0).
- `ia/`: arquivos do separador ([Spleeter](https://github.com/deezer/spleeter), da Deezer, e ONNX Runtime Web, ambos com licença MIT).
- `pdf/`: leitor de PDF ([PDF.js](https://github.com/mozilla/pdf.js), licença Apache 2.0).
- `fontes/`: fontes livres; a licença de cada uma está na pasta.
