# Implementação local e portão de aprovação

Data: 14 de julho de 2026.

## Estado executivo

A primeira versão funcional da landing page do empresário fundador foi construída localmente. Em 14 de julho de 2026, Nina autorizou publicar a versão atual no repositório `nquisinski1/LP-entrepreneur.stepupandco.com`. A autorização cobre o GitHub; não libera Hostinger nem tráfego.

Em 14 de julho de 2026, a copy recebeu uma segunda versão local baseada na análise dos materiais Paladar. O refinamento está documentado em `docs/08-copy-refinement-applied-for-approval.md` e continua sujeito à aprovação de Nina.

Na revisão seguinte, o hero passou a exibir o vídeo oficial usado na landing canônica da mesma campanha (`Jw2DXKsDuGc`) em formato grande `16:9`, centralizado e com largura útil máxima equivalente aos `1060px` da primeira LP. A decisão alinha a área visual do VSL à primeira LP para comparação A/B. O poster usa a fotografia de Harold no palco e o player do YouTube só é solicitado após o clique.

Por solicitação de Nina, o formulário GHL passou a abrir imediatamente em um pop-up. A implementação usa um único iframe, permite fechar por botão, tecla `Esc` ou fundo e permite reabrir o diálogo por todos os CTAs. A abertura do pop-up não dispara `Lead`; o status continua `IMPLEMENTED_UNVERIFIED` até o registro real ser confirmado no GHL.

Os CTAs usam coral luminoso `#FF623E` com texto navy `#071321`. O contraste calculado é `6.29:1` no estado normal, `7.26:1` no hover e `4.90:1` no estado ativo. Em superfícies claras, a borda navy mantém a identificação visual do componente.

Em 16 de julho de 2026, a versão visual foi marcada como `2026-07-16.5` nos arquivos públicos para evitar que o navegador continue exibindo uma composição anterior em cache. O formulário agora chega aberto no HTML inicial, o JavaScript o promove imediatamente a modal e o evento de restauração de página o reabre quando a navegação volta do cache. O diálogo também volta ao topo sempre que abre ou reabre, inclusive após o embed GHL carregar em telas móveis.

A atribuição agora separa `first_touch` e `last_touch`, preserva UTMs, `fbclid` e IDs de campanha e encaminha landing, referrer sanitizado e timestamps ao iframe. A persistência real desses campos no contato GHL continua sem prova. `_fbp`, `_fbc` e versão/timestamp de consentimento permanecem bloqueados até a política de consentimento e o mapeamento de campos no GHL serem aprovados.

Estado correto:

- conteúdo e design: `IMPLEMENTED_UNVERIFIED`;
- formulário GHL incorporado: `IMPLEMENTED_UNVERIFIED`;
- GitHub: `PUBLISHED_TECHNICAL` em `main`, snapshot inicial `96077d3`;
- Hostinger e domínio: `NOT_STARTED`;
- tráfego: bloqueado.

O snapshot atual foi publicado tecnicamente no GitHub. Os bloqueios P0 continuam vigentes antes da Hostinger receber tráfego.

## Decisões de design aplicadas

A referência Cardone foi transferida como estrutura, não como cópia:

1. hero escuro com apresentador real;
2. copy e CTA seguidos por VSL grande `16:9`, equivalente à primeira LP;
3. data, hora e acesso visíveis imediatamente;
4. promessa específica antes do formulário;
5. faixa curta de fatos da sessão;
6. formulário no primeiro ciclo de rolagem;
7. bloco editorial de autoridade;
8. fechamento com o mesmo CTA.

A identidade permanece StepUp: navy, marfim, dourado e terracota; tipografia serif + sans; linguagem de patrimônio, legado e controle institucional.

## Conteúdo público selecionado

- Headline: `Construiste la empresa desde cero. Ahora toca construirla para que sobreviva sin ti.`
- CTA: `Reservar mi lugar gratis`.
- Data e horário usados: `5 de agosto · 7:00 p. m. · hora de Panamá`.
- Duração usada: `120 minutos`.
- Mecanismo: `5 fuerzas → 7 pilares ASM → 1 prioridad`.
- Autoridade pública: `Harold Mesa · Fundador de StepUp & Company`.

