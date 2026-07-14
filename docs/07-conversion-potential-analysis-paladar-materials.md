# Análise de potencial de conversão — materiais Paladar

Data: 14 de julho de 2026

Projeto: `entrepreneur.stepupandco.com`

Status: recomendação para aprovação de Nina; nenhuma alteração aplicada à landing page.

## 1. Decisão executiva

A versão 2 é o melhor dos quatro novos materiais como fonte de copy. Ela reconhece a experiência vivida pelo fundador, preserva sua dignidade e coloca o problema na arquitetura da empresa. Mesmo assim, não deve ser publicada como está.

Os dois HTMLs não são funis funcionais. Eles contêm datas abertas, duração divergente, claims sem prova incorporada, consentimento inadequado e formulários que não criam um registro verificável no GHL. Como usam envio `GET` explícito ou implícito, também podem colocar nome, email, telefone e receita na URL se alguém tentar utilizá-los.

A LP atual continua sendo a melhor base de produção porque:

- fala diretamente com o empresário fundador;
- protege patrimônio, cultura e legado;
- usa somente claims qualitativos permitidos;
- apresenta o mecanismo `5 fuerzas → 7 pilares → 1 prioridad`;
- incorpora o formulário GHL real;
- preserva a arquitetura planejada para GitHub e Hostinger.

Recomendação: evoluir a LP atual com elementos selecionados da versão 2 somente depois da aprovação de Nina. Não substituir a página pelo `index.html` nem pelo `index_1.html`.

## 2. Objetivo, limites e critério de sucesso

### Objetivo

Avaliar se os quatro materiais aumentam a capacidade da LP de gerar registros confirmados para a Masterclass A. Charly entre empresários fundadores.

### Limite da análise

Nenhum material veio acompanhado de tráfego, sessões, registros válidos, custo por lead, taxa de presença ou resultado de teste A/B. Portanto, esta análise não mede conversão real e não prevê uma taxa de conversão.

As notas representam:

- **potencial persuasivo:** qualidade estratégica da mensagem e da experiência proposta;
- **prontidão operacional:** capacidade comprovada de produzir e medir um registro real com segurança.

### Conversão válida

Uma conversão só existe quando o envio cria ou atualiza um contato verificável no sistema aprovado, inicia o fluxo autorizado e confirma sucesso. Clique em CTA, abertura do formulário, simulação local ou redirecionamento sem confirmação não contam.

## 3. Materiais avaliados

| Material | Tamanho | SHA-256 | Função observada |
|---|---:|---|---|
| `LP-COPY-REWRITE-v1.md` | 10.057 bytes | `05960eca294f05f2c8a11a2f802c5899bf69690f8c4ad793d1908b9603f03100` | Primeira arquitetura de copy baseada em valor empresarial |
| `LP-COPY-REWRITE-v2.md` | 12.044 bytes | `a9de263e21a036be650f2c9520287c950c66941b96d2da5d84a63612ffb29486` | Revisão mais empática e orientada à dependência do fundador |
| `index.html` | 34.192 bytes | `68d8e4bb2059ff36726fae260cd789c4a7ca02c2e042ae6f60e4e1043af31662` | Protótipo visual amplo com formulário de demonstração |
| `index_1.html` | 21.561 bytes | `03a9b9d08dae73aa7421bd207a6ab33fd4f91351450ca2f970ee0d71433b1533` | Protótipo visual compacto e mais agressivo |

Os arquivos permaneceram em `Downloads` como fontes somente leitura. Eles não foram copiados para a página nem para o histórico Git.

## 4. Método de pontuação

### Potencial persuasivo — 100 pontos

| Critério | Peso |
|---|---:|
| Reconhecimento do fundador e de sua dor | 20 |
| Clareza e relevância da promessa | 15 |
| Clareza da oferta e do CTA | 10 |
| Especificidade do mecanismo e do aprendizado | 15 |
| Confiança e proporcionalidade da prova | 15 |
| Tratamento de objeções | 10 |
| Fricção e facilidade da experiência proposta | 15 |

