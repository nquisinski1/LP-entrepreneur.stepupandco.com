# Prontidão para GitHub e Hostinger

## Estado

Nina autorizou a publicação técnica da versão atual no GitHub em 14 de julho de 2026. O primeiro snapshot foi publicado no repositório público `nquisinski1/LP-entrepreneur.stepupandco.com`, branch `main`, commit `96077d329ac7b5a4df5220c48cdbd87b665f9b87`. Hostinger, domínio público e tráfego permanecem pendentes. O formulário GHL foi incorporado, porém continua `IMPLEMENTED_UNVERIFIED`.

## Arquitetura planejada

- Fonte de verdade: este projeto local e o repositório `nquisinski1/LP-entrepreneur.stepupandco.com`.
- Branch de produção: `main`.
- Código editável: `src/`.
- Ativos aprovados: `assets/`.
- Entrega Hostinger: arquivos estáticos na raiz servida, incluindo `index.html` e seus recursos.
- Domínio: `entrepreneur.stepupandco.com`.
- DNS: host `entrepreneur` em `DNS records`.

O tipo e o destino do registro DNS dependem da configuração real. Não criar CNAME ou A com valores estimados.

## Requisitos do registro

Antes de publicar, decidir e documentar:

1. sistema de destino do lead;
2. campos obrigatórios e opcionais;
3. consentimento, política de privacidade e finalidade do uso dos dados;
4. regras de validação e mensagens em espanhol;
5. deduplicação e tratamento de reenvio;
6. captura de UTM e página de origem;
7. confirmação na página e próximo passo;
8. alerta ou evidência de falha na entrega;
9. responsável por verificar os novos registros.

## Teste de ponta a ponta

Um registro de teste só passa quando houver evidência de:

- carregamento da página pública por HTTPS;
- CTA levando ao formulário correto;
- validação dos campos;
- envio sem expor segredos;
- criação do lead no destino aprovado;
- preservação da origem da campanha;
- confirmação clara para o visitante;
- comportamento correto em erro, duplicidade e mobile.

## Checklist da publicação no GitHub

- [x] Nina autorizou o primeiro push da versão atual.
- [ ] Implementação revisada em desktop e mobile.
- [x] Origens dos ativos registradas.
- [x] Nenhuma credencial, chave privada ou arquivo `.env` encontrado no conjunto versionável.
- [x] Arquivos AppleDouble excluídos do conjunto versionável por `.gitignore`.
- [x] Arquivos estáticos de raiz gerados e validados localmente.
- [x] Nome do repositório fornecido por Nina.
- [x] Branch de produção e estrutura estática definidas.
- [x] Commit e arquivos de raiz confirmados no GitHub.

## Checklist antes de publicar na Hostinger

- [ ] Repositório e branch corretos.
- [ ] Diretório servido confirmado no hPanel.
- [ ] DNS configurado em `DNS records` com valor real.
- [ ] HTTPS ativo.
- [ ] Página responde HTTP 200.
- [ ] HTML, CSS, JavaScript, fotos, logos e vídeo carregam sem erro.
- [ ] Formulário passa no teste de ponta a ponta.
- [ ] Eventos analíticos não duplicam conversões.
- [ ] Página ou estado de confirmação funciona.
- [ ] Plano de rollback documentado.

## Critério de go-live

Publicar somente quando conteúdo, marca, registro, segurança, responsividade, acessibilidade básica e entrega do lead tiverem aprovação e evidência. A página não está pronta apenas porque abre no navegador.
