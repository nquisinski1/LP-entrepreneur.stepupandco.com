# Processo estratégico de conversão — versão 2 para aprovação

Data: 16 de julho de 2026

Página: `entrepreneur.stepupandco.com`

Estado: ajustado localmente na versão `2026-07-16.10`; GitHub e Hostinger continuam na versão publicada `2026-07-16.5` até o novo envio.

## Decisão

A landing atual continua como base. Os materiais Paladar contribuíram com princípios de reconhecimento, clareza e redução de fricção. Nenhum HTML, formulário, número ou claim desses materiais foi copiado para produção.

O objetivo permanece um registro confirmado no GoHighLevel. Abertura do popup, clique no CTA e carregamento do formulário são etapas do funil, não conversões.

## Direções avaliadas

| Direção | Leitura estratégica | Decisão |
|---|---|---|
| Reconhecimento concreto do fundador | Forte | Aplicada |
| Redução de incerteza no registro | Forte | Aplicada |
| Medição das etapas da narrativa | Forte | Aplicada |
| Hero com percentuais de perda | Fraca | Rejeitada: claims bloqueados |
| Página ultracurta | Fraca | Rejeitada: retiraria mecanismo e confiança |
| Headline dinâmica por UTM | Prematura | Adiada até existir mapa de anúncios aprovado |

## Melhorias aplicadas

### Abertura

A versão `.10` apresenta frase, CTA e vídeo nessa ordem. O vídeo usa um poster fotográfico grande de Harold no palco e play central; o YouTube só carrega após o clique. No celular, o CTA fixo preserva o acesso ao registro durante a rolagem.

### Sinais de reconhecimento

Depois do vídeo, o hero mostra três situações reconhecíveis:

- decisões sensíveis voltam ao telefone do fundador;
- clientes-chave ainda pedem sua presença;
- alguns dias de ausência mudam o ritmo da operação.

Abaixo do CTA, a página identifica o registro como gratuito e oficial da StepUp.

### Processo depois do registro

O bloco de registro explica três passos:

1. completar os dados no formulário oficial;
2. receber confirmação e acesso por email;
3. participar ao vivo com uma dependência concreta para revisar.

### Popup acionado pelos CTAs

O popup preserva o formulário oficial `B012026` e abre quando o visitante escolhe reservar seu lugar. Antes do iframe, resume a lógica da masterclass:

`5 forças → 7 pilares → 1 prioridade`.

Assim, o visitante recebe valor pelo vídeo antes de encontrar o formulário.

### Medição da narrativa

A página marca nove etapas sem capturar dados pessoais:

`promise → registration → recognition → mechanism → value → trust → qualification → objections → decision`.

Cada etapa dispara `conversion_stage_viewed` uma vez quando pelo menos 10% do bloco fica visível. Os eventos incluem a página, a versão e a etapa do funil, sem dados pessoais. Os eventos existentes continuam ativos:

- `landing_viewed`;
- `registration_popup_opened`;
- `registration_popup_closed`;
- `registration_form_loaded`;
- `cta_clicked`;
- `video_started`.

Nenhum evento local declara `Lead` ou registro concluído. A confirmação depende do GHL e da página de agradecimento.

Os eventos P0 `registration_started`, `registration_error` e `registration_completed` continuam bloqueados até o GHL expor um sinal confiável ou a thank-you confirmar o registro. Estado: `BLOCKED_ACCOUNT`. A página permanece sem tráfego pago até esse contrato ser validado.

## Claims mantidos fora

- percentuais de perda de valor;
- múltiplos de EBITDA;
- estatísticas de dependência, IA, capital ou produtividade;
- escala operacional, prêmios ou resultados de Harold sem ledger aprovado;
- escassez, limite de vagas ou gravação sem confirmação;
- promessa de resultado em prazo definido.

## Hipótese do próximo teste

Os sinais concretos e a explicação do registro devem aumentar formulários concluídos sem reduzir confiança.

Métrica principal:

`registros únicos confirmados no GHL ÷ sessões elegíveis`.

Métricas de diagnóstico:

- abertura e fechamento do popup;
- carregamento do formulário;
- CTA por posição;
- etapa mais profunda visualizada;
- início do vídeo;
- conclusão confirmada no sistema de destino.

## Limites antes do tráfego

1. Fazer um registro real controlado.
2. Confirmar contato único, workflow, email e thank-you.
3. Verificar telefone, consentimento e opt-in no formulário GHL.
4. Conectar eventos ao GTM ou à ferramenta analítica aprovada.
5. Impedir dados pessoais em URL, dataLayer e logs.

## Critério de aprovação de Nina

Nina autorizou a publicação da versão `2026-07-16.10` com:

- a sequência frase → CTA → vídeo;
- o poster fotográfico de Harold no palco e o play central;
- o vídeo como elemento visual dominante da primeira dobra;
- os três sinais do hero;
- a microcopy abaixo do CTA;
- os três passos do registro;
- o resumo `5–7–1` no popup;
- a medição anônima das etapas;
- a manutenção de todos os claims bloqueados fora da página.

Após a aprovação, a versão poderá seguir para GitHub e Hostinger. O teste de cadastro real continua obrigatório antes de tráfego pago.