### Prontidão operacional — 100 pontos

| Critério | Peso |
|---|---:|
| Data, hora, duração e política de gravação resolvidas | 15 |
| Claims rastreáveis e aprovados | 20 |
| Formulário real, sucesso, erro e thank-you | 25 |
| Privacidade e consentimentos separados | 15 |
| Atribuição e medição do registro confirmado | 15 |
| Ativos portáveis e implementação técnica | 10 |

As notas são julgamento estratégico documentado. Elas não são dados de mercado nem resultados de experimento.

## 5. Resultado comparativo

| Material | Potencial persuasivo | Prontidão operacional | Veredito |
|---|---:|---:|---|
| LP atual StepUp Founder | **82/100** | **58/100** | Melhor base; manter e evoluir |
| Copy v2 | **76/100** | **14/100** | Melhor fonte de reconhecimento; exige saneamento rigoroso |
| Copy v1 | **68/100** | **14/100** | Boa lógica econômica; menor identificação emocional |
| `index.html` | **65/100** | **10/100** | Referência visual, não funil utilizável |
| `index_1.html` | **61/100** | **6/100** | Compacto, mas mais agressivo e tecnicamente perigoso |

### Memória de cálculo — potencial persuasivo

| Material | Fundador 20 | Promessa 15 | CTA 10 | Mecanismo 15 | Confiança 15 | Objeções 10 | Fricção 15 | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| LP atual | 19 | 14 | 9 | 14 | 11 | 8 | 7 | **82** |
| Copy v2 | 19 | 13 | 9 | 14 | 6 | 8 | 7 | **76** |
| Copy v1 | 13 | 13 | 9 | 13 | 7 | 7 | 6 | **68** |
| `index.html` | 12 | 12 | 8 | 13 | 6 | 8 | 6 | **65** |
| `index_1.html` | 11 | 11 | 8 | 12 | 6 | 7 | 6 | **61** |

### Memória de cálculo — prontidão operacional

| Material | Fatos 15 | Claims 20 | Formulário 25 | Consentimento 15 | Medição 15 | Técnica 10 | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| LP atual | 15 | 17 | 11 | 3 | 3 | 9 | **58** |
| Copy v2 | 7 | 4 | 0 | 3 | 0 | 0 | **14** |
| Copy v1 | 7 | 4 | 0 | 3 | 0 | 0 | **14** |
| `index.html` | 3 | 2 | 0 | 1 | 0 | 4 | **10** |
| `index_1.html` | 3 | 2 | 0 | 1 | 0 | 0 | **6** |

As copies recebem zero em formulário, medição e técnica porque são especificações editoriais, não implementações. Os HTMLs recebem zero em formulário porque nenhum deles entrega um contato ao sistema aprovado.

### Leitura correta das notas

A nota de 82 da LP atual não significa “82% de conversão”. Significa que ela atende melhor aos critérios estratégicos do projeto. Sua prontidão permanece em 58 porque o formulário, o consentimento, a atribuição e os eventos ainda estão `IMPLEMENTED_UNVERIFIED`.

## 6. Avaliação individual

### 6.1 Copy v1

#### Forças

- Abre uma lacuna de curiosidade econômica: o mercado não avalia a empresa apenas pela utilidade.
- Relaciona dependência do fundador a valor patrimonial e transferibilidade.
- Organiza bem o que o participante saberá ao final.
- Mantém um CTA único e repetível.
- Trata preço, gravação e próxima etapa nas perguntas frequentes.

#### Fraquezas

- Entra pela lógica de valuation antes de criar reconhecimento emocional.
- Usa percentuais, múltiplos, escala operacional e credenciais que não estão liberados no registro de claims deste projeto.
- A hora continua como placeholder e a duração de 90 minutos conflita com os 120 minutos adotados na campanha.
- Declara escassez de coorte sem evidência operacional apresentada.
- O formulário exige WhatsApp e mistura participação, lembretes e marketing.

#### Uso recomendado

