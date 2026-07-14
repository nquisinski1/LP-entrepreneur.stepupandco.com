# Handoff GitHub → Hostinger

Data: 14 de julho de 2026.

## Repositório de produção

- Repositório: `https://github.com/nquisinski1/LP-entrepreneur.stepupandco.com`
- Visibilidade: público
- Branch: `main`
- Snapshot inicial verificado: `96077d329ac7b5a4df5220c48cdbd87b665f9b87`
- Tipo: site estático
- Arquivo de entrada: `index.html`
- Domínio planejado: `entrepreneur.stepupandco.com`

## Estrutura de deploy

A Hostinger deve servir a raiz do repositório. Não selecionar `src/`, `public/` ou `dist/` como diretório público.

Arquivos esperados na raiz:

- `index.html`
- `styles.css`
- `script.js`
- `config.js`
- `assets/`

`src/` permanece como fonte editável. O script `scripts/prepare-public.sh` sincroniza a fonte com os arquivos estáticos da raiz antes de cada publicação.

## Configuração recomendada no hPanel

1. Conectar o repositório `nquisinski1/LP-entrepreneur.stepupandco.com`.
2. Selecionar a branch `main`.
3. Escolher site estático ou configuração sem build, quando essa opção estiver disponível.
4. Servir a raiz do repositório; não configurar uma pasta de saída gerada.
5. Associar `entrepreneur.stepupandco.com` somente ao destino real fornecido pela Hostinger.
6. Criar o host `entrepreneur` em `DNS records`; não usar `Child nameservers`.

## Validação após o deploy

- confirmar HTTPS e HTTP 200;
- confirmar que CSS, JavaScript, logos e fotografias carregam;
- reproduzir o vídeo no desktop e no mobile;
- confirmar que o formulário exibido é `B012026` (`54sMiHUqUC3vF18mlK8P`);
- executar um registro de teste e verificar contato, workflow, atribuição e redirect;
- confirmar que nenhuma conversão é disparada apenas por clique;
- registrar evidência do teste antes de liberar tráfego.

## Estado de tráfego

Publicar o site na Hostinger não significa que o funil está pronto para anúncios. As divergências P0 de formulário, consentimento, redirect, atribuição e deduplicação permanecem descritas em `docs/06-local-implementation-and-approval-gate.md`.