Não foram publicados percentuais, múltiplos, depoimentos, resultados, universidades, cargos anteriores ou números de experiência pendentes de prova documental.

## Conflitos resolvidos

O roteiro VSL afirma duração de uma hora em diferentes opções. A apresentação oficial declara duas horas e a campanha-base usa `120 min`. A implementação adotou 120 minutos e registra a divergência para aprovação.

A apresentação inclui claims quantitativos e credenciais que o conteúdo aprovado havia bloqueado. Eles permaneceram fora da LP.

## Integração GHL substituída para validação

Em 14 de julho de 2026, Nina solicitou a substituição do formulário anterior pelo formulário GHL:

- nome: `B012026`;
- ID: `54sMiHUqUC3vF18mlK8P`;
- URL: `https://app.stepupandco.com/widget/form/54sMiHUqUC3vF18mlK8P`;
- altura inicial do embed: `575px`.

O embed foi implementado localmente e o endpoint público respondeu com o formulário esperado. A leitura do HTML público confirmou:

- nome completo obrigatório;
- telefone obrigatório;
- correo corporativo obrigatório;
- ingresos anuales obrigatório;
- aceite obrigatório de privacidade e regras de participação no mesmo controle;
- CTA `Reservar mi lugar gratis`;
- redirect público para `https://thank-you.stepupandco.com/`.

Não foi encontrado no formulário público um opt-in opcional separado para marketing ou lembretes. O redirect visível também não transporta `cid` ou `event_id`. Workflow, upsert e criação real do contato não podem ser comprovados pela leitura do embed.

Estado correto: `IMPLEMENTED_UNVERIFIED`.

## Divergências P0 que bloqueiam tráfego

1. O contrato P1 define WhatsApp como opcional; o `B012026` exige telefone.
2. O formulário combina privacidade e regras de participação no aceite obrigatório e não apresenta opt-in opcional separado para marketing/lembretes.
3. O aviso LFPDPPP final e seu URL público ainda precisam de aprovação.
4. O redirect público aponta para a thank-you compartilhada sem `cid` ou `event_id` visíveis.
5. Upsert único, workflow único, lembretes, falha de rede e retry ainda não foram testados.
6. A persistência de UTMs, IDs de anúncio e audiência `founder` no contato GHL ainda não foi comprovada.
7. A ligação do `B012026` ao workflow, tags e segmento fundador corretos ainda precisa ser comprovada no GHL.
8. `Lead` Browser/CAPI, deduplicação e EMQ continuam sem evidência.

## O que existe no código

- HTML semântico em espanhol;
- layout responsivo e CTA mobile;
- contraste baseado na paleta já auditada;
- contador real até o horário da sessão;
- formulário GHL `B012026` com altura explícita de `575px`;
- captura local de UTMs e IDs permitidos;
- eventos locais sem PII para `landing_viewed`, `cta_clicked` e carregamento do formulário;
- vídeo oficial da campanha-base em formato grande `16:9`, com limite de `1060px`, `youtube-nocookie.com`, carregamento após clique e evento diagnóstico `video_started` sem PII;
- fallback de contagem após a sessão;
- suporte a `prefers-reduced-motion`;
- script de validação sem dependências externas;
- script para preparar arquivos estáticos na raiz antes da futura publicação.

## Escopo incluído no snapshot autorizado

O pedido explícito de publicação no GitHub inclui a versão local corrente com:

1. direção visual;
2. headline, subheadline e linguagem do fundador;
3. uso das duas fotografias de Harold;
4. vídeo oficial da campanha-base no hero e sua adequação ao segmento fundador;
5. data, horário e duração;
6. posição antecipada do formulário;
7. cinco forças, sete pilares e agenda;
8. bloco de Harold e FAQ;
9. versão desktop e mobile.

Essa autorização não transforma o formulário em `VERIFIED` e não substitui o QA de produção descrito em `docs/02-publication-readiness.md`.