Usar apenas sua disciplina de estrutura: promessa, aprendizado, objeções e CTA. Manter a tese de valor patrimonial como argumento secundário qualitativo, sem percentuais ou múltiplos.

### 6.2 Copy v2

#### Forças

- Começa em situações reconhecíveis: telefone, decisões paradas e números que só o fundador interpreta.
- Explica que centralizar funcionou no passado; não culpa o empresário pelo crescimento da dependência.
- Define a arquitetura, e não o fundador, como o problema a ser redesenhado.
- Conecta liberdade diária, continuidade e valor do patrimônio.
- Responde melhor à objeção “ninguém faz como eu”.

#### Fraquezas

- Coloca `30% a 50%` no H1 sem prova aprovada neste projeto.
- Promete correção “em trimestres, não em anos”, o que funciona como expectativa de resultado não sustentada.
- Amplia a biografia com números e títulos ainda bloqueados: operações, pessoas, países, receita, margens, ranking e resultado em crise.
- Mantém hora aberta, duração de 90 minutos e escassez não comprovada.
- O consentimento continua unindo mensagens por email e WhatsApp ao registro.

#### Uso recomendado

Esta é a fonte prioritária para melhorar o reconhecimento do problema. Importar as cenas e o reenquadramento da arquitetura; rejeitar todos os números e promessas até existir prova documental, direito de uso e aprovação.

### 6.3 `index.html`

#### Forças

- Formulário e promessa aparecem cedo.
- A hierarquia visual é clara e responsiva.
- O navy transmite seriedade; a cor de ação está concentrada no CTA.
- Agenda, autoridade e FAQ podem ser escaneados rapidamente.
- Prevê variação de mensagem por campanha.

#### Falhas críticas

- `<form>` não define `action` nem `method`; o navegador usa a própria página e `GET` por padrão.
- Não há endpoint GHL, confirmação de contato, tratamento de falha ou thank-you válida.
- Nome, email, WhatsApp e receita podem aparecer na URL.
- Data e hora usam placeholders `{{...}}` e a duração é 60 minutos.
- A fotografia `hero-a_IMG_2914.webp` não foi empacotada com o protótipo.
- O aviso `/aviso-de-privacidad` é apenas um caminho provisório.
- O consentimento obrigatório combina privacidade, acesso e WhatsApp.
- A variação por UTM injeta claims como `87%`, `30%–50%`, `6x–8x`, `US$1.6 billones` e outros números sem gate de aprovação.
- Usa “el cuello de botella eres tú”, em conflito com o tom respeitoso definido para o fundador.
- Garante gravação e sugere prioridade/escassez sem política comprovada.

#### Veredito

Serve como referência de composição. Não deve ser levado ao repositório, GHL ou Hostinger.

### 6.4 `index_1.html`

#### Forças

- É mais curto, rápido de escanear e visualmente assertivo.
- Usa bom contraste entre navy, papel e cor de ação.
- Mantém CTA visível e formulário no primeiro bloco.

#### Falhas críticas

- Envia explicitamente o formulário para `confirm.html` com `method="get"`.
- Não cria contato no GHL e expõe dados preenchidos na query string.
- Referencia imagens fora da pasta: `../assets_founder_photos/...`.
- Repete os mesmos placeholders, claims, escassez, gravação e consentimento inadequado do outro protótipo.
- O tom mais duro aumenta o risco de rejeição entre fundadores que protegem identidade e controle.
- A duração de 60 minutos contradiz tanto as copies de 90 minutos quanto a campanha atual de 120 minutos.

#### Veredito

É o material menos seguro para aproveitamento direto. Seu valor está apenas na concisão visual.

### 6.5 LP atual StepUp Founder

#### Forças

- H1 específico para quem construiu a empresa do zero.
- Promessa coerente com cultura, identidade, governabilidade e transferibilidade.
- Reconhecimento respeitoso: centralizar foi útil antes de se tornar limitação.
- Mecanismo e agenda apoiados nos materiais da masterclass.
- Claims quantitativos e credenciais pendentes foram deliberadamente excluídos.
- Formulário oficial GHL incorporado e thank-you central configurada.
- Assets estão dentro do projeto e o conjunto está preparado para entrega estática.

