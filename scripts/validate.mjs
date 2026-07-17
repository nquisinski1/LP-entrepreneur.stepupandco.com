import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const src = path.join(root, "src");
const failures = [];

function expect(condition, message) {
  if (!condition) failures.push(message);
}

function read(relativePath) {
  const absolutePath = path.join(root, relativePath);
  expect(fs.existsSync(absolutePath), `Arquivo ausente: ${relativePath}`);
  return fs.existsSync(absolutePath) ? fs.readFileSync(absolutePath, "utf8") : "";
}

function relativeLuminance(hex) {
  const normalized = hex.replace("#", "");
  const channels = normalized.match(/.{2}/g)?.map((channel) => parseInt(channel, 16) / 255) || [];
  const linear = channels.map((channel) => (
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  ));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

function readCssColor(variable) {
  return css.match(new RegExp(`${variable}:\\s*(#[0-9a-fA-F]{6})`))?.[1] || "";
}

const html = read("src/index.html");
const css = read("src/styles.css");
const js = read("src/script.js");
const configSource = read("src/config.js");

expect((html.match(/<h1\b/g) || []).length === 1, "A página deve ter exatamente um h1.");
expect(html.includes('<html lang="es">'), "O idioma público deve ser espanhol.");
expect(html.includes('name="viewport"'), "Viewport mobile ausente.");
expect(html.includes("Reservar mi lugar gratis"), "CTA principal ausente.");
expect((html.match(/data-track-cta/g) || []).length >= 5, "CTAs rastreáveis insuficientes.");
expect((html.match(/data-open-registration/g) || []).length >= 5, "CTAs que reabrem o formulário insuficientes.");
expect(html.includes('class="hero-signals"'), "Sinais concretos do fundador ausentes no primeiro bloco.");
expect((html.match(/class="hero-signal"/g) || []).length === 3, "O hero deve apresentar exatamente três sinais concretos.");
const openingHeadlineIndex = html.indexOf("<h1>");
const openingCtaIndex = html.indexOf('data-location="hero"');
const openingVideoIndex = html.indexOf('class="hero-video-column"');
const openingSignalsIndex = html.indexOf('class="hero-signals"');
expect(html.includes('data-opening-sequence="phrase-cta-video"'), "Abertura deve declarar a sequência frase, CTA e vídeo.");
expect(openingHeadlineIndex < openingCtaIndex && openingCtaIndex < openingVideoIndex && openingVideoIndex < openingSignalsIndex, "A ordem da abertura deve ser frase, CTA, vídeo e somente depois os sinais de apoio.");
expect(html.includes('data-video-priority="primary"'), "A VSL deve ser declarada como elemento visual prioritário da abertura.");
expect(html.includes("Una invitación de Harold Mesa"), "A moldura da VSL deve identificar a invitación de Harold Mesa.");
expect(html.includes("data-mobile-sticky"), "CTA fixo mobile deve ter um contrato de visibilidade.");
expect(html.includes("data-registration-assurance"), "Microcopy de segurança do registro ausente junto ao CTA principal.");
expect(html.includes("data-registration-steps"), "Explicação do processo depois do registro ausente.");
expect((html.match(/class="registration-step"/g) || []).length === 3, "O processo de registro deve ter exatamente três passos.");
expect(/<vturb-smartplayer\s+id="vid-6a593fde4b10ae1bcb0c20b9"/.test(html), "Smartplayer VTurb aprovado ausente no hero.");
expect(html.includes('class="vturb-player-placeholder"'), "Placeholder responsivo do VTurb ausente.");
expect(html.includes("https://scripts.converteai.net/3d113d16-507e-499b-9da5-58e033768db8/players/6a593fde4b10ae1bcb0c20b9/v4/player.js"), "Script oficial do novo player VTurb ausente.");
expect(html.includes("https://cdn.converteai.net/3d113d16-507e-499b-9da5-58e033768db8/6a593e5f009a3364c95ceb77/main.m3u8"), "Preload da mídia VTurb aprovada ausente.");
expect(html.includes('rel="dns-prefetch" href="https://license.vturb.com"'), "DNS prefetch da licença VTurb ausente.");
expect(!html.includes("data-hero-video-trigger"), "Gatilho do player YouTube anterior ainda está presente.");
expect(!/<button[^>]+class="hero-video"/.test(html), "Poster clicável do vídeo anterior ainda está presente no player.");
expect(html.includes('class="hero-video-column"'), "Coluna editorial dedicada ao vídeo ausente.");
expect(html.includes('data-video-position="full-width-16-9"'), "VSL grande 16:9 não está declarada.");
expect(html.includes("Mira la invitación de Harold Mesa"), "Microcopy do vídeo no hero ausente.");
expect(html.includes('id="hero-video-title"'), "Título persistente do bloco de vídeo ausente.");
expect(!/youtube(?:-nocookie)?\.com/i.test(html), "Referência ao player YouTube anterior ainda está presente no HTML.");
expect(html.includes("Ic4yCMY5X2zsR9G54w14"), "Formulário GHL A012026 ausente.");
expect(!html.includes("54sMiHUqUC3vF18mlK8P"), "Formulário GHL B012026 anterior ainda está presente.");
expect(html.includes('data-form-name="A012026"'), "Nome A012026 ausente no embed GHL.");
expect(html.includes('data-height="575"'), "Altura declarada de 575px ausente no embed GHL.");
expect((html.match(/data-form-id="Ic4yCMY5X2zsR9G54w14"/g) || []).length === 1, "Deve existir um único iframe do formulário GHL aprovado.");
expect(html.includes("data-registration-modal"), "Pop-up de registro ausente.");
expect(!/<dialog\b(?=[^>]*\bopen\b)(?=[^>]*\bdata-registration-modal\b)[^>]*>/s.test(html), "O formulário não deve cobrir o vídeo na abertura.");
expect(html.includes('aria-modal="true"'), "O pop-up deve declarar comportamento modal para tecnologia assistiva.");
expect(html.includes("data-registration-modal-close"), "Botão de fechar o pop-up ausente.");
expect(html.includes("data-modal-value-summary"), "Resumo de valor ausente no pop-up de registro.");
expect(/data-modal-value-summary[\s\S]*?5 fuerzas[\s\S]*?7 pilares[\s\S]*?1 prioridad/.test(html), "O pop-up deve explicar o mecanismo 5-7-1 antes do formulário.");
expect(html.includes("<noscript>"), "Fallback sem JavaScript para o formulário ausente.");
expect(html.includes("form_embed.js"), "Script oficial do embed GHL ausente.");
expect(!html.includes("thank-you.html"), "Não criar thank-you local nesta LP.");
expect(css.includes("@media (max-width: 560px)"), "Breakpoint mobile principal ausente.");
expect(css.includes("prefers-reduced-motion"), "Tratamento de movimento reduzido ausente.");
expect(css.includes(".hero-signals"), "Estilos dos sinais concretos do hero ausentes.");
expect(css.includes(".registration-steps"), "Estilos do processo de registro ausentes.");
expect(css.includes(".modal-value-summary"), "Estilos do resumo de valor do pop-up ausentes.");
expect(/\.hero-video-column\s*\{[\s\S]*?align-self:\s*start\s*;/.test(css), "Coluna do vídeo deve alinhar pelo topo do hero.");
expect(/\.hero-video-card\s*\{[\s\S]*?padding:\s*0\s*;/.test(css), "A moldura da VSL não deve reduzir a largura útil do vídeo.");
expect(/\.hero-video-stage\s*\{[\s\S]*?aspect-ratio:\s*16\s*\/\s*9\s*;/.test(css), "A VSL deve usar o mesmo formato 16:9 da primeira LP.");
expect(/\.hero-video-column\s*\{[\s\S]*?width:\s*min\(1060px,\s*100%\)\s*;/.test(css), "A VSL deve ter o mesmo limite de 1060px da primeira LP.");
expect(/\.hero-video-column\s*\{[\s\S]*?justify-self:\s*center\s*;/.test(css), "A VSL deve permanecer centralizada como na primeira LP.");
expect(/\.hero-inner\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\)\s*;/.test(css), "A abertura deve apresentar frase, CTA e vídeo em uma sequência vertical.");
expect(/\.hero-content\s*\{[\s\S]*?max-width:\s*1080px\s*;[\s\S]*?justify-self:\s*center\s*;[\s\S]*?text-align:\s*center\s*;/.test(css), "Frase e CTA devem permanecer centralizados acima do vídeo.");
expect(/\.hero \.event-chip\s*\{[\s\S]*?display:\s*none\s*;/.test(css), "Informação repetida do evento não deve afastar o vídeo da primeira dobra.");
expect(/\.hero-inner\s*\{[\s\S]*?padding:\s*104px 0 64px\s*;[\s\S]*?gap:\s*18px\s*;/.test(css), "A abertura deve aproximar o vídeo da promessa e do CTA.");
expect(/\.hero h1\s*\{[\s\S]*?font-size:\s*clamp\(2\.85rem,\s*4\.6vw,\s*3\.9rem\)\s*;/.test(css), "A headline deve liberar espaço para evidenciar o vídeo.");
expect(/\.hero-video-card\s*\{[\s\S]*?border:\s*1px solid rgba\(255,\s*255,\s*255,\s*0\.22\)\s*;/.test(css), "A moldura do vídeo deve seguir o contraste discreto do modelo aprovado.");
expect(/\.hero-video-stage\s+vturb-smartplayer\s*\{[\s\S]*?display:\s*block\s*;[\s\S]*?width:\s*100%\s*;[\s\S]*?height:\s*100%\s*;/.test(css), "O smartplayer VTurb deve preencher toda a moldura 16:9.");
expect(!css.includes(".hero-video-play"), "Estilos do botão de play anterior ainda estão presentes.");
expect(css.includes(".mobile-cta.is-visible"), "CTA fixo mobile deve aparecer somente depois da abertura.");
expect(js.includes("initializeMobileStickyCta"), "Controle de visibilidade do CTA fixo mobile ausente.");
expect(html.includes("styles.css?v=2026-07-16.12") && html.includes("script.js?v=2026-07-16.12") && html.includes("config.js?v=2026-07-16.12"), "Versão de cache dos arquivos públicos está desatualizada.");
expect(css.includes(".registration-modal::backdrop"), "Backdrop do pop-up ausente.");
expect(css.includes("body.modal-open"), "Bloqueio de rolagem durante o pop-up ausente.");
expect(/\.button-small\s*\{[\s\S]*?min-height:\s*4[4-9]px\s*;/.test(css), "CTA pequeno deve ter alvo de toque de pelo menos 44px.");
expect(/\.button-primary\s*\{[\s\S]*?border-color:\s*var\(--navy\)\s*;/.test(css), "CTA brilhante deve manter borda navy em fundos claros.");
expect(js.includes("allowedAttributionKeys"), "Captura de atribuição ausente.");
expect(js.includes("first_touch") && js.includes("last_touch"), "Separação de first-touch e last-touch ausente.");
expect(js.includes("first_${key}") && js.includes("last_${key}"), "Envio de first-touch e last-touch ao formulário ausente.");
expect(js.includes("referrerUrl.origin") && js.includes("referrerUrl.pathname"), "Referrer deve ser sanitizado antes do envio.");
expect(js.includes("initializeRegistrationModal"), "Inicialização do pop-up de registro ausente.");
expect(js.includes("registration_popup_opened"), "Evento de abertura do pop-up ausente.");
expect(!js.includes("data-hero-video-trigger"), "JavaScript do player YouTube anterior ainda está presente.");
expect(!js.includes("youtube-nocookie.com/embed/"), "Carregamento do player YouTube anterior ainda está presente.");
expect(js.includes("initializeConversionStageTracking"), "Medição das etapas da narrativa de conversão ausente.");
expect(js.includes('pushEvent("conversion_stage_viewed"'), "Evento das etapas da narrativa de conversão ausente.");
expect(js.includes("IntersectionObserver"), "Observação não invasiva das etapas de conversão ausente.");
expect(js.includes("page_id: config.page?.pageId") && js.includes("build_version: config.page?.buildVersion") && js.includes("funnel_stage: config.page?.funnelStage"), "Eventos devem identificar página, versão e etapa do funil sem dados pessoais.");
expect(js.includes("dialog.scrollTop = 0") && js.includes("preventScroll: true"), "O pop-up deve reabrir sempre no início do formulário.");
expect(js.includes('registrationFrame?.addEventListener("load"') && js.includes("resetModalViewport, 350"), "O embed não deve deslocar o título do pop-up após carregar.");
expect(!js.includes("initializeHeroVideo"), "Inicialização manual do player anterior ainda está presente.");
expect(!/\b(?:Lead|QualifiedApplication|BookedCall|ClosedWon)\b/.test(js), "Evento de conversão proibido no script local.");
expect(!/\b(?:88%|87%|30\s*(?:a|–|-)\s*50%|US\$1[.,]000M|25\+|47\s+países)\b/i.test(html), "Claim quantitativo bloqueado encontrado no HTML.");
expect(!/\[(?:FECHA|HORA|INSERTAR|PENDIENTE)[^\]]*\]/i.test(html), "Placeholder editorial encontrado no HTML.");
expect(!/(?:api[_-]?key|client[_-]?secret|bearer\s+[a-z0-9_-]{12,})/i.test(html + js + configSource), "Possível segredo encontrado.");

const assetReferences = [...html.matchAll(/(?:src|href)="(\.\.\/assets\/[^"?#]+)["?#]/g)].map((match) => match[1]);
assetReferences.forEach((reference) => {
  expect(fs.existsSync(path.resolve(src, reference)), `Ativo referenciado não existe: ${reference}`);
});

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
expect(duplicateIds.length === 0, `IDs duplicados: ${[...new Set(duplicateIds)].join(", ")}`);

const internalTargets = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
internalTargets.forEach((target) => {
  expect(ids.includes(target), `Âncora interna sem destino: #${target}`);
});

const imageTags = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
imageTags.forEach((tag) => expect(/\balt="[^"]*"/.test(tag), `Imagem sem texto alternativo: ${tag}`));

const sandbox = { window: {} };
vm.runInNewContext(configSource, sandbox);
const config = sandbox.window.STEPUP_FOUNDER_LP_CONFIG;
expect(Boolean(config), "Configuração da LP não carregou.");
expect(config?.page?.audience === "founder", "Audiência da configuração deve ser founder.");
expect(config?.page?.buildVersion === "2026-07-16.12", "Versão com o formulário A012026 não está configurada.");
expect(config?.video?.loadStrategy === "smartplayer_v4", "Estratégia de carregamento do VTurb não está configurada.");
expect(config?.form?.popupOpenOnLoad === false, "O formulário não deve abrir sobre o vídeo.");
expect(config?.video?.provider === "vturb", "Provedor do novo vídeo deve ser VTurb.");
expect(config?.video?.playerId === "6a593fde4b10ae1bcb0c20b9", "ID do smartplayer VTurb aprovado não está configurado.");
expect(config?.video?.mediaId === "6a593e5f009a3364c95ceb77", "ID da mídia VTurb aprovada não está configurado.");
expect(config?.video?.source === "santi_harold_embed_2026-07-16", "Origem do novo vídeo não está documentada na configuração.");
expect(config?.video?.presentation === "large_16_9", "Apresentação grande 16:9 da VSL não está configurada.");
expect(config?.form?.formId === "Ic4yCMY5X2zsR9G54w14", "Configuração ainda aponta para o formulário GHL anterior.");
expect(config?.form?.formName === "A012026", "Nome do novo formulário GHL não está configurado.");
expect(config?.form?.iframeHeight === 575, "Altura segura do formulário A012026 deve permanecer em 575px.");
expect(config?.form?.integrationStatus === "IMPLEMENTED_UNVERIFIED", "Status do formulário deve permanecer não verificado.");
expect(config?.form?.thankYouUrl === "https://thank-you.stepupandco.com/", "Thank-you compartilhada incorreta.");
expect(Number.isFinite(Date.parse(config?.session?.startsAt)), "Data ISO da sessão é inválida.");
expect(html.includes(config?.session?.dateLabel), "Data visível diverge da configuração.");
expect(html.includes(config?.session?.durationLabel), "Duração visível diverge da configuração.");

const ctaColor = readCssColor("--cta");
const ctaHoverColor = readCssColor("--cta-hover");
const ctaActiveColor = readCssColor("--cta-active");
const ctaTextColor = readCssColor("--cta-text");
const ctaBorderColor = readCssColor("--navy");
expect(Boolean(ctaColor && ctaHoverColor && ctaActiveColor && ctaTextColor && ctaBorderColor), "Cores dedicadas do CTA não estão configuradas.");
if (ctaColor && ctaHoverColor && ctaActiveColor && ctaTextColor && ctaBorderColor) {
  expect(contrastRatio(ctaColor, ctaTextColor) >= 4.5, "Contraste do texto do CTA deve atender WCAG AA.");
  expect(contrastRatio(ctaHoverColor, ctaTextColor) >= 4.5, "Contraste do CTA em hover deve atender WCAG AA.");
  expect(contrastRatio(ctaActiveColor, ctaTextColor) >= 4.5, "Contraste do CTA ativo deve atender WCAG AA.");
  expect(contrastRatio(ctaBorderColor, "#ffffff") >= 3, "A borda do CTA deve manter contraste de componente sobre fundo claro.");
}

const rootHtmlPath = path.join(root, "index.html");
if (fs.existsSync(rootHtmlPath)) {
  const expectedRootHtml = html.replaceAll("../assets/", "./assets/");
  expect(fs.readFileSync(rootHtmlPath, "utf8") === expectedRootHtml, "index.html de raiz está fora de sincronia com src/index.html.");
  ["styles.css", "script.js", "config.js"].forEach((filename) => {
    const sourceFile = path.join(src, filename);
    const rootFile = path.join(root, filename);
    expect(fs.existsSync(rootFile), `Arquivo de raiz ausente: ${filename}`);
    if (fs.existsSync(rootFile)) {
      expect(fs.readFileSync(rootFile, "utf8") === fs.readFileSync(sourceFile, "utf8"), `${filename} de raiz está fora de sincronia.`);
    }
  });
}

if (failures.length) {
  console.error(`VALIDATION_FAILED (${failures.length})`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("VALIDATION_OK");
console.log(`assets=${new Set(assetReferences).size}`);
console.log(`tracked_ctas=${(html.match(/data-track-cta/g) || []).length}`);
console.log("form_status=IMPLEMENTED_UNVERIFIED");
