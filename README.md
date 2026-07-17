# Masterclass A. Charly — Fundador

Projeto exclusivo da landing page para empresários fundadores que construíram suas empresas do zero.

## Resultado comercial

A página deve transformar visitantes qualificados em registros confirmados para a masterclass. O CTA público principal será **“Reservar mi lugar gratis”**.

Um clique no botão ou uma simulação local não conta como conversão. A conversão exige que o formulário:

1. valide os dados necessários;
2. envie o registro ao destino aprovado;
3. preserve consentimento e origem da campanha;
4. confirme o sucesso ao visitante;
5. permita verificar que o lead chegou ao sistema correto.

## Domínio planejado

`entrepreneur.stepupandco.com`

O host DNS planejado é `entrepreneur`. O destino CNAME ou A só será definido quando a configuração real da Hostinger for verificada.

## Estado atual

- Fase: versão `2026-07-16.12` com player VTurb e formulário GHL `A012026` publicada no site oficial.
- Prompt mestre: preservado em `docs/inputs/`.
- Briefing original: preservado em `docs/inputs/`.
- Estudo de nicho: concluído em `docs/03-founder-niche-research.md` para validação.
- Conteúdo da landing: concluído em `docs/04-founder-landing-content-for-approval.md` para aprovação de Nina.
- Modelos e direção cromática: analisados em `docs/05-lp-model-and-color-analysis-founder.md` para aprovação de Nina.
- HTML, CSS e estética: versão atual incluída no escopo autorizado para o primeiro push.
- Vídeo no hero: SmartPlayer VTurb `6a593fde4b10ae1bcb0c20b9`, fornecido por Santi Harold, incorporado em moldura grande e responsiva `16:9`.
- Formulário e CRM: formulário GHL `A012026` (`Ic4yCMY5X2zsR9G54w14`) incorporado por solicitação de Nina, com altura segura de `575px`, mas ainda sem teste ponta a ponta.
- Pop-up de registro: os CTAs abrem o único iframe GHL em um diálogo acessível. O formulário não encobre a promessa nem o vídeo na abertura e permanece `IMPLEMENTED_UNVERIFIED` até o teste real no GHL.
- Portão antes do GitHub: Nina autorizou a substituição do formulário e a publicação da versão `2026-07-16.12` em 16 de julho.
- GitHub: versão `2026-07-16.12` publicada em `https://github.com/nquisinski1/LP-entrepreneur.stepupandco.com`, branch de produção `main`.
- Hostinger: versão `2026-07-16.12` online em `https://entrepreneur.stepupandco.com/`.

## Estrutura

- `docs/00-project-charter.md`: objetivo, público, restrições, riscos e critérios de aceite.
- `docs/01-decisions-and-sources.md`: decisões, fontes obrigatórias e pendências.
- `docs/02-publication-readiness.md`: requisitos para GitHub, Hostinger, DNS e registro de leads.
- `docs/03-founder-niche-research.md`: perfil, evidência, dores, objeções, jornada e validação do fundador.
- `docs/04-founder-landing-content-for-approval.md`: copy pública em espanhol e decisões solicitadas a Nina.
- `docs/05-lp-model-and-color-analysis-founder.md`: análise dos quatro modelos, direção visual, paleta e arquitetura recomendadas.
- `docs/06-local-implementation-and-approval-gate.md`: estado da implementação, divergências P0 e itens para aprovação.
- `docs/07-conversion-potential-analysis-paladar-materials.md`: comparação dos novos materiais e riscos de conversão.
- `docs/08-copy-refinement-applied-for-approval.md`: copy refinada aplicada localmente e critérios para aprovação.
- `docs/09-github-hostinger-handoff.md`: configuração do repositório e instruções seguras para a futura conexão da Hostinger.
- `docs/10-conversion-process-paladar-v2-for-approval.md`: melhorias locais da segunda etapa e critérios de aprovação.
- `docs/inputs/`: fontes originais preservadas.
- `src/`: fonte editável da implementação.
- `assets/`: fotos e logos usados pela página.

## Portões de execução

1. **Pesquisa:** estudar o fundador com fontes verificáveis.
2. **Conteúdo:** escrever a landing pública em espanhol.
3. **Aprovação:** Nina aprova o conteúdo antes da implementação.
4. **Construção:** implementar página, responsividade, acessibilidade e formulário.
5. **Conversão:** testar o registro do navegador até o sistema de destino.
6. **Publicação:** conectar GitHub e Hostinger somente após autorização explícita.
7. **Produção:** validar domínio, HTTPS, formulário, métricas e página de confirmação.

## Regras permanentes

- Página pública em espanhol; documentação e comunicação operacional em português.
- Tratar a empresa como patrimônio e legado do fundador.
- Não inventar números, depoimentos, escassez, resultados ou credenciais.
- Diferenciar esta página da LP para CEO profissional.
- Não salvar credenciais, tokens ou senhas no repositório.
- Não publicar nem conectar um remoto sem aprovação explícita.
