# Averon Fragrances — Landing Page

Landing page institucional da **Averon Fragrances**, distribuidora de perfumes
importados, árabes e de nicho. Construída com **Vite + React** e animações em
**Framer Motion**.

## Stack

- Vite
- React 19
- Framer Motion (transições e reveals ao rolar a página)
- CSS puro (sem framework de UI), com variáveis de design em `src/index.css`
- Fontes self-hosted via `@fontsource` (Bodoni Moda + Manrope) — não depende de
  Google Fonts/CDN externo, então funciona igual em qualquer ambiente

## Estrutura

```
src/
  assets/            imagens (hero, logo AA, logos das marcas em WebP)
  components/
    Nav.jsx           menu fixo, aparece com blur ao rolar
    Hero.jsx          seção de abertura (bg + logo cromado com luz dinâmica)
    QuemSomos.jsx
    Operacao.jsx       Estoque / Logística / Atendimento Comercial
    Marcas.jsx         texto + <Marquee />
    Marquee.jsx        carrossel infinito das marcas com sweep de luz
    Compromisso.jsx    Condições Comerciais / Garantia / Suporte Pós-Venda
    Cotacao.jsx        CTA que abre o WhatsApp com mensagem pronta
    FAQ.jsx            acordeão de perguntas frequentes
    Footer.jsx         dados da empresa + botões WhatsApp / E-mail / Instagram
    Reveal.jsx         wrapper de animação (fade + slide ao entrar na tela)
```

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview   # para testar o build antes de subir
```

Os arquivos finais vão para a pasta `dist/`.

## Subindo pro GitHub

```bash
git init
git add .
git commit -m "Landing page Averon Fragrances"
git branch -M main
git remote add origin <URL_DO_SEU_REPOSITORIO>
git push -u origin main
```

## Deploy na Vercel

1. Entra em [vercel.com](https://vercel.com) e clica em **Add New → Project**.
2. Importa o repositório que você acabou de subir no GitHub.
3. A Vercel já detecta que é um projeto **Vite** automaticamente:
   - Build Command: `npm run build` (ou `vite build`)
   - Output Directory: `dist`
4. Clica em **Deploy** e espera terminar.

Não precisa configurar nenhuma variável de ambiente — o site é 100% estático.

## Editando conteúdo

Todos os textos ficam direto dentro de cada componente em `src/components/`,
como arrays simples (`CARDS`, `ITEMS`, etc.) no topo do arquivo — não tem CMS
nem arquivo de dados separado. Pra trocar um texto, procura pelo componente da
seção correspondente e edita ali mesmo.

### Número de WhatsApp / e-mail / Instagram

Estão centralizados no topo de dois arquivos:

- `src/components/Cotacao.jsx` → `WHATSAPP_NUMBER` e `WHATSAPP_MESSAGE`
- `src/components/Footer.jsx` → `WHATSAPP_NUMBER`, `EMAIL`, `INSTAGRAM_HANDLE`

> **Atenção:** o número de WhatsApp foi cadastrado exatamente como enviado
> (`+55 41 9818-8680` → `554198188680`). Números de celular brasileiros
> normalmente têm 9 dígitos depois do DDD (ex.: `9XXXX-XXXX`); o número
> informado tem 8. Vale confirmar se não falta o `9` na frente antes de
> divulgar o link — se faltar, é só ajustar o `WHATSAPP_NUMBER` nesses dois
> arquivos.

### Logos da Infinite Marquee

As 12 marcas usadas (`src/assets/logos/`) já vieram com o fundo removido e
recortado. Pra adicionar ou trocar uma marca, é só importar o novo arquivo em
`src/components/Marquee.jsx` e incluir no array `LOGOS`, ajustando a altura
(`h`) para manter as proporções visuais entre as logos.

## Observações de design

- O hero segue exatamente a instrução original: só duas imagens (fundo +
  logo AA cromado), sem nenhum outro elemento por cima.
- O menu de navegação e o rodapé com os botões de contato foram adicionados
  como camadas de interface separadas do hero — não conflitam com a regra de
  "apenas duas imagens" da introdução.
- Paleta: preto/roxo profundo com acentos violeta, tipografia serifada
  (Bodoni Moda) para títulos e Manrope para o restante.
- Todas as animações respeitam `prefers-reduced-motion`.
