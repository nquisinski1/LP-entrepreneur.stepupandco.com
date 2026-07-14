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

const html = read("src/index.html");
const css = read("src/styles.css");
const js = read("src/script.js");
const configSource = read("src/config.js");

expect((html.match(/<h1\b/g) || []).length === 1, "A página deve ter exatamente um h1.");
expect(html.includes('<html lang="es">'), "O idioma público deve ser espanhol.");
expect(html.includes('name="viewport"'), "Viewport mobile ausente.");
expect(html.includes("Reservar mi lugar gratis"), "CTA principal ausente.");
expect((html.match(/data-track-cta/g) || []).length >= 5, "CTAs rastreáveis insuficientes.");
expect(html.includes("data-hero-video-trigger"), "Botão acessível do vídeo no hero ausente.");
expect(html.includes('class="hero-video-column"'), "Coluna editorial dedicada ao vídeo ausente.");
expect(html.includes('data-video-position="editorial-column"'), "Posição editorial do vídeo não está declarada.");
expect(html.includes("Mira la invitación de Harold Mesa"), "Microcopy do vídeo no hero ausente.");
expect(/data-hero-video-trigger[\s\S]*?\.\.\/assets\/harold-on-stage\.jpg[\s\S]*?<\/button>/.test(html), "Poster oficial do vídeo no botão do hero ausente.");
expect(html.includes('id="hero-video-title"'), "Título persistente do bloco de vídeo ausente.");
expect(!/<iframe[^>]+youtube/i.test(html), "O YouTube não deve carregar antes da interação do visitante.");
expect(html.includes("54sMiHUqUC3vF18mlK8P"), "Novo formulário GHL B012026 ausente.");
expect(!html.includes("Ic4yCMY5X2zsR9G54w14"), "Formulário GHL anterior ainda está presente.");
expect(html.includes('data-form-name="B012026"'), "Nome B012026 ausente no embed GHL.");
expect(html.includes('data-height="575"'), "Altura declarada de 575px ausente no embed GHL.");
expect(html.includes("form_embed.js"), "Script oficial do embed GHL ausente.");
expect(!html.includes("thank-you.html"), "Não criar thank-you local nesta LP.");
expect(css.includes("@media (max-width: 560px)"), "Breakpoint mobile principal ausente.");
expect(css.includes("prefers-reduced-motion"), "Tratamento de movimento reduzido ausente.");
expect(/\.hero-video-column\s*\{[\s\S]*?align-self:\s*start\s*;/.test(css), "Coluna do vídeo deve alinhar pelo topo do hero.");
expect(/\.hero-video-card\s*\{[\s\S]*?border-radius:\s*24px\s*;/.test(css), "Moldura premium de 24px do Reel ausente.");
expect(/\.hero-video-stage\s*\{[\s\S]*?aspect-ratio:\s*9\s*\/\s*16\s*;/.test(css), "O vídeo do hero deve usar formato vertical 9:16 de Reels.");
expect(js.includes("allowedAttributionKeys"), "Captura de atribuição ausente.");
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
expect(config?.form?.formId === "54sMiHUqUC3vF18mlK8P", "Configuração ainda aponta para o formulário GHL anterior.");
expect(config?.form?.formName === "B012026", "Nome do novo formulário GHL não está configurado.");
expect(config?.form?.integrationStatus === "IMPLEMENTED_UNVERIFIED", "Status do formulário deve permanecer não verificado.");
expect(config?.form?.thankYouUrl === "https://thank-you.stepupandco.com/", "Thank-you compartilhada incorreta.");
expect(Number.isFinite(Date.parse(config?.session?.startsAt)), "Data ISO da sessão é inválida.");
expect(html.includes(config?.session?.dateLabel), "Data visível diverge da configuração.");
expect(html.includes(config?.session?.durationLabel), "Duração visível diverge da configuração.");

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
