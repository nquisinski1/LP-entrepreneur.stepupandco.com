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
expect(html.includes("data-hero-video-trigger"), "Botão acessível do vídeo no hero ausente.");
expect(html.includes('class="hero-video-column"'), "Coluna editorial dedicada ao vídeo ausente.");
expect(html.includes('data-video-position="full-width-16-9"'), "VSL grande 16:9 não está declarada.");
expect(html.includes("Mira la invitación de Harold Mesa"), "Microcopy do vídeo no hero ausente.");
expect(/data-hero-video-trigger[\s\S]*?\.\.\/assets\/harold-on-stage\.jpg[\s\S]*?<\/button>/.test(html), "Poster oficial do vídeo no botão do hero ausente.");
expect(html.includes('id="hero-video-title"'), "Título persistente do bloco de vídeo ausente.");
expect(!/<iframe[^>]+youtube/i.test(html), "O YouTube não deve carregar antes da interação do visitante.");
expect(html.includes("54sMiHUqUC3vF18mlK8P"), "Novo formulário GHL B012026 ausente.");
expect(!html.includes("Ic4yCMY5X2zsR9G54w14"), "Formulário GHL anterior ainda está presente.");
expect(html.includes('data-form-name="B012026"'), "Nome B012026 ausente no embed GHL.");
expect(html.includes('data-height="575"'), "Altura declarada de 575px ausente no embed GHL.");
expect((html.match(/data-form-id="54sMiHUqUC3vF18mlK8P"/g) || []).length === 1, "Deve existir um único iframe do formulário GHL aprovado.");
expect(html.includes("data-registration-modal"), "Pop-up imediato de registro ausente.");
expect(/<dialog\b(?=[^>]*\bopen\b)(?=[^>]*\bdata-registration-modal\b)[^>]*>/s.test(html), "O formulário deve chegar aberto no HTML inicial, antes do JavaScript.");
expect(html.includes('aria-modal="true"'), "O pop-up deve declarar comportamento modal para tecnologia assistiva.");
expect(html.includes("data-registration-modal-close"), "Botão de fechar o pop-up ausente.");
expect(html.includes("<noscript>"), "Fallback sem JavaScript para o formulário ausente.");
expect(html.includes("form_embed.js"), "Script oficial do embed GHL ausente.");
expect(!html.includes("thank-you.html"), "Não criar thank-you local nesta LP.");
expect(css.includes("@media (max-width: 560px)"), "Breakpoint mobile principal ausente.");
expect(css.includes("prefers-reduced-motion"), "Tratamento de movimento reduzido ausente.");
expect(/\.hero-video-column\s*\{[\s\S]*?align-self:\s*start\s*;/.test(css), "Coluna do vídeo deve alinhar pelo topo do hero.");
expect(/\.hero-video-card\s*\{[\s\S]*?padding:\s*0\s*;/.test(css), "A moldura da VSL não deve reduzir a largura útil do vídeo.");
expect(/\.hero-video-stage\s*\{[\s\S]*?aspect-ratio:\s*16\s*\/\s*9\s*;/.test(css), "A VSL deve usar o mesmo formato 16:9 da primeira LP.");
expect(/\.hero-video-column\s*\{[\s\S]*?width:\s*min\(1060px,\s*100%\)\s*;/.test(css), "A VSL deve ter o mesmo limite de 1060px da primeira LP.");
expect(/\.hero-video-column\s*\{[\s\S]*?justify-self:\s*center\s*;/.test(css), "A VSL deve permanecer centralizada como na primeira LP.");
expect(html.includes("styles.css?v=2026-07-16.5") && html.includes("script.js?v=2026-07-16.5") && html.includes("config.js?v=2026-07-16.5"), "Versão de cache dos arquivos públicos está desatualizada.");
expect(css.includes(".registration-modal::backdrop"), "Backdrop do pop-up ausente.");
expect(css.includes("body.modal-open"), "Bloqueio de rolagem durante o pop-up ausente.");
expect(/\.button-small\s*\{[\s\S]*?min-height:\s*4[4-9]px\s*;/.test(css), "CTA pequeno deve ter alvo de toque de pelo menos 44px.");
expect(/\.button-primary\s*\{[\s\S]*?border-color:\s*var\(--navy\)\s*;/.test(css), "CTA brilhante deve manter borda navy em fundos claros.");
expect(js.includes("allowedAttributionKeys"), "Captura de atribuição ausente.");
expect(js.includes("first_touch") && js.includes("last_touch"), "Separação de first-touch e last-touch ausente.");
expect(js.includes("first_${key}") && js.includes("last_${key}"), "Envio de first-touch e last-touch ao formulário ausente.");
expect(js.includes("referrerUrl.origin") && js.includes("referrerUrl.pathname"), "Referrer deve ser sanitizado antes do envio.");
expect(js.includes("initializeRegistrationModal"), "Inicialização do pop-up imediato ausente.");
expect(js.includes("registration_popup_opened"), "Evento de abertura do pop-up ausente.");
expect(js.includes('dialog.hasAttribute("open")') && js.includes('dialog.close()'), "O formulário aberto no HTML deve ser promovido a modal pelo JavaScript.");
expect(js.includes('window.addEventListener("pageshow"') && js.includes('openDialog("page_restored")'), "O formulário deve reabrir quando a página volta do cache de navegação.");
expect(js.includes("dialog.scrollTop = 0") && js.includes("preventScroll: true"), "O pop-up deve reabrir sempre no início do formulário.");
expect(js.includes('registrationFrame?.addEventListener("load"') && js.includes("resetModalViewport, 350"), "O embed não deve deslocar o título do pop-up após carregar.");
expect(js.includes("initializeHeroVideo"), "Inicialização do vídeo no hero ausente.");
expect(js.includes("youtube-nocookie.com/embed/"), "Modo de privacidade aprimorada do YouTube ausente.");
expect(js.includes('pushEvent("video_started"'), "Evento de início do vídeo ausente.");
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
expect(config?.video?.youtubeId === "Jw2DXKsDuGc", "Vídeo oficial da campanha não está configurado.");
expect(config?.video?.source === "canonical_campaign_lp", "Origem do vídeo oficial não está documentada na configuração.");
expect(config?.video?.privacyEnhanced === true, "Modo de privacidade do vídeo deve estar ativo.");
expect(config?.video?.loadStrategy === "on_interaction", "Vídeo deve carregar somente após interação.");
expect(config?.video?.presentation === "large_16_9", "Apresentação grande 16:9 da VSL não está configurada.");
expect(config?.form?.formId === "54sMiHUqUC3vF18mlK8P", "Configuração ainda aponta para o formulário GHL anterior.");
expect(config?.form?.formName === "B012026", "Nome do novo formulário GHL não está configurado.");
expect(config?.form?.popupOpenOnLoad === true, "Pop-up deve abrir imediatamente no carregamento.");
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
