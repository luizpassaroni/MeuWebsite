# Luiz Passaroni · Portfolio

Portfólio em **React + TypeScript + Vite**, com Liquid Glass real usando
[Glisse](https://glisse.kelvinzhang.com/). O redesign combina a materialidade
do Glisse com a hierarquia e o minimalismo de
[Liquid Glass UI](https://liquidglass.onemorethink.dev/).

**Site:** [luizpassaroni.com](https://luizpassaroni.com)

## Desenvolvimento

Use Node.js 22.12+ ou 24 LTS.

```sh
npm ci
npm run dev
```

O servidor abre em `http://127.0.0.1:5173`. Para conferir a versão de produção:

```sh
npm run build
npm run preview
```

`dist/` é o site publicável. Não abra `index.html` diretamente: agora ele é
a entrada do Vite e precisa do servidor ou do build.

## Estrutura

```text
src/
  App.tsx            Seções e componentes do portfólio
  BioApp.tsx         Página de links, com o mesmo design Liquid Glass
  SocialLinks.tsx    Perfis e ícones compartilhados pelas duas páginas
  AppearanceControls.tsx  Controles de tema e idioma
  content.ts         Textos PT/EN, cursos e tecnologias
  preferences.ts     Idioma e tema persistidos
  SpotifyCard.tsx    Música, progresso e letra sincronizada
  spotify.ts         Integração com o Worker existente
  styles.css         Layout, temas e tokens
bio/
  index.html         Entrada Vite e metadados da página /bio/
public/
  assets/            Imagens existentes
  tech/              Ícones locais e créditos
  CNAME              Domínio personalizado, preservado
scripts/
  prerender.tsx      HTML estático para SEO e acesso sem JavaScript
tests/
  unit/              Validação de dados e letras do Spotify
  e2e/               Chromium, WebKit e iPhone simulado
```

## Design e comportamento

- Navegação em cápsula: no topo do desktop e flutuante no rodapé do celular.
- Componentes nativos do **Glisse**: `Glass`, `TabBar`, `Toolbar`, `Select`, `Menu`.
- Fundos locais marcados com `data-glisse-backdrop` permitem a refração também
  no Safari. O material se adapta às preferências de acessibilidade com os
  mecanismos da própria biblioteca.
- Temas claro, escuro e sistema; português/inglês com detecção do navegador.
  Idioma e tema ficam em `localStorage`, quando disponível, e são compartilhados
  pelo portfólio e pela `/bio/`.
- GitHub e LinkedIn ficam em destaque no portfólio. O link discreto
  **Outras redes** no rodapé abre `/bio/`, que reúne os oito perfis originais.
- Conteúdo pré-renderizado em português, hidratado no navegador: títulos,
  biografia, experiência, cursos e links continuam presentes sem JavaScript.
- Spotify mantém o Worker público existente, sem tokens no cliente. O card
  só aparece durante a reprodução e as letras só aparecem quando há LRC.
  Falhas ocultam o card; consultas pausam quando a aba fica em segundo plano.
- A tela de celular no projeto é uma **prévia ilustrativa**, não uma captura
  da interface real do FabTheQuiz.
- `/bio/` foi redesenhada em React/Glisse sem mudar os destinos dos links.
  Ambas as páginas têm entrada Vite e HTML pré-renderizado próprios.
  BIMI, `ads.txt`, `robots.txt`, sitemap e domínio foram preservados.

## Testes

```sh
npm test
npm run build
npx playwright install chromium webkit
npm run test:e2e
```

Os testes de navegador usam respostas simuladas do Spotify, sem depender de
uma música real em reprodução. Cobrem hidratação, imagens, navegação, idioma,
persistência, tema, letras, layout sem rolagem horizontal, `/bio/` e HTML sem
JavaScript. Auditorias axe verificam WCAG A/AA nos dois temas; isso não
substitui avaliação manual de acessibilidade.

## Publicação · GitHub Pages

A migração requer **Pages com GitHub Actions**, não publicação direta da
branch: o site agora precisa de build.

1. No GitHub, vá a **Settings → Pages → Build and deployment**.
2. Em **Source**, selecione **GitHub Actions**.
3. Preserve o domínio personalizado `luizpassaroni.com` e a configuração DNS.
4. Envie as alterações para `main`, ou execute o workflow manualmente.

`.github/workflows/deploy.yml` instala dependências, executa os testes, gera
o HTML estático e publica **somente `dist/`**. Pull requests são validados,
mas não publicados. O arquivo `public/CNAME` é copiado ao build.

O build usa caminhos absolutos para o domínio personalizado existente. Para
hospedar em um subdiretório (`usuario.github.io/MeuWebsite/`), adapte o `base`
do Vite **e** os caminhos dos arquivos públicos antes de publicar.

## Créditos

- [Glisse](https://github.com/0kzh/glisse), MIT — material e controles.
- [Lucide](https://lucide.dev/), ISC — ícones de interface.
- Marcas de tecnologias: fontes e créditos em `public/tech/README.md`.

O conteúdo e as imagens pessoais pertencem a Luiz Passaroni.