#### Limitações atuais

- A abertura pode ganhar uma cena concreta da vida do fundador antes da explicação abstrata.
- O bloco de autoridade é seguro, mas ainda tem pouca prova documental visível.
- A página é mais longa que os protótipos; a leitura mobile precisa ser validada com usuários e dados.
- O formulário exige telefone, embora o padrão central determine WhatsApp opcional.
- Não existe opt-in separado para lembretes e marketing.
- O aviso de privacidade final, upsert, workflow, UTMs, `event_id`, CAPI e analytics não foram comprovados de ponta a ponta.

## 7. O que aplicar e o que rejeitar

### Aplicar após aprovação

1. **Cena concreta de dependência:** mostrar que uma viagem, uma manhã fora ou uma decisão urgente ainda devolvem tudo ao telefone do fundador.
2. **Reenquadramento sem culpa:** “el problema no es lo que construiste; es que la arquitectura todavía depende de ti para funcionar”.
3. **Maior concisão no primeiro ciclo:** promessa, situação vivida, data, CTA, confiança e formulário.
4. **Resultados de aprendizagem escaneáveis:** o participante reconhece, mede e escolhe uma prioridade.
5. **Mensagem compatível com o anúncio:** usar variações qualitativas aprovadas por campanha, sem trocar o H1 por estatísticas não comprovadas.
6. **Cor de ação única:** manter terracota apenas em CTA e estados de decisão.

### Rejeitar até prova e aprovação

- `30%–50%` de desconto de valor;
- `6x → 8x EBITDA`;
- `87%` de dependência do dono;
- números de IA, capital, tempo ou produtividade;
- operações, receita, pessoas, países, margens, rankings e prêmios de Harold;
- promessa de correção em trimestres;
- “el cuello de botella eres tú”;
- “cupos limitados” ou sala pequena sem capacidade documentada;
- promessa de gravação sem política confirmada;
- countdown que não represente uma data real;
- qualquer formulário local ou envio por `GET`;
- consentimento único para registro, marketing e WhatsApp.

## 8. Síntese recomendada para a próxima versão

### Manter

Headline atual:

> Construiste la empresa desde cero. Ahora toca construirla para que sobreviva sin ti.

Promessa atual:

> Descubre cómo convertir tu conocimiento, tus relaciones y tu control personal en una empresa gobernable, escalable y transferible, sin borrar la cultura ni la identidad que la hicieron crecer.

### Testar como ponte de reconhecimento

> Intentas desconectarte, pero las decisiones esperan, los clientes importantes vuelven a ti y ciertos números todavía necesitan tu interpretación. No es falta de equipo ni un error haber centralizado. Es la señal de que la empresa necesita convertir tu criterio en arquitectura.

Esta redação é uma proposta para teste, não uma alteração aprovada.

### Manter o mecanismo

> 5 fuerzas → 7 pilares ASM → 1 prioridad.

### Manter o CTA

> Reservar mi lugar gratis.

## 9. Plano de validação real

### Hipótese

Uma abertura que combina a promessa patrimonial atual com uma cena concreta de dependência aumentará registros confirmados sem reduzir confiança.

### Variantes propostas

- **A — controle:** hero atual.
- **B — reconhecimento:** mesmo hero, design, oferta e formulário; adicionar somente a ponte concreta aprovada.

Não testar ao mesmo tempo headline, layout, formulário e prova. Isso impediria identificar a causa da diferença.

### Métrica principal

`registros únicos confirmados no GHL ÷ sessões elegíveis da landing page`.

### Métricas secundárias

- início e conclusão do formulário;
- erro por campo e abandono;
- custo por registro confirmado;
- taxa de qualificação no P2;
- presença na masterclass;
- desempenho por dispositivo, origem e criativo.

### Guardrails

