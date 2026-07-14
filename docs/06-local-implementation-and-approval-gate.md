# Implementação local e portão de aprovação

Data: 14 de julho de 2026.

## Estado executivo

A primeira versão funcional da landing page do empresário fundador foi construída localmente. Em 14 de julho de 2026, Nina autorizou publicar a versão atual no repositório `nquisinski1/LP-entrepreneur.stepupandco.com`. A autorização cobre o GitHub; não libera Hostinger nem tráfego.

Em 14 de julho de 2026, a copy recebeu uma segunda versão local baseada na análise dos materiais Paladar. O refinamento está documentado em `docs/08-copy-refinement-applied-for-approval.md` e continua sujeito à aprovação de Nina.

Na revisão seguinte, o hero passou a exibir uma coluna editorial dedicada ao vídeo oficial usado na landing canônica da mesma campanha (`Jw2DXKsDuGc`). O vídeo aparece no primeiro viewport em formato vertical `9:16`, alinhado ao topo do conteúdo, usa a fotografia de Harold no palco como poster e só solicita o player do YouTube após o clique. A fotografia de fundo foi reduzida a uma textura discreta para não competir com o Reel. A reutilização é uma decisão de implementação baseada na origem canônica; Nina ainda deve aprovar sua adequação específica ao empresário fundador.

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
2. copy e CTA à esquerda e Reel em coluna editorial própria à direita no desktop;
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
- vídeo oficial da campanha-base em formato vertical `9:16`, com `youtube-nocookie.com`, carregamento após clique e evento diagnóstico `video_started` sem PII;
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
