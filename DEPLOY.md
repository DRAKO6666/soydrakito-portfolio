# Publicar, proteger e manter o site — SOY DRAKITO

Guia prático para colocar o site online, receber mensagens reais no formulário,
verificar que é seguro e legítimo, e mantê-lo no ar.

---

## 0. Antes de publicar: ativar o formulário

O formulário já valida os campos, tem proteção anti-spam e **não finge mais que
enviou** algo. Para receber mensagens reais precisa de um serviço de envio
(gratuito para começar).

1. Crie uma conta em [Formspree](https://formspree.io) (ou Getform/Basin).
2. Crie um formulário novo e copie o endpoint, algo como
   `https://formspree.io/f/abcdwxyz`.
3. Abra `js/config.js` e preencha:

```js
window.SITE_CONFIG = {
  email: "juancarlospopa09@gmail.com",
  formEndpoint: "https://formspree.io/f/abcdwxyz",
  formSubject: "Nuevo mensaje desde el portafolio",
};
```

4. Teste localmente (ver secção 6). Sem endpoint configurado, o botão abre o
   cliente de correio do visitante com a mensagem já escrita — funciona sempre,
   mas depende de a pessoa ter e-mail configurado.

> Plano gratuito do Formspree: ~50 mensagens/mês. Se o volume crescer, migre
> para um plano pago ou use um endpoint próprio.

---

## 0.1. Em que idioma o site responde

**Tudo o que o site mostra ao visitante já está em espanhol:**

| Momento | Mensagem |
|---|---|
| Campos inválidos | «Escribe tu nombre…», «Escribe un correo electrónico válido…», «Cuéntame un poco más…» |
| Erro de validação | «Revisa los campos marcados.» |
| Envio em curso | «Enviando mensaje...» |
| Envio com sucesso | «¡Mensaje enviado! Te responderé en español en menos de 24 horas. ✅» |
| Falha de rede | «No pudimos enviarlo automáticamente…» |
| Reenvio imediato | «Espera unos segundos antes de enviar otro mensaje.» |
| Página inexistente | 404 em espanhol |
| E-mail de reserva (`mailto:`) | Assunto e corpo em espanhol |
| Leitor de ecrã | `lang="es"` → pronúncia correta |

**O que o site não controla:**

1. **A tua resposta pessoal** — depende de ti. Usa as plantillas abaixo ou
   ativa uma resposta automática (secção seguinte).
2. **A notificação que o Formspree te envia** — é gerada pelo serviço e vem em
   inglês por defeito. É só para ti; o visitante nunca a vê, porque o envio é
   feito por `fetch` e ele permanece no site.
3. **O idioma do cliente de correio do visitante** — a interface é do sistema
   dele, mas o texto pré-preenchido é espanhol.

### Ativar resposta automática em espanhol (Gmail)

1. Gmail → **Configuración → Ver todas las configuraciones → Respuesta
   automática**.
2. Ativa, define o período e cola a plantilla:

```
¡Hola!

Gracias por escribirme a través de mi portafolio. He recibido tu mensaje y te
responderé personalmente en español en menos de 24 horas.

Si tu consulta es urgente, puedes responder a este mismo correo con el asunto
«URGENTE».

Un saludo,
SOY DRAKITO
https://TU-DOMINIO.com
```

3. Guarda as alterações no final da página.

### Plantillas de respuesta

**Primera respuesta**

```
¡Hola, [nombre]!

Gracias por contactarme y por contarme sobre [proyecto]. Me interesa mucho la idea.

Para prepararte una propuesta ajustada, ¿me confirmas estos puntos?

1. Objetivo principal del sitio o producto.
2. Fecha ideal de entrega.
3. Referencias que te gusten (enlaces o capturas).
4. Presupuesto aproximado.

Con eso te envío una propuesta con alcance, plazo y precio en un plazo de 48 horas.

Un saludo,
SOY DRAKITO
```

**Seguimiento (si no responde en 3–5 días)**

```
¡Hola, [nombre]!

Te escribo para retomar tu mensaje sobre [proyecto]. Sigo disponible y puedo
empezar en [fecha].

Si el momento ya no es el adecuado, no hay problema: avísame y lo retomamos más
adelante.

Un saludo,
SOY DRAKITO
```

**Cierre / no disponible**

```
¡Hola, [nombre]!

Gracias por pensar en mí para [proyecto]. En este momento no tengo disponibilidad
para asumirlo con la calidad que merece.

Si te parece bien, puedo recomendarte a [persona/estudio] o retomarlo a partir
de [fecha].

Un saludo,
SOY DRAKITO
```

> Si alguien te escribe en otro idioma, responde en ese idioma: mantiene la
> confianza y evita malentendidos.

---

## 1. Publicar em minutos (Netlify Drop)

1. Aceda a <https://app.netlify.com/drop>.
2. Arraste **a pasta do projeto** (a que contém `index.html`).
3. Recebe um URL tipo `https://nome-aleatorio.netlify.app` já com HTTPS.
4. Em **Site configuration → Change site name**, escolha algo como
   `soydrakito` → `https://soydrakito.netlify.app`.

Isto é ótimo para testar. Para produção, use a ligação ao Git (secção 2), porque
permite atualizar o site sem arrastar pastas outra vez.

---

## 2. Publicação profissional com atualizações automáticas

### 2.1 Netlify + GitHub (recomendado)

1. Crie um repositório no GitHub e envie os ficheiros:

```bash
git init
git add .
git commit -m "Site SOY DRAKITO"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/soydrakito.git
git push -u origin main
```

2. No Netlify: **Add new site → Import an existing project → GitHub**.
3. Configuração de build: **não tem build**. Build command vazio,
   Publish directory `.` (já está definido em `netlify.toml`).
4. **Deploy**. A partir daqui, cada `git push` publica automaticamente e cada
   deploy anterior fica disponível para **rollback** com um clique.

O `netlify.toml` já inclui as cabeceras de segurança e a política CSP.

### 2.2 Vercel

1. <https://vercel.com/new> → importe o repositório.
2. Framework preset: **Other**. Build command: vazio. Output: `.`.
3. Deploy. O `vercel.json` aplica as mesmas cabeceras de segurança.

### 2.3 Cloudflare Pages

1. <https://dash.cloudflare.com> → **Workers & Pages → Create → Pages**.
2. Ligue o repositório. Build command vazio, output `/`.
3. O ficheiro `_headers` aplica as cabeceras de segurança.

### 2.4 GitHub Pages

1. Repositório → **Settings → Pages** → Source: `main` / root.
2. URL: `https://SEU-USUARIO.github.io/soydrakito/`.
3. O `.nojekyll` já está incluído.

> A página `404.html` é autossuficiente (logotipo em SVG embutido), por isso
> funciona tanto na raiz como em subpastas do GitHub Pages.

### Comparação rápida

| Plataforma | HTTPS | Deploy automático | Rollback | Domínio próprio | Ideal para |
|---|---|---|---|---|---|
| Netlify | Sim | Sim | Sim | Sim | Mais simples e completo |
| Vercel | Sim | Sim | Sim | Sim | Quem já usa Vercel |
| Cloudflare Pages | Sim | Sim | Sim | Sim | Melhor CDN global |
| GitHub Pages | Sim | Sim | Via Git | Sim | 100% gratuito e simples |

---

## 3. Domínio próprio (URL profissional)

Comprar um domínio (`soydrakito.com`, por exemplo) transmite credibilidade e
não depende do subdomínio gratuito da plataforma.

1. Registe o domínio num registrar de confiança (Cloudflare Registrar,
   Namecheap, Porkbun). Custo típico: 10–15 USD/ano.
2. No painel da plataforma de hosting: **Domain settings → Add custom domain**.
3. No registrar, crie os registos DNS indicados (normalmente `A`/`ALIAS` para o
   apex e `CNAME` para `www`).
4. Ative **renovação automática** e **proteção de privacidade (WHOIS)**.
5. Ative **2FA** na conta do registrar e no GitHub/hosting.
6. Espere a propagação DNS (minutos a algumas horas). O certificado HTTPS é
   emitido automaticamente (Let's Encrypt).

Depois de ter o domínio, atualize:

- `robots.txt` → linha `Sitemap:`
- `sitemap.xml` → `<loc>`
- `index.html` → bloco comentado com `canonical`, `og:url` e `og:image`
  (descomente e substitua `TU-DOMINIO.com`).

---

## 4. Verificar se é seguro e legítimo

### 4.1 Testes técnicos (todos gratuitos)

| O que verificar | Ferramenta | Meta |
|---|---|---|
| HTTPS e cifra | <https://www.ssllabs.com/ssltest/> | Nota **A** ou A+ |
| Cabeçalhos de segurança | <https://securityheaders.com> | Nota **A** |
| Observatório Mozilla | <https://observatory.mozilla.org> | 90+ |
| Desempenho, acessibilidade, SEO | Lighthouse (DevTools) ou <https://pagespeed.web.dev> | 90+ em todas |
| HTML válido | <https://validator.w3.org> | 0 erros graves |
| Indexação e erros | [Google Search Console](https://search.google.com/search-console) | 0 páginas com erro |
| Reputação / malware | <https://transparencyreport.google.com/safe-browsing/search> | Sem avisos |

Este projeto já inclui:

- `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy` (via `netlify.toml`, `vercel.json`
  ou `_headers`);
- formulário com *honeypot* anti-spam e limite de envios;
- nenhum script de terceiros, nenhum cookie de rastreamento, nenhum backend
  exposto — a superfície de ataque é mínima.

### 4.2 Credibilidade para quem visita

Segurança técnica não chega: um site parece legítimo quando é coerente.

- **Substitua os conteúdos de exemplo.** Os projetos, empresas, testemunhos e
  números atuais são fictícios (`Studio Pixel`, `Nuvem Labs`, `Marina Costa`,
  `42+ projetos`…). Publicar isso como se fosse real destrói a credibilidade e
  pode ser considerado publicidade enganosa. Troque por trabalhos reais ou
  remova as secções.
- **Corrija os links `#`.** Os botões “Demo” e “Código” dos projetos apontam
  para `#`. Ligue-os a repositórios/URLs reais ou retire-os.
- **E-mail coerente com o domínio.** `juancarlospopa09@gmail.com` funciona, mas
  `hola@soydrakito.com` (redirecionado para o Gmail) parece mais profissional.
- **Ligue as redes sociais.** Os ícones do topo apontam para TikTok, Instagram e
  Facebook em `@soydrakito` (valores provisórios, em `index.html` → `.socials`).
  Substitua pelos seus perfis reais antes de divulgar o site.
- **Seja transparente.** Não prometa prazos que não consegue cumprir; o texto
  “respondo em menos de 24 horas” deve ser verdade.
- **Sem dados sensíveis.** O formulário pede apenas nome, e-mail e mensagem —
  mantenha assim. Não peça NIF, morada ou pagamentos.
- **Consistência.** O mesmo nome, e-mail e descrição no site, LinkedIn e GitHub.

### 4.3 Depois de publicar

1. Peça a 2–3 pessoas para abrir o site no telemóvel e enviar uma mensagem.
2. Confirme que o e-mail chega (verifique também o spam).
3. Teste o site em Chrome, Firefox, Safari e Edge.
4. Abra o site em `http://` (sem S) e confirme que redireciona para `https://`.
5. Verifique no telemóvel que nada fica cortado ou sobreposto.

---

## 5. Evitar que o site saia do ar

### Backup e controlo de versões

- Guarde o projeto num repositório **GitHub/GitLab** (privado ou público).
- Mantenha uma cópia local e outra na nuvem (OneDrive/Drive).
- Nunca edite diretamente no painel do hosting: edite, faça commit, publique.

### Atualizações sem risco

- Cada `push` gera um deploy novo; se algo quebrar, use **Deploys → Rollback**.
- Antes de mudanças grandes, crie uma *branch* e use o *deploy preview* do
  Netlify/Vercel para testar.

### Monitorização (saiba antes dos visitantes)

- [UptimeRobot](https://uptimerobot.com) ou
  [Better Stack](https://betterstack.com): monitor gratuito a cada 5 minutos,
  com alerta por e-mail/Telegram se o site cair.
- Ative notificações de deploy falhado na plataforma.
- Verifique o Search Console uma vez por mês (erros de indexação, segurança).

### Domínio e contas

- Renovação automática ligada + cartão válido + e-mail de contacto atualizado.
- 2FA no registrar, GitHub e hosting.
- **Domain lock** ativo no registrar (evita transferências não autorizadas).
- Guarde os códigos de recuperação do 2FA.

### Dependências externas

- **Google Fonts:** se falhar, o site continua legível (há *fallbacks* do
  sistema). Para eliminar a dependência, descarregue as fontes para
  `assets/fonts/` e sirva-as localmente.
- **Formspree:** se o plano gratuito atingir o limite, o formulário cai no
  modo `mailto:`. Verifique o painel do serviço periodicamente.
- **Imagens:** `assets/logo.png` e `assets/favicon.png` são locais — não
  dependem de nenhum serviço externo.

### Manutenção recomendada

| Frequência | Tarefa |
|---|---|
| Semanal | Verificar se o formulário recebeu mensagens |
| Mensal | Abrir o site, testar links, ver Search Console |
| Trimestral | Correr Lighthouse + securityheaders.com, atualizar projetos |
| Anual | Renovação do domínio, revisão de textos e contactos |

---

## 6. Testar localmente antes de publicar

```bash
# Python
python -m http.server 5500

# ou Node
npx serve .
```

Abra `http://localhost:5500`. Teste:

- tema claro/escuro e respetiva persistência;
- menu no telemóvel (Esc fecha);
- filtros de projetos;
- formulário: campos vazios, e-mail inválido, mensagem curta e envio válido;
- consola do DevTools sem erros.

---

## 7. Ficheiros de publicação incluídos

| Ficheiro | Função |
|---|---|
| `netlify.toml` | Configuração e cabeceras de segurança para Netlify |
| `vercel.json` | Cabeceras de segurança para Vercel |
| `_headers` | Cabeceras de segurança para Cloudflare Pages |
| `robots.txt` | Diretivas para motores de busca |
| `sitemap.xml` | Mapa do site (atualizar o domínio) |
| `404.html` | Página de erro personalizada |
| `.nojekyll` | Evita processamento Jekyll no GitHub Pages |
| `js/config.js` | E-mail e endpoint do formulário |

---

## 8. Resumo do caminho mais rápido

1. Criar conta no Formspree → copiar endpoint → colar em `js/config.js`.
2. Substituir projetos/testemunhos fictícios e ligar os links reais.
3. `git push` para o GitHub.
4. Importar no Netlify → deploy automático com HTTPS.
5. Ligar domínio próprio e ativar renovação automática + 2FA.
6. Configurar UptimeRobot e correr Lighthouse/securityheaders.
7. Enviar uma mensagem de teste e confirmar que chega ao Gmail.