- nenhum dado pessoal em URL, dataLayer, GA4 ou logs de analytics;
- WhatsApp opcional;
- opt-in de lembretes separado;
- uma pessoa gera um contato e uma confirmação;
- nenhuma variação recebe claim que não tenha fonte e aprovação;
- tamanho da amostra e duração do teste definidos após conhecer baseline, tráfego esperado e efeito mínimo relevante.

## 10. Evidência externa usada como critério

O Google recomenda alinhar anúncio, headline, CTA e landing page, colocar informação importante cedo e tornar a ação rápida e fácil. Também recomenda formulários mobile simples, com entrada de dados limitada. Fontes: [Google Ads — Optimise your ads and landing pages](https://support.google.com/google-ads/answer/6238826/optimising-your-ad-and-landing-page?hl=en-GB) e [Google Ads — Create an effective mobile site](https://support.google.com/google-ads/answer/2549057?hl=en).

A pesquisa de usabilidade da Baymard mostra que campos obrigatórios e opcionais devem ser identificados com clareza e que pedir telefone sem explicar a finalidade pode provocar hesitação, dados falsos ou abandono. O contexto estudado é ecommerce; uso aqui como princípio de fricção e confiança, não como previsão numérica para esta masterclass. Fontes: [Required and optional form fields](https://baymard.com/blog/required-optional-form-fields) e [Explain why the phone field is required](https://baymard.com/blog/explain-phone-number-field).

## 11. Riscos e portões de decisão

| Prioridade | Risco | Efeito | Decisão necessária |
|---|---|---|---|
| P0 | Formulário atual ainda não provado ponta a ponta | Não há conversão verificável | Corrigir e testar no GHL antes de tráfego |
| P0 | Consentimento e telefone divergem do padrão | Fricção e risco de privacidade | WhatsApp opcional e opt-in separado |
| P0 | Claims dos novos materiais sem ledger aprovado | Perda de confiança e risco de publicação | Manter bloqueados |
| P1 | Duração aparece como 60, 90 e 120 minutos | Confusão e abandono | Preservar 120 até nova aprovação oficial |
| P1 | Política de gravação não definida | Promessa inconsistente | Confirmar antes de mencionar |
| P1 | LP atual pode estar longa no mobile | Abandono potencial | Validar com teste e dados reais |

## 12. Critério de aprovação para Nina

Nina pode aprovar separadamente:

1. manter a LP atual como base;
2. incorporar a ponte de reconhecimento inspirada na copy v2;
3. manter fora todos os números, escassez e credenciais listados;
4. usar os HTMLs apenas como referência de concisão e hierarquia;
5. avançar depois para uma revisão controlada do HTML atual;
6. preservar o bloqueio de GitHub, Hostinger e tráfego até o QA P0.

## 13. Revisão adversarial

Antes de concluir, a recomendação foi confrontada com o objetivo original, o padrão central do funil e os quatro materiais.

- **Possível objeção:** a copy v2 parece mais forte, então deveria substituir o hero.
  **Resposta:** ela chama atenção, mas depende de um percentual não aprovado e aumenta o risco de desconfiança. Reconhecimento forte sem prova fraca é a síntese mais segura.

- **Possível objeção:** um formulário mais curto sempre converte mais.
  **Resposta:** menos fricção tende a ajudar, mas a StepUp também precisa de registro válido e dados mínimos para o fluxo. A decisão deve ser testada, não presumida.

- **Possível objeção:** o HTML compacto está pronto porque abre no navegador.
  **Resposta:** abrir não equivale a registrar. Sem GHL, confirmação, consentimento, atribuição e QA, ele não cumpre a conversão principal.

- **Fraqueza restante:** não há dados reais deste público.
  **Correção:** tratar esta análise como seleção de hipótese e medir somente após o funil P0 estar verificado.

## Conclusão

O ganho mais promissor não está em uma nova estética nem em uma headline com números. Está em combinar a base segura da LP atual com o reconhecimento concreto da copy v2. Essa síntese aumenta relevância sem sacrificar confiança, patrimônio, identidade ou governança.
