# Histórico

## 17/12/2026 — LAB: retomada progressiva da marcha lenta

- Base: d2a468b, núcleo 36-lab2. Revisão: studio-research-36-lab3. Commit: 1ad52aa, em 17/12/2026. Somente laboratório.
- Correção: removida a saída binária do corte em 16% da faixa idle–redline, que podia devolver a combustão perto de 1.900 RPM numa base com lenta de 850. A recuperação agora usa faixa relativa à marcha lenta, curva progressiva, histerese e suavização assimétrica; reacelerar continua recebendo resposta rápida.
- Continuidade: mistura combustível/bombeamento suavizada por amostra, sem degraus de bloco. Estado de combustão e bombeamento fixado no início de cada evento por cilindro/rotor, evitando alterar a forma de um pulso em andamento. Detecção de desaceleração expressa em RPM/s, independente da taxa de amostragem.
- Validação: 236 testes aprovados, incluindo regressões de recuperação independente da rotação máxima, retorno estabilizado e envelope por evento; teste obrigatório do núcleo aprovado. Traços antes/depois em oito bases/ciclos registrados em idle-return-validation.json. No I5 de referência, a recuperação de 2% começou perto de 1.213 RPM, antes perto de 1.912; são resultados do modelo, não calibração real.
- Compatibilidade/limites: ganho, pedal, endereço da bancada e modo anterior preservados. Recarregar a aba atual com Ctrl+F5. Main, Pages e conector estáveis inalterados; avaliação auditiva pelo usuário ainda necessária.

## 17/12/2026 — LAB: ronco preservado na desaceleração

- Base do laboratório: 05a1647, núcleo 36-lab1. Núcleo corrigido: studio-research-36-lab2. Commit: ac9a685, em 17/12/2026. Alteração restrita ao laboratório.
- Correção: o corte de combustível removia a fonte de combustão e deixava um pulso residual muito fraco; admissão/turbo dominavam a soltada. Fonte motorizada agora representa, de forma procedural, a abertura das válvulas/janelas e o bombeamento periódico de ar pela mesma rede de escape. Não reativa combustão nem adiciona estalos.
- Consistência: corrigida também a cauda da fonte que escapava da atenuação de combustível fora da janela principal. Batida diesel acompanha a energia de combustão em vez de manter impactos completos durante o corte. Gasolina 2T sem corte mantém o resultado anterior; modo anterior/legacy preservado.
- Validação: 234 testes aprovados, teste obrigatório do núcleo aprovado e regressões para pulso de bombeamento, ausência de combustão residual e desaceleração por pedal. Comparadas 26 bases antes/depois em trajetória de desaceleração, com efeitos silenciados para isolar as fontes. No I5, escape/admissão passou de −1,9 para +13 dB na janela medida; sem alteração do ganho global. Relatório overrun-validation.json preserva método e dados das duas revisões.
- Compatibilidade/limites: endereço local e calibração do pedal mantidos. Recarregar a aba existente com Ctrl+F5 para atualizar módulos/worklet. Main, Pages principal e conector estável preservados. Avaliação auditiva e teste com pedal físico pendentes; não é medição de pressão real nem teste no jogo.

## 17/12/2026 — LAB: núcleo comum de giro, carga e escuta

- Base da branch: f611e4f. Núcleo experimental studio-research-36-lab1; main, Pages principal, conector e instaladores estáveis não são atualizados. Commit do laboratório: bd89e90, em 17/12/2026.
- Fonte compartilhada: mapa nominal contínuo de giro/carga, envelopes por evento e variação correlacionada condicionada ao regime, para todas as bases. Diferenças explícitas entre 4T, 2T, diesel uniflow e rotativos; sem ajustes por marca/modelo. Comando/VVT deslocam referências nominais dos eventos, sem substituir geometria por EQ.
- Transientes: soltadas progressivas a gasolina acionam alívio uma vez por evento; volume do turbo deixa de controlar pressão/enchimento. Overrun exige queda de giro e baixa carga, preserva baixa carga estável e respeita carburadores; retomada suavizada. Não é uma ECU ou modelo de torque calibrado.
- Referência de nível: novos projetos LAB usam +5 dB em todas as famílias, incluindo Wankel; sem normalização/AGC por captura. Ganhos de projetos existentes não são reescritos. Modo legacy mantém o processamento anterior para comparar o mesmo motor/controles; renders históricos preservados.
- Escuta: Fonte direta transparente e Cabine aproximada em camada posterior ao motor. Perspectiva acompanha A/B, projetos e renders de mistura; stems pré-master preservam a fonte. Cabine é filtro procedural, sem IR de um carro real.
- Laboratório: 26 bases genéricas disponíveis em Projetos, seleção normal de arquitetura/ciclo mantida, botões Núcleo novo/anterior e Fonte direta/Cabine aproximada em Projeto e saída. Mantidos endereço local e calibração do pedal; ativação recuperada exige pedal solto. Estado anterior da bancada é guardado antes da primeira abertura desta revisão.
- Validação: 232 testes aprovados na fonte isolada e teste obrigatório do núcleo aprovado. Matriz de 26 bases × 4 condições × 2 modelos: 208 comparações, finitas e dentro da margem do monitor, cadência preservada; proteção de pico não atuou nos 104 pontos do modelo novo a +5 dB. Testados 48/96 kHz, alívio em rampa, VVT, overrun e transparência da perspectiva. Chromium confirmou troca I5→W16, A/B de núcleo, escuta, partida e pedal simulado (82%, giro acima de 1.500 RPM); desktop e 390 px sem sobreposição dos controles sobre o motor. Não equivale a teste do pedal físico.
- Limites: relações semiempíricas, sem curvas medidas de pressão/injeção, transferência acústica real ou aprovação auditiva. Backend 35 recusa projetos do núcleo 36 até existir conector compatível; este laboratório usa o renderizador do navegador. Sem novo teste no jogo.

## 17/12/2026 — Laboratório: primeiras reconstruções por onboard

- Base pública preservada: 26fcac1. Experimento restrito à branch soundworks-audio-lab, núcleo studio-research-35 inalterado. Commit do laboratório: 0ebda8e, em 17/12/2026; não é atualização do Pages principal.
- Referências: onboards do Audi RS3 2019 e Corvette Z06 LS7 2007 (Tedward, captura anunciada como binaural) e Ferrari F12berlinetta (AutoTopNL). Dimensões nominais documentadas; geometria de admissão/escape e comandos são aproximações. Ordem F140 FC não verificada, sequência V12 do editor mantida explicitamente como hipótese.
- Reconstruções: três configurações iniciais e três ajustadas, seis WAVs próprios PCM24 mono/48 kHz de oito segundos. Fixtures com características espectrais agregadas e script reproduzível usando apenas controles existentes; 32 candidatos amplos e 24 locais por motor. Dois pontos usados no ajuste e um reservado na mesma gravação.
- Resultados: distância espectral normalizada no ponto reservado RS3 2,82→3,68 dB, Z06 3,68→1,87 dB e F12 11,97→4,81 dB. Não são percentuais de fidelidade nem aprovação auditiva. RS3 piorou fora dos pontos ajustados; dutos/controles atingiram limites da busca. F12 tem vento/rodagem relevantes e não permite atribuir toda a diferença ao motor.
- Compatibilidade/licença: nenhum áudio ou vídeo externo incluído no repositório, nos WAVs ou presets. Referências usadas temporariamente em análise local; só links, dados técnicos e características numéricas agregadas acompanham o laboratório. Projetos e bases padrão preservados.
- Validação e limites: seis WAVs conferidos; configurações válidas; núcleo existente aprovado; os 12 WAVs/JSONs foram reproduzidos byte a byte em segunda execução. RPM inferido por ordens e plausibilidade visual, sem telemetria sincronizada; carga assumida. Pontos curtos, mesma gravação e espectro por bandas não validam transientes, identidade perceptiva ou acústica da cabine. Sem teste novo no jogo.

## 17/12/2026 — Changelog na página do Toolkit

- Base publicada: cb42570 (registro 26fcac1). Commit publicado: fd8e463, em 17/12/2026.
- Interface: nova seção Changelog no menu e na busca, com seis atualizações publicadas, detalhes expansíveis e acesso à instalação. Atualização mais recente aberta inicialmente.
- Compatibilidade: funciona sem conector. Soundworks, áudio, projetos, instaladores e Runtime preservados nas versões publicadas. Histórico exibido exige atualização editorial nas próximas entregas.
- Validação: compilação e 11 testes de Toolkit/editor aprovados; prévia local aprovada pelo usuário.


## 17/12/2026 — Afinação sem atalhos de teste

- Base publicada: fcb5de2. Removidos os botões de teste Abrir ronco e Abertura anterior, além dos seus eventos. Abertura continua ajustável pelo dial existente.
- Compatibilidade: sem alteração do processamento de áudio, valores padrão ou projetos salvos. Núcleo studio-research-35 mantido. Commit publicado: cb42570, em 17/12/2026. Validação: 225 testes aprovados, inicialização da UI e núcleo conferidos; hashes e conteúdo dos instaladores verificados.

## 17/12/2026 — Tutorial em destaque e opções de virabrequim

- Base anterior publicada: 35eba9a (interface CCC) e 75de2df (Soundworks). Núcleo studio-research-35 mantido. Commit da entrega: 4758a07; distribuição de 17/12/2026.
- Tutorial: apresentação central na primeira entrada, fundo escurecido e ação principal para começar. Guia flutuante com navegação fixa, destaque do controle, recolher e retomar na mesma etapa; acesso pelo Toolkit retoma o progresso. Sem áudio automático ou alteração do motor. Conferido também em tela de 390 px.
- Mecânica: opções cinemáticas para todas as disposições de pistões aceitas, em 2T e 4T, nas duas numerações. Mantidos os perfis anteriores. Adicionados paralelo 180°/270°, referência regular com pinos individuais e V com pinos compartilhados; neste último a cadência depende do ângulo entre bancadas. Perfis incompatíveis são bloqueados. Rotativos conservam eixo excêntrico, sem virabrequim de pistões.
- Didática: direções dos pinos por cilindro e ordem de combustão identificadas separadamente. Diagramas extensos usam várias linhas. Referências cinemáticas não calculam massas, contrapesos, balanceamento ou viabilidade de fabricação; nenhuma garantia de correspondência a um motor comercial.
- Compatibilidade: projetos, sugestões Caetech e sons aprovados não são alterados automaticamente. Selecionar outro perfil pode mudar ordem e cadência. Site, Studio, conector e instaladores atualizados; Runtime preservado. Layout compacto do CCC preservado.
- Validação: 225 testes aprovados, incluindo cobertura das contagens, arquiteturas, ciclos e numerações, incompatibilidades e diferença de áudio entre cadências. Núcleo aprovado em teste separado. Tutorial validado no Chromium em desktop, móvel e iframe; sem teste novo no jogo.

## 17/12/2026 — CCC integrado com mais espaço

- Referência publicada registrada anteriormente: 75de2df, distribuição de 17/12/2026. Commit da entrega web: aa2988a; publicação de 17/12/2026.
- Interface: CCC usa a mesma estrutura compacta do Soundworks, com cabeçalho reduzido, seletor de carro e navegação sempre acessíveis. Lateral inicia recolhida nas duas áreas de criação, com preferência de expansão própria, preservada entre elas; as demais áreas mantêm a preferência anterior. Aplicar tela ao carro retorna à instalação.
- Correções: ponte deixa de ocultar o cabeçalho inteiro do CCC e preserva os seletores de Cluster/Multimídia e as ações. Margens e painéis laterais ficam menores; iframe usa a altura restante, sem o mínimo antigo de 620 px. Conexão usa barra compacta.
- Navegação: Soundworks recebe ícone de motor; criador recebe mostrador com ponteiro.
- Compatibilidade: publicação restrita à interface web do Toolkit e à ponte do editor incorporado. Conector, instaladores, projetos, exportação, DSP e Runtime mantidos nas versões já publicadas.
- Validação: testes existentes de integração do editor aprovados; sintaxe do JavaScript e dos CSSs conferida com VM/esbuild. Limites: navegador indisponível nesta sessão; falta conferência visual e não houve teste no jogo.


## 17/12/2026 — Sugestões Caetech a partir dos JSONs do autor

- Base anterior publicada: efbe174, registro 5e1134f. Núcleo studio-research-35 mantido; mudança de catálogo/interface. Commit da entrega: 75de2df; distribuição de 17/12/2026.
- Base recebe Sugestões Caetech com CAETECH EVO3 1.5VR, CAETECH 2.5L 5CORE e Caetech 2.9 Flat6 EVO, copiados dos JSONs exportados pelo autor. Não são reconstruções das bases genéricas.
- Carregamento preserva arquitetura, dimensões, sequência, admissão/escape, timbre, efeitos e mixer. Ganhos próprios mantidos em 5 / 4,7 / 4,2 dB, sem somar novamente o acréscimo das bases padrão. Cada abertura cria um projeto independente e conserva o anterior.
- JSONs originais ficam preservados no catálogo; versões anteriores passam pela migração normal do Studio e usam o núcleo atual. Evitado arredondamento involuntário ao salvar um formulário carregado sem alterações. Não há garantia de render bit a bit entre núcleos históricos diferentes.
- Sugestões incluídas no site, Studio integrado, conector e instaladores. Sem mudança no DSP, na partida ou no Runtime.
- Validação: 224 testes aprovados; regressões cobrem catálogo, clonagem independente, ganhos, determinismo e margem. Chromium confirmou os três projetos, monitor em 80%, projeto anterior preservado, ganho do autor e layout de 390 px sem overflow/erros JS.

## 17/12/2026 — Volumes iniciais das bases

- Base anterior publicada: 0bcc1f3, registro 2433263. Núcleo studio-research-35. Commit da entrega: efbe174; distribuição de 17/12/2026.
- Bases padrão recebem acréscimo de 5 dB no ganho de timbre: comuns em +5 dB, Wankel em +17 dB a partir dos +12 dB anteriores. A operação não se acumula ao selecionar a mesma base novamente.
- Monitor inicia em 80%. Continua controlando só a escuta, sem alterar o WAV. Faixa do ganho de timbre ampliada para −12/+18 dB, com a proteção de pico existente.
- Compatibilidade: projetos e referências anteriores mantêm seu ganho; não há migração automática de volume. Site, conector e instaladores recebem o mesmo núcleo para geração compatível.
- Validação: 222 testes aprovados e regressões de seleção/ganho; valores iniciais e preservação de projeto conferidos na bancada compilada. Sem novo teste no jogo.

## 17/12/2026 — Soundworks revisado integrado ao Toolkit

- Base anterior publicada: c9905f6, registro b82e812 (16/12/2026). Núcleo studio-research-34. Commit da entrega: 0bcc1f3; distribuição de 17/12/2026.
- Motores e som: fontes revisadas passam a ser as bases do editor; famílias V, VR, W, Flat, Wankel, gasolina 2T e diesel têm os tratamentos desenvolvidos na bancada. Construção manual reúne as funções documentadas do Automation/MotoMod sem impor seu catálogo. Admissão própria com sete perfis, filtro, dutos, plenum/ITB e percurso variável; escape por perfis e componentes. V/virabrequim, sequência e intervalos têm identificação própria. Revisão da gasolina 2T e partida ainda dependem da avaliação auditiva do usuário.
- Interface: etapas na timeline com motor central persistente, flat dark do DS, escolhas ilustradas, esquema VR intercalado/cabeçote comum, START/STOP por pressão sustentada e som de partida usando a definição ativa. Gamepad/pedal, controles condicionais e mixer continuam separados por função.
- Tutorial: Primeiro som com seis passos e Tour completo com 14; instruções curtas, exercícios, dicas, retorno ao ponto salvo e atalho Mostrar na tela. O guia não muda parâmetros nem inicia áudio. Toolkit e tutorial geral abrem o guia integrado diretamente; deixam claro o que funciona sem conector e o que exige preparação para o Assetto.
- Integração/distribuição: módulos atuais incluídos na bancada embutida, site, conector e instaladores Linux/Windows. Cache da página do Studio, estilos e módulos usa identificador da mesma entrega. Corrigida coluna implícita do conteúdo em tela pequena; removida barra vazia do Studio integrado no desktop. Runtime mantém seu canal e pacote anteriores.
- Compatibilidade: projetos antigos conservam sua fonte; biblioteca local pertence ao navegador/origem, com JSON para portabilidade. A geração do banco exige Studio e conector no mesmo núcleo. Para aplicar no carro, use o instalador atualizado, encerre o conector antigo, reconecte e recarregue a página. A partida é da bancada e não entra automaticamente nos WAVs contínuos.
- Validação: 222 testes aprovados. Chromium verificou tour completo sem alterar motor, atalhos do Toolkit, comunicação com iframe, partida integrada, uso sem conexão e tela de 390 px. Checksums e módulos do conector/payloads dos instaladores conferidos. Sem novo teste no jogo, no Windows nativo ou de equivalência auditiva calibrada.

## 16/12/2026 — Edição do corte de giro no Soundworks

- Base anterior publicada: f1da432, registro b3f3c1a (15/12/2026). Commit publicado: c9905f6, em 16/12/2026; GitHub Actions concluído e controles/manifesto conferidos no Pages. Refino dos motores em V segue local.
- Corte: cadência de 0–30 Hz, profundidade, irregularidade e retorno gradual de até 200 ms. Ajustes entram no preview, projetos/JSON e render offline; estalos continuam independentes.
- Compatibilidade: projetos antigos preservam o comportamento; cadência zero mantém supressão contínua. Núcleo studio-research-12; site, conector e instaladores Windows/Linux atualizados juntos. Backend e Runtime anteriormente publicados preservados.
- Validação: 160 testes aprovados; DOM simulado e render determinístico, sem avaliação auditiva, visual ou teste no jogo. Conferidos hashes, arquivos do conector e payloads dos instaladores.
- Limites: supressão paramétrica de eventos, sem ECU calibrada. Forma das curvas do escape só altera áudio ao mudar comprimento; não simula turbulência/contrapressão.

## 15/12/2026 — Reinstalação do Runtime original sem token

- Base anterior publicada: 7ef3af5; registro fb6a816. Commit desta atualização: f1da432; publicação em 15/12/2026.
- **Diagnóstico:** hash informado pelo usuário para CaetechControls.lua coincide exatamente com o arquivo original do manifesto oficial do Runtime, enquanto o recibo esperava a cópia personalizada com token local.
- **Correção:** preparação aceita também os bytes originais do pacote de Runtime baixado e verificado, permitindo personalizar o token com backup mesmo quando o recibo descreve uma cópia anterior. Nenhuma dispensa genérica de verificação: arquivos diferentes do recibo e das versões oficiais verificadas permanecem protegidos.
- **Distribuição:** preparação web, conector e instaladores completos Windows/Linux recompilados; download continua centralizado no GitHub Pages. Canal do Runtime preservado.
- **Validação:** 153 testes aprovados, com regressão cobrindo troca de token, recibo antigo, arquivo original sem token, backup dos bytes originais e recusa de edição externa. Checksums e conector interno dos instaladores conferidos. Sem acesso ao PC do Manarim ou execução nativa Windows.
- **Limites:** esta correção não resolve nem classifica o alerta do Defender; análise de segurança continua pendente. Não é necessário apagar o Lua ou os recibos para resolver o caso reproduzido.

## 15/12/2026 — Reinstalação após atualização automática do Runtime

- Base anterior publicada: a6385ab; registro b9c358c. Commit desta atualização: 7ef3af5; publicação em 15/12/2026.
- **Correção:** para arquivos do Runtime, preparação usa o recibo atual de installation.json antes do registro histórico de preparação. Atualização legítima pelo conector, inclusive mudança do token local, não é mais confundida com edição externa ao reinstalar.
- **Proteção:** conteúdo que difere do recibo vigente e do pacote de destino continua bloqueado. Backups preservam os bytes anteriores; recibo de Runtime não autoriza mudanças no conector.
- **Distribuição:** preparação web, conector e instaladores completos Windows/Linux recompilados; Runtime mantém seu canal e pacote existentes.
- **Validação:** 153 testes aprovados. Regressão reproduzida com a regra antiga e aprovada com a nova; testadas mudança de token entre instalação, atualização e reinstalação, backup e recusa de alteração externa. SHA-256 e conector interno dos dois instaladores conferidos. Sem acesso ao PC do Manarim, execução nativa Windows ou teste no Assetto.
- **Atualização:** baixar o novo instalador; não apagar o Lua nem os registros de instalação para contornar o bloqueio. Alterações realmente externas continuam exigindo investigação e preservação.

## 15/12/2026 — Sincronização do Studio e conector

- Base anterior publicada: 2e0f76e; registro 1440c67. Commit desta atualização: a6385ab; publicação em 15/12/2026.
- **Inicialização:** conector aberto só é reutilizado se protocolo e versão do núcleo de áudio coincidirem com os instalados; processo antigo é encerrado pela rota autenticada antes de iniciar o novo. A versão anunciada é capturada ao iniciar o processo.
- **Geração:** site consulta a versão do renderizador antes de iniciar; diferenças mostram as versões do Studio e conector, com orientação de atualização/reinício. Conector também recusa incompatibilidade antes de criar worker/arquivos. Removida a orientação genérica de apenas salvar o projeto quando o problema é entre componentes.
- **Cache:** módulos, workers e worklet web usam a mesma revisão nos URLs, calculada a partir da distribuição Soundworks, evitando mistura entre módulos antigos e novos.
- **Distribuição:** site, conector e instaladores completos Windows/Linux recompilados. Núcleo mantém studio-research-11; nenhuma migração destrutiva de projetos.
- **Validação:** 152 testes aprovados; regressões de versões iguais/diferentes, conector antigo e recusa antes do worker. Chromium confirmou uma revisão única para módulos/worklet, persistência e áudio iniciado sem erro. SHA-256 e conector interno dos dois instaladores conferidos. Sem compilação FMOD nativa Windows ou teste no Assetto.
- **Atualização:** fechar o conector antigo, executar o novo instalador e recarregar o site. Salvar projeto não substitui a atualização do conector. Permissões EPERM do Windows permanecem uma questão local.

## 15/12/2026 — Efeitos do Soundworks e preparação do ID

- Base anterior publicada: 96cbae1; registro c051b67. Commit desta atualização: 2e0f76e; publicação em 15/12/2026.
- **Efeitos:** ajustes simples de tom/sopro do compressor, intensidade do assobio mecânico do supercharger, tom/duração da blowoff, tom/cauda/frequência dos estalos e tom da wastegate. Persistem em projetos, JSON, undo/A-B e renderização pelo núcleo compartilhado.
- **Supercharger:** ordens tonais ligadas ao eixo e à polia, harmônicos com redução antes de Nyquist e perfis distintos de Roots, parafuso e centrífugo. Sem alegação de equivalência a gravações reais; avaliação auditiva pendente. Núcleo studio-research-11; reabrir e salvar projetos antigos antes de exportar.
- **Preparação do carro:** ID incompatível é mostrado antes de gerar, com atalho para Ajustes do carro. Mesmo com conector anterior, a interface impede a tentativa incompatível.
- **Instalação/restauração:** Soundworks pode ser instalado após reparo/normalização de áudio, preservando backups separados e conferindo arquivos do reparo. Restaurar primeiro Soundworks e depois o reparo; alterações externas continuam protegidas. A normalização permanece uma ação explícita e renomeia a pasta do carro.
- **Distribuição:** site, conector e instaladores Windows/Linux recompilados; instalar conector atualizado para a correção dos backups. FMOD/SDK e CSP seguem os requisitos existentes.
- **Validação:** 150 testes aprovados. Testes novos verificam efeito dos controles sem mudar pressão, duração/frequência, ordens ligadas à polia, estabilidade em 48/96/192 kHz, persistência/importação antiga e ciclo normalizar → instalar → restaurar. Chromium: nove controles, persistência/reabertura, supercharger, reprodução iniciada sem erro e 390 px sem overflow. SHA-256 e pareamento dos dois instaladores conferidos. Sem audição pelo agente, compilação FMOD nativa Windows ou teste no Assetto. Bloqueios do Windows (EPERM) ao renomear pastas ainda exigem liberar o acesso local; esta atualização não elimina esse impedimento.

## 15/12/2026 — Mais espaço para o Soundworks

- Base anterior publicada: 0cd5fd5; registro b9be7b7. Commit desta atualização: 96cbae1; publicação em 15/12/2026.
- **Interface:** conexão compactada em uma faixa de 40 px no desktop, com ajuda e recuperação acessíveis; mensagens de andamento e erro continuam visíveis.
- **Soundworks:** requisitos e preparação movidos para o painel Aplicar no carro, liberando espaço para o Studio.
- **Compatibilidade:** ajustes restritos ao Soundworks; ações de instalação e conexão preservadas. Site, conector e instaladores recompilados.
- **Validação:** Chromium em 1440×900: Studio com 728 px de altura e preparação acessível ao abrir o painel; em 390×844, sem overflow horizontal. Sem teste no Assetto.

## 15/12/2026 — Orientação ao abrir o conector sem Node

- Base anterior publicada: 4fa87f2; registro posterior 743d7e1. Commit desta atualização: 0cd5fd5; publicação em 15/12/2026.
- **Correção:** inicializador Windows procura primeiro o Node portátil; se não houver Node disponível, explica como obter e executar o instalador completo em vez do erro genérico de comando não reconhecido.
- **Instalação:** LEIA-ME orienta a não extrair os ZIPs internos de payload. Instaladores completos já incluíam Node; conteúdo do print corresponde ao conector separado.
- **Compatibilidade:** preservado uso do Node do sistema no conector manual; Windows/Linux x64, backup e restauração mantidos.
- **Validação:** nove testes de instalação, inicialização e conexão aprovados; pacotes recompilados, SHA-256, presença do executável portátil e inicializador interno conferidos. Sem execução nativa no Windows ou teste no Assetto.

## 14/12/2026 — Correção do instalador com Soundworks

- Base publicada: 5165c2d (distribuição 5c5b846). Commit da correção: 4fa87f2; publicação de 14/12/2026.
- **Instalação:** pasta soundworks/ aceita na validação do pacote; resolve “Arquivo não permitido: soundworks/index.html”. Instaladores completos Windows/Linux, conector e preparação pelo navegador recompilados.
- **Compatibilidade:** preservadas verificações de caminhos, SHA-256, limites, backup e restauração. Runtime permanece no canal existente.
- **Validação:** 144 testes aprovados; checksums e manifestos dos dois instaladores conferidos. Instalador Linux compilado concluiu instalação em pasta temporária com CSP simulado. Sem execução nativa no Windows ou no Assetto.


## 14/12/2026 — Soundworks e navegação integrada

- Commit da distribuição: 5c5b846; publicação de 14/12/2026.
- Base publicada: 548bb08 (registro 1517e62). Distribuição e instaladores Windows/Linux recompilados; Runtime permanece no canal existente.
- **Soundworks:** Studio de síntese de motor, bancadas, escapes com curvas, turbo/supercharger, alívio, estalos e controles de organicidade; bases de motor e referência V8 Aston agressivo. Projetos JSON, monitoramento no navegador e acelerador por gamepad/G29.
- **Aplicar no carro:** geração via AC Audio SDK 1.9 e FMOD Studio 1.08.12, verificação e instalação de banco com backup/restauração; ganhos separados para motor, efeitos, câmbio e trocas, lembrados por carro. Requer gerar e reinstalar para aplicar novos ajustes de áudio.
- **Interface:** Criador e Soundworks integrados ao espaço de trabalho, lateral de aplicação recolhível, topo compacto, cards legíveis, navegação por tarefas, busca Ctrl/Cmd K e menu recolhível com persistência e movimento do DS. Movimento reduzido respeitado.
- **Preparação:** requisitos visíveis antes de gerar; links oficiais para FMOD, recuperação do SDK pela Steam, CSP e Wine. FMOD requer login e escolha da versão antiga; SDK acompanha o jogo. Orientação sobre backup de mods antes de verificar arquivos pela Steam. FMOD/SDK não são incluídos no instalador.
- **Correção de publicação:** workflow passa a incluir soundworks/ no GitHub Pages.
- **Compatibilidade e limites:** instalar conector atualizado; no Linux, geração requer Wine e prefixo indicado no guia. Sem novo teste nativo Windows/Zen/Firefox nesta entrega. Valnez relatou aprovação do som no Assetto durante o desenvolvimento; não é teste em pista pelo agente nem validação de todos os carros. Referência Aston é síntese, não gravação ou medição do carro.
- **Validação:** 143 testes aprovados; build web/conector e instaladores gerados; SHA-256 e correspondência entre instaladores/conector conferidos. Chromium sobre a distribuição compilada: Studio, links, downloads, menu persistente, largura 390 px e ausência de erros JS. Catálogo do conector vazio; sem configurações pessoais. Detalhes de cada etapa local abaixo.

## 14/12/2026 — Movimento do menu lateral, etapa local desta atualização

- Largura do menu acompanha o par espacial do DS; rótulos entram com assentar e saem com recolher, sem ocultação instantânea. Movimento reduzido desativa as transições.
- Chromium: largura intermediária durante o recolhimento, estados de 240/64 px, retorno dos rótulos e transição de 0 s com movimento reduzido verificados. Sem publicação.

## 14/12/2026 — Menu lateral recolhível, etapa local desta atualização

- Botão no topo recolhe o menu para ícones e expande novamente; preferência mantida neste navegador. Destinos preservam nomes acessíveis, identificação ao passar o mouse e navegação por teclado.
- Recolhimento disponível no desktop; navegação compacta de telas menores preservada. Sem mudanças no áudio ou nos projetos.
- Chromium: recolher/expandir, visibilidade de ícones e rótulos e persistência após recarregar conferidos, junto dos fluxos anteriores. Sem publicação.

## 14/12/2026 — Cards do Soundworks mais legíveis, etapa local desta atualização

- Biblioteca e coluna de efeitos ampliadas no modo integrado; em larguras intermediárias os efeitos passam para baixo da bancada.
- Cards com cantos moderados, espaço para ícones e textos e títulos sem compressão; cabeçalhos de efeitos em grid com valor separado.
- Chromium: fluxos existentes conferidos e captura real em 1920×1080 inspecionada. Alteração apenas de CSS, sem mudança no áudio ou nos projetos; sem publicação.

## 14/12/2026 — Correção do espaço de trabalho integrado, etapa local desta atualização

- Corrigidas linhas automáticas do grid que distribuíam a altura da janela entre cabeçalho, carro e caminho da área, comprimindo o Studio.
- Criador e Soundworks usam linhas compactas e destinam a altura restante ao editor; caminho/atalho redundante ocultado nessas áreas. Menu ampliado e rótulos sem corte.
- Chromium: busca, teclado, lateral de som, larguras 1440/768/390 e movimento reduzido aprovados. Captura real do servidor em 1920×1080 inspecionada: Studio começa em y=209,5 e dispõe de 837 px de altura. Sem publicação.

## 14/12/2026 — Fluxo por tarefas e gestos do DS, etapa local desta atualização

- Navegação lateral agrupada em Criar, Configurar carro e Preparar e aprender; adapta-se em telas menores. Cabeçalho e seleção de carro permanecem acessíveis no criador.
- Busca de áreas por nome, sem distinção de acentos, com Ctrl/Cmd K, teclado e retorno de foco; contexto da área e atalhos entre criação e aplicação.
- Composição HTML nativa dos padrões Sidebar, Breadcrumbs e diálogo de busca do DS, preservando a arquitetura sem React. Assentar nas entradas, pulso nos cliques, recolher nas notificações e lateral de som; deriva do indicador de processamento existente. Respeita movimento reduzido.
- Valnez confirmou teste no Assetto com os novos ajustes de exportação de som e aprovou o resultado; relato do usuário, sem nova validação no jogo pelo agente.
- Validação: 143 testes aprovados após os ajustes finais; Chromium conferiu busca, navegação, teclado, criador, ausência de overflow em 1440/768/390 px e movimento reduzido, sem erros JS. Sem publicação.

## 14/12/2026 — Toolkit: requisitos antes do uso, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação.
- Guia Antes de começar distingue criação no navegador, instalação de telas e geração de sons; inclui ordem de preparação, compatibilidade, uso opcional do G29 e backup JSON.
- Página de instalação informa o que o instalador inclui (Runtime, conector, Node portátil) e o que exige preparação separada (SDK de áudio e FMOD Studio 1.08.12).
- Soundworks mostra os pré-requisitos antes do Studio e a detecção de FMOD/SDK em texto visível; lateral de aplicação mantém os requisitos junto ao botão de geração. Guia explica caminho do SDK, versão exata do FMOD, download oficial, instalação padrão no Windows e prefixo Wine no Linux.
- Sem instalação automática de FMOD/SDK e sem novas confirmações. Compilação continua bloqueada pela detecção existente.

## 14/12/2026 — Soundworks: referência V8 Aston agressivo, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação.
- Nova referência acessível na biblioteca de bases: V8 · Aston agressivo. Abre projeto independente e salva o projeto atual usando o fluxo de importação existente. Base V8 genérica preservada.
- Inspiração: vídeo oficial FORMULA 1, volta do Aston Martin Safety Car em Zandvoort (02/09/2021): https://www.youtube.com/watch?v=_KmFRx4r_-M. Plataforma de referência Vantage V8 4,0 biturbo; bore/stroke 83×92 mm e cadência 1–5–4–2–6–3–7–8. Bancadas configuradas conforme a numeração da referência, com intervalos irregulares.
- Som usa apenas ferramentas existentes: dois escapes, ramais próprios, mistura de saídas, Organicidade 80%, Borbulhado 78%, corpo, presença e textura. Turbo discreto; alívio recirculado, sem flutter; estalos moderados.
- Geometria do escape, limites de giro, volumes e afinação são escolhas de síntese, não medições do carro. Análise espectral do áudio completo, sem escuta técnica pelo agente ou promessa de correspondência perceptiva. Nenhum áudio/código do vídeo foi incorporado; áudio de análise temporário fora do projeto.
- JSON e exportação usam o formato existente. Para uso no Assetto, selecionar a referência, gerar e instalar novo banco com backup. Não altera bancos ou projetos existentes automaticamente.

## 14/12/2026 — Toolkit: áreas integradas de CCC e Soundworks, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação.
- Criação em janela completa com cabeçalho compacto, navegação do Toolkit e seleção de carro compartilhados. Removidos cartões, introduções e cabeçalhos duplicados em torno dos editores.
- CCC mantém ferramentas, canvas e ponte de exportação; aplicação ao carro acessível pela barra da área. A identidade própria continua na abertura independente.
- Soundworks ocupa a área de trabalho. Aplicar no carro abre lateral recolhível com volumes, geração, progresso, verificação, instalação com backup e restauração. Fechar/Escape retornam o foco ao acionador; em telas menores a lateral sobrepõe o Studio. Ajuda técnica recolhida em detalhes.
- Ganhos de motor, efeitos, câmbio e trocas lembrados por carro no navegador, com valores padrão independentes para carros sem ajustes salvos.
- Mantidos projetos, permissões de gamepad, workers, mensagens de exportação e desligamento do áudio ao sair do Soundworks. Áudio e formato dos bancos não alterados nesta revisão.
- Validação: suíte completa com 142 testes aprovada; após ajuste final de persistência, 13 testes direcionados aprovados, incluindo abertura/fechamento/Escape da lateral, envio de ganhos, troca de carro e recuperação de volumes. Estrutura HTML e sintaxe conferidas. Sem validação visual: nenhum navegador conectado à sessão. Alterações locais, sem publicação.

## 14/12/2026 — Soundworks: trocas e transição de carga, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação.
- Volume das trocas de marcha separado do assobio da transmissão, de −48 a +12 dB relativos ao SDK; padrão −12 dB. Mantém samples, parâmetros e física do carro.
- Parâmetro throttle do FMOD com seekSpeed 12 e curva de mistura com 65 pontos por carga, reduzindo o vale artificial da interpolação em dB da antiga curva de cinco pontos. Não elimina cortes físicos de acelerador/ignição.
- Ganhos de motor, efeitos e transmissão preservados; bancos antigos não são alterados. Requer regenerar e reinstalar o banco.
- Testes de envio do ganho, curva de carga e suavização estrutural; avaliação auditiva no Assetto pendente.

## 14/12/2026 — Soundworks: volume do câmbio, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação.
- Controle Volume do câmbio (assobio) de −48 a +12 dB, relativo ao nível original do evento transmission; padrão 0 dB. Ajusta reprodução interna/externa sem alterar motor, efeitos ou sons de troca de marcha.
- Valor validado no servidor, enviado ao compilador e registrado no manifesto. É necessário gerar e reinstalar o banco; bancos anteriores permanecem intactos.
- Testes cobrem volume relativo, preservação de samples/parâmetros, limites e envio pela interface. Escuta no Assetto pendente.

## 14/12/2026 — Soundworks: ganho separado de efeitos, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação.
- Exportador oferece ganho de alívio/flutter/estalos de −12 a +36 dB (inicial +24 dB), independente do motor e sem alterar câmbio. Flutter compartilha o áudio de alívio.
- Ganho comum aplicado aos samples dos efeitos antes do FMOD, com margem de pico de 0,95 e indicação do ganho efetivo. Preserva proporção entre efeitos; não normaliza cada efeito separadamente.
- Banco anterior mantido. Regenerar e reinstalar para receber o ajuste; disparo BOV/transientes no jogo ainda depende de validação humana.

## 14/12/2026 — Soundworks: nível do motor no banco, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação.
- Ganho do motor de −12 a +36 dB aplicado aos WAVs antes da compilação; evento do motor em 0 dB. Um fator comum preserva as proporções entre RPM/carga e a mistura do Studio.
- Margem de pico de 0,95 limita o ganho comum; interface informa o ganho realmente aplicado. Não há normalização individual ou alteração do timbre do Studio.
- Câmbio preservado. Alívio/estalos mantêm o ganho de exportação de +12 dB e não acompanham o controle do motor.
- Requer gerar e reinstalar o banco. Bancos anteriores permanecem intactos.
- Validação: 140 testes aprovados, incluindo ganho acima de +18 dB, proporção entre samples e teto de pico. Sem escuta ou validação no Assetto; equilíbrio final depende de avaliação no jogo.

## 14/12/2026 — Soundworks: foco do pedal no Studio integrado, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação.
- Pedal considera o foco da janela do Toolkit quando o Studio está incorporado: clicar nos controles externos ao Studio não zera mais o acelerador. Aba oculta ou janela sem foco continuam zerando o comando.
- Compatibilidade: acesso ao documento pai somente na mesma origem; outras origens mantêm a verificação local. Sem mudança de calibração ou áudio exportado.
- Validação: regressão simulada de foco do Toolkit, perda de foco e aba oculta; teste físico do G29 no navegador pendente.

## 14/12/2026 — Soundworks: confirmação pertinente e rascunho reutilizado, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação; áudio/núcleo sem mudanças nesta revisão de interface.
- Confirmação somente ao escolher uma base diferente com alterações não salvas. Projeto salvo, mesma base, mudanças de layout e quantidade no criador não abrem o aviso. Comparação ignora versão do núcleo, ordem das propriedades e RPM/carga de teste; considera a construção, efeitos, afinação e mixer.
- Aviso oferece Salvar e trocar / Trocar sem salvar / Cancelar. Salvar atualiza o projeto existente; não cria mais cópias “antes de…”. Projetos explicitamente salvos/importados/duplicados são preservados ao escolher outra base.
- Um rascunho automático é reutilizado ao experimentar bases. Salvar/nomear fixa o projeto; autosaves atualizam o mesmo registro. Projeto ativo recuperado pelo ID ou configuração equivalente após recarregar, inclusive para projetos salvos antes desta correção.
- Salvar aplica e inclui o rascunho visível do criador mesmo com a atualização automática desligada. Cópias antigas já existentes permanecem preservadas; não há remoção de dados.
- Validação: 138 testes, incluindo fluxo completo, falha ao salvar, descartar, cancelar, mesma base, projeto salvo/reabertura, cilindros/layout sem diálogo, proteção de projeto anterior e reutilização de rascunho sem multiplicar registros. DOM/IndexedDB simulados; sem inspeção visual real. Build local atualizado, sem publicação.

## 14/12/2026 — Soundworks: diferenciação dos timbres das válvulas, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação. Núcleo studio-research-10.
- Corrigida a semelhança de blowoff: recirculada ganha filtragem grave e descarga mais curta; dupla tem frente atmosférica breve e segundo sopro médio atrasado. Aplicado também ao alívio dos superchargers. A atmosférica aprovada mantém o sinal anterior.
- Wastegate com filtros/fontes próprios: interna abafada, externa com retorno combina corpo grave e rasgo médio, aberta combina ressonâncias agudas e fluxo amplo. Mantidas as rotas pelo escape/direta e controles de abertura/presença.
- Rótulos descrevem a assinatura sonora. Ajustes salvos são preservados; perfis recirculada/dupla e WG mudam de áudio nesta revisão. Bancos existentes precisam ser gerados novamente para receber os timbres.
- Validação: 135 testes, incluindo diferenças espectrais com RMS igual e distribuição de energia no tempo. Fonte de teste: centroides BOV aproximadamente 4,87 kHz atmosférica / 1,46 kHz recirculada / 3,27 kHz dupla; são medições do sintetizador, não referência de equipamento real. Regressão neutra/aprovada e margem em múltiplas taxas cobertas. Sem julgamento auditivo, inspeção visual real ou teste dentro do Assetto.

## 14/12/2026 — Soundworks: ronco orgânico, borbulhado e opções de turbo, etapa local desta atualização

- Base publicada: 548bb08. Sem novo commit/publicação. Núcleo studio-research-9.
- Organicidade altera frente/duração/força dos pulsos com variações por cilindro/ciclo; Borbulhado adiciona grupos de pulsações e grãos graves/médios antes da rede de escape, sem disparar backfires ou suprimir ignições. Atalhos Original/Orgânico/Nervoso alteram apenas esses dois controles. Novos projetos começam com 35% de organicidade; projetos anteriores sem os campos carregam em zero, mantendo o áudio-base.
- Blowoff: atmosférica, recirculada, dupla saída e sem descarga. Wastegate separada: interna, externa com retorno e externa aberta/screamer; presença, limiar sonoro estimado, indicação de abertura e audição isolada sob carga. Interna/retorno entram na rede de escape; aberta entra na camada turbo sem esse abafamento. Limiar controla som, não a pressão/física do carro.
- Flutter: desligado/curto/longo, intensidade e ritmo inicial, pulsos de ar desacelerando após soltada com pressão acumulada. Independente do volume da blowoff; pode ser ouvido sozinho com Sem descarga. Wastegate/flutter desativados para aspirados/superchargers. Perfis acústicos paramétricos, sem mapa real de compressor/surge.
- Controles preservados em JSON, projetos, cópias antes de troca de base, loops e banco FMOD. Exporta flutter mesmo com blowoff em volume zero. Referência neutra dos efeitos aprovada permanece coberta por regressão; streams próprios de textura/flutter não alteram o gerador original de ruído/eventos.
- Validação: 134 testes aprovados, incluindo determinismo, dispersão por ciclo, ausência de cortes/backfires extras, curvas/smoothing, pressão/soltada, estados incompatíveis, audições, exportação e margem em 48/96/192 kHz. Compilação FMOD real com Organicidade/Borbulhado/WG/flutter; flutter sem blowoff reproduzido pelo runtime FMOD do jogo (pico 0,01975). Build local e ambos os Studios conferidos. Sem instalação em carro real, sessão no Assetto, avaliação auditiva ou inspeção visual real.

## 14/12/2026 — Soundworks: seleção de base e proteção dos ajustes, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação nova.
- Cartões de base acionam diretamente a troca de configuração; removido o caminho via evento sintético no select oculto e o destaque visual independente da aplicação. Seleção muda após confirmar/aplicar, com feedback na biblioteca.
- Troca de base, disposição e quantidade de fontes pede confirmação antes de modificar o motor. Cancelar/Escape mantém o formulário; valores são normalizados antes do aviso. Afinação, mixer e efeitos preservados.
- Antes de confirmar, salva cópia da configuração atual (incluindo construção, percursos e afinação) em Projetos e adiciona estado ao histórico. Falha de salvamento bloqueia a troca e mostra erro. Cópias podem ser abertas na biblioteca; Undo recupera o estado anterior na sessão.
- 125 testes aprovados; fluxo DOM/IndexedDB simulado cobre os 12 cartões, confirmação/cancelamento, cópia de coletor Bézier e afinação, Undo, falha ao salvar e atualização automática após confirmar layout. Build local atualizado. Sem navegador conectado para inspeção visual real; sem publicação.

## 14/12/2026 — Soundworks: gerar banco e instalar pelo Toolkit, etapa local desta atualização

- Base publicada: 548bb08. Sem novo commit/publicação.
- Fluxo local Studio → loops RPM/carga → projeto FMOD → .bank/GUIDs → plano de instalação → instalação com backup/restauração. Botão Gerar banco deste Studio, ganho no jogo, progresso e cancelamento; geração roda em worker e não modifica o carro. SDK e FMOD são da instalação local, sem redistribuir binários/assets no conector.
- Adapter original para o template AC Audio SDK 1.9: cria grupos por carga, fades entre rotações e autopitch por RPM. Engine interior/exterior usam a mistura aplicada no Studio com roteamento do SDK. GUIDs novos nos eventos/banco do carro preservam o mixer compartilhado. Alívio usa bov com timeline mantida ativa enquanto aguarda o disparo; backfires usam eventos do jogo. Não-motor vem do SDK. Corte físico segue a física do carro; não sobrepõe a demonstração completa de corte do Studio ao motor.
- Jobs ficam em ~/.local/share/caetech-toolkit/soundworks-builds no Linux (LOCALAPPDATA no Windows), com projeto, config, manifesto, log e saída. Resultado pronto pode ser consultado após reiniciar; geração interrompida pede nova execução. Uma geração por vez.
- Validação: 125 testes aprovados; compilação real dos loops do Studio; banco carregado com DLLs FMOD do jogo e filtro de distância do SDK, gerando áudio com RPM/carga distintos. Geração/compilação/instalação/restauração completas em carro temporário, 19 eventos; som original recuperado. Build local do site/conector inclui worker e módulos necessários.
- Limites: sem audição técnica, navegador visual conectado ou sessão real no Assetto. Nenhum som instalado em carro real. Calibração de volume/perspectivas e diferenças entre o comportamento da física do jogo e o Studio exigem avaliação no carro.

## 14/12/2026 — FMOD Studio instalado e compilador detectado, etapa local desta atualização

- Base publicada: 548bb08. Sem novo commit/publicação.
- Instalado FMOD Studio 1.08.12 Windows 64-bit pelo instalador baixado do site oficial, em prefixo Wine dedicado ~/.local/share/caetech-toolkit/fmod-wine. Binários proprietários ficam na instalação local; não incluídos na distribuição do Toolkit.
- Toolkit detecta fmodstudiocl.exe no prefixo dedicado (Linux) e nos diretórios padrão Windows. Status distingue compilador disponível de integração de build automático ainda ausente.
- Compilação real de tatuusfa1 em cópia temporária do SDK: .bank de 35.350.016 bytes e GUIDs exportados, formato FEV/FMT 80. SDK original e sons de carros preservados. Isso valida o compilador, não a geração automática do projeto Soundworks nem reprodução no jogo.
- 121 testes aprovados, incluindo detecção/ausência de executável e regressão completa.

## 14/12/2026 — Soundworks no Toolkit e instalação de banco compilado, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação nova.
- Nova aba Soundworks com Studio incorporado e abertura separada, recursos servidos pelo conector e incluídos no build do site/conector. Workers/worklet usam URLs relativas ao módulo. Som do Studio pausa ao sair da aba do Toolkit; projetos da porta 4790 podem ser transferidos por JSON.
- Carro selecionado permite conferir pasta de compilação, tamanho/hash/eventos e destinos antes de instalar. Exige banco FMOD 1.08 com GUIDs de engine_int/engine_ext e ID exato; não transforma WAV em .bank. SDK local encontrado, compilador FMOD Studio 1.08.12 ausente: geração→compilação→instalação automática continua bloqueada.
- Instalação/restauração com backup, transação/rollback, hash dos arquivos, temporários exclusivos e bloqueio com jogo aberto. Alterações posteriores e backups adulterados são preservados. Reparos de áudio e Soundworks exigem restauração antes da troca de gestão.
- Validação: 120 testes aprovados, build estático/conector em /tmp, checagem HTTP de 11 recursos e consulta de estado em carro real somente leitura. Instalação testada apenas em fixtures temporárias, com envelopes sintéticos; sem instalação de som em carro real, validação no Assetto ou inspeção visual real. Sem publicação.

## 14/12/2026 — Soundworks: cadência e escuta das bancadas, etapa local desta atualização

- Base publicada: 548bb08; sem commit/publicação nova. Núcleo studio-research-8.
- Corrigido o preset V8: ordem crossplane explícita com pulsação irregular por bancada, substituindo ordem genérica. Perfis acionáveis: uniforme, V8 crossplane, V8 alternado (exemplo de grupos regulares) e V6 odd-fire 90°/150°; preservam dimensões e afinação. Gráfico de disparos e intervalos por grupo.
- Escuta A/B das saídas independentes: pesos lineares de uma saída isolada à outra, com centro igual à soma antiga. Atua no render/exportação, não é pan/posição 3D. Novos presets V8/Flat 6 começam em 75% A/25% B; configurações existentes migram para centro.
- 111 testes aprovados: intervalos, compatibilidade, persistência e energia relativa em 25/75/125/175 Hz a 3.000 RPM, confirmando que a soma igual pode ocultar a pulsação do crossplane. Referência neutra preservada.
- Fonte básica de combustão permanece compartilhada; sem biela/solver de virabrequim. Não garante assinatura real de motor. Nenhum navegador conectado para inspeção visual; audição humana pendente.

## 14/12/2026 — Soundworks: Bézier, bancadas, supercharger e corte, etapa local desta atualização

- Base publicada: 548bb08. Sem novo commit/publicação.
- Primários e escape com Bézier, comprimento integrado, edição gráfica/coordenadas; dimensionamento da seção comum do coletor.
- Rede acústica por grupos A/B: junção única, bancadas reunidas ou escapes independentes; dimensões/distribuição explícitas e esquema atualizado. Presets novos Flat 6/I6 diferem em roteamento/ordem; projetos salvos preservam topologia anterior.
- Supercharger Roots/parafuso/centrífugo com relação/pressão paramétricas; limitador fuel/ignition/combined, hard/soft, faixa/histerese/retenção e teste. Loops estáveis sem corte; demonstração separada na exportação.
- Validação: 109 testes aprovados fora do sandbox; oito WAVs com hashes. Referência neutra aprovada preservada. DOM/IndexedDB simulados, sem revisão visual real, calibração acústica ou teste em jogos. Biela, química e CFD não simulados.

## 14/12/2026 — Soundworks: construção explicada e correção do percurso, etapa local desta atualização

- Base publicada: 548bb08. Sem commit/publicação nova.
- Construir motor mostra litros, cm³ por cilindro/rotor, fórmula, desenho de bore/curso e resultados derivados imediatamente. Grupos com sliders, unidades em mm/°C e explicações de causa/resultado/limites; atualização automática opcional do som.
- Disposição/ângulo só alteram rotas automáticas; dutos e ordem manuais preservados ao trocar layout sem mudar quantidade. Controles sem efeito ficam desativados com motivo.
- Editor de percurso com retas/curvas por peça, sentidos, raio/ângulo, presets Reto/L/S/U e total calculado. Removidos os coeficientes não validados de perda/cutoff por curvatura; mesmo comprimento/diâmetro não inventa mudança de timbre. Sem CFD/contrapressão.
- Presença média e variação entre ciclos ampliam a afinação; neutros preservam a referência aprovada.
- Validação: 102 testes aprovados, incluindo cálculo/preview, efeito condicional de layout, preservação de parâmetros e invariância do percurso; sem navegador real para validação visual. Física completa de combustão/internos/turbo ainda não implementada. Projetos com curvas da revisão anterior precisam ser reavaliados.

## 14/12/2026 — Soundworks: produção local, auditoria e curvas do escape, etapa local desta atualização

- Base realmente publicada: 548bb08. Sem novo commit/publicação; bancada local em 127.0.0.1:4790.
- Referência aprovada dos efeitos congelada com fontes/WAVs/hashes; mixer de escape/ronco, admissão, turbo, alívio e estalos preserva a soma neutra por teste de regressão. Ganho, mute, solo e medidores reais.
- Projetos locais IndexedDB: nome, duplicação, autosave, importação como novo projeto, undo/redo nesta sessão. A/B com capturas fixas e igualação aproximada por RMS em condição comum.
- Captura real da saída do Studio por até 120 s, player/histórico e ZIP com WAV/taxa do dispositivo e trajetória por bloco. Monitor não é incluído; não promete re-render de automação completa.
- Loops multiciclo, crossfade de emenda, grade RPM/carga com idle/redline exatos, stems e transitórios, manifesto e ZIP, progresso/cancelamento e CLI reproduzível. Sem normalização por loop.
- Curvas de escape: quantidade, ângulo, raio e percurso desenhado; comprimento dos arcos, perdas e filtragem no modelo 1D. Auditoria explica controles reais, condicionais e ainda ausentes.
- Avaliação por arquitetura com FFT, referência local, A/B oculto e relatório manual; sem aprovação automática ou calibração perceptiva inventada.
- BeamNG: blends/WAVs e fragmento de configuração; Assetto: intermediário/plano de eventos. SDK local confirma FMOD 1.08.12, mas não há compilador disponível para build. Nenhum banco/GUID fictício ou asset proprietário redistribuído, nenhum carro alterado.
- Validação: 99 testes aprovados, incluindo fluxos DOM/IndexedDB simulados e áudio gravado; ZIPs/WAVs/blends/hashes conferidos independentemente. Sem navegador conectado para validação visual, sem teste no jogo. Curvas são aproximação acústica, sem CFD/contrapressão. Compatibilidade/alpha continuam pendentes.

## 14/12/2026 — Soundworks: mesa visual, afinação e revisão dos efeitos, etapa local desta atualização

- Base publicada: 548bb08; sem novo commit/publicação.
- Biblioteca com miniaturas SVG, fontes/disparos esquemáticos, abas, cards, badges, toggle e botões com CSS original do Mothership DS/licença preservada. Engenharia e pedais em abas.
- Knobs de grave/agudo, corpo, abafamento, textura e ressonância; faders de ganho e monitor, reset e curva calculada dos filtros. Controles alteram fonte, rede e DSP reais; JSON/persistência/WAV incluem afinação.
- Turbo sem osciladores tonais, alívio com envelope/filtragem e dois perfis; estalos sem senoide de 110 Hz, agora excitando a rede de escape. Testes isolados de 4,5 s retornam à mistura sem alterar o motor.
- Proteção de pico com margem para monitor até 8×. Calibração do G29 preservada.
- Validação: 88 testes aprovados, curva comparada ao sinal, propagação dos estalos e ciclo de audição; sete WAVs/hashes conferidos. Sem navegador conectado ou escuta pelo agente; revisão visual e qualidade perceptiva ainda pendentes.

## 14/12/2026 — Soundworks: Studio configurável, etapa local desta atualização

- Base publicada: 548bb08; sem novo commit/publicação.
- Fontes generalizadas para motores em linha, V, Flat e Wankel; 12 referências experimentais e configuração de quantidade, ordem e ângulos dos disparos.
- Bore/stroke/compressão passam a influenciar a fonte; dutos, temperatura, diâmetros e abafamento editáveis. Geometria pode derivar percursos; comprimentos manuais prevalecem.
- Aspirado/single/biturbo paralelo ou sequencial, com estados/porte relativos. Pedal acompanha idle/redline escolhidos.
- Troca de motor com crossfade; JSON versionado com seed e controles, importação validada, persistência local e CLI para reproduzir o render.
- Validação: 85 testes aprovados, incluindo 12 referências e transição no worklet; render V8 por JSON executado. Sem teste visual ou escuta pelo agente.
- Limites: relações acústicas paramétricas; não calcula termodinâmica, virabrequim, mapas de compressor ou câmara Wankel real. Flat não distingue boxer de V180. Sem compatibilidade validada nos jogos.

## 14/12/2026 — Soundworks: turbo, alívio e overrun, etapa local desta atualização

- Base publicada: 548bb08; sem novo commit/publicação.
- Turbo paramétrico com estado de energia, spool, pressão simulada, som harmônico/fluxo e atenuação do escape.
- Alívio condicionado à pressão e fechamento; backfires opcionais em desaceleração. Três controles ao vivo e pressão exibida.
- Variação por ciclo correlacionada, fluxo discreto e coeficientes de radiação/DC calculados por taxa; melhora perceptiva pendente.
- Export worker inclui controles e soltada opcional. Sete casos CLI, metadados de efeitos/eventos e amostras anteriores preservadas.
- Validação: 81 testes aprovados; sete WAVs PCM24/48 kHz e hashes conferidos independentemente. G29 confirmado funcional pelo usuário; efeitos novos e latência sem validação perceptiva.
- Limites: efeitos são aproximações de sound design; backfires não excitam ainda a rede de escape. Sem mapas de compressor, combustão de overrun calibrada, gravação de sessão ou validação nos jogos.

## 14/12/2026 — Soundworks: acelerador G29, etapa local desta atualização

- Base publicada: 548bb08; sem novo commit/publicação.
- Gamepad API com seleção e calibração de acelerador em duas posições, incluindo eixos invertidos e botões analógicos; calibração salva localmente.
- Aceleração livre simplificada: RPM sobe ao pisar e cai ao soltar; desativar devolve os sliders.
- Perda de foco, desconexão e timeout não mantêm o acelerador preso. Sem alterações de driver ou force feedback.
- Validação: 78 testes aprovados e G29 detectado no Linux; teste físico pelo navegador pendente. Sem modelo de torque calibrado.

## 14/12/2026 — Soundworks: bancada local com sliders, etapa local desta atualização

- Base publicada: 548bb08; sem novo commit/publicação.
- Frontend local com RPM, carga e volume, pontos de comparação e medidor do sinal real.
- AudioWorklet reutiliza o núcleo I5; start/stop preservam controles e suavizam o ganho. Download WAV de 3 s renderiza em worker.
- Servidor dedicado em 127.0.0.1:4790; não altera navegação pública ou instaladores.
- Validação: npm test 75/75, simulação do worklet, sintaxe e HTTP; sem navegador conectado para avaliação visual ou áudio do dispositivo. Qualidade acústica e integração nos jogos seguem pendentes.

## 14/12/2026 — Soundworks: pesquisa local, etapa local desta atualização

- Base realmente publicada: 548bb08. Sem novo commit ou publicação.
- Módulo offline isolado: I5 com cinco fontes/dutos, junção 5-1, seed e render WAV mono 48 kHz/24 bits com manifesto.
- CLI reproduz cinco casos, mede síntese/encode e recusa saída existente. Não altera vendor, interface ou carros.
- Pesquisa documental de Engine Simulator e enginesound; implementação original JS provisória, sem dependências novas.
- Validação: 74 testes aprovados, cinco WAVs gerados; resultados em soundworks/BENCHMARK.md.
- Limites: escuta/calibração pendentes, sem turbo dinâmico, preview, projetos, loops ou integração validada em jogos. Não é alpha concluída.

## 14/12/2026 — Publicação de telas, ajustes e telemetria

- Commit da distribuição: 548bb08; publicação de 14/12/2026.
- Base publicada: d5807dd, de 13/12/2026. Reúne as três atualizações abaixo.
- Site, conector de protocolo 4 e instaladores Windows/Linux recompilados; Runtime atualizado no canal separado e nos instaladores.
- Validação: 69 testes aprovados, SHA-256 dos pacotes, catálogo vazio e referências do site conferidos. Validações anteriores de navegador descritas abaixo; sem novo teste em pista ou instalação nativa Windows.
- Atualização: recarregue o site, instale o conector pelo pacote atual e recarregue a sessão do jogo para usar o Runtime novo.

## 14/12/2026 — Telemetria sem acúmulo de mensagens

- Base publicada: d5807dd, de 13/12/2026; incluído nesta publicação.
- Runtime limita o envio a uma mensagem pendente por tela e coleta o estado atual ao receber a resposta. Evita fila de amostras antigas quando o navegador demora a processar; preserva o tempo acumulado para viagem/consumo.
- Aplicado localmente ao cluster e à multimídia do Ororo, com backup de scripts, configuração e estado em `extension/caetech/backups/latency-20261214-014423`. Assinaturas do instalador atualizadas para preservar restauração.
- Validação: regressão Lua com navegador lento aprovada, incluindo retomada com RPM atual e tempo acumulado. Latência real em pista ainda não medida; recarregar a sessão para garantir uso do script atualizado.

## 13/12/2026 — Ajustes do carro: piloto, áudio e esterço físico

- Base de comparação: distribuição publicada d5807dd, de 13/12/2026. Inclui também o polimento de interface abaixo; incluído nesta publicação.
- Nova área Ajustes do carro, com ações independentes e indicadores para o carro selecionado.
- Piloto: aplica modelo vazio e ocultação pelo CSP; atualização e restauração convivem com a configuração das telas. Modelo vazio compartilhado de suporte é preservado ao desfazer o ajuste.
- Áudio: confere banco FMOD e GUIDs de motor, repara nomes/aliases ou usa um carro instalado como doador sem modificá-lo. Identificadores de pasta incompatíveis são normalizados com preservação das telas e possibilidade de desfazer; colisões interrompem a operação. Mudanças do nome da pasta podem exigir atualizar referências externas ao carro.
- Esterço físico: multiplicador de 0,25× a 2,50×, com presets, relação calculada e referência nominal em graus. Altera STEER_RATIO e LINEAR_STEER_ROD_RATIO a partir do backup original, sem acumular aplicações nem mudar STEER_LOCK. O ângulo efetivo depende da geometria da suspensão; a alteração modifica a física e pode mudar a compatibilidade com servidores.
- Backups por ajuste em extension/caetech-fixes, verificação de integridade, proteção contra caminhos externos/links, conflitos e restauração de arquivos alterados posteriormente. Falha de gravação faz rollback dos arquivos; outros ajustes e telas permanecem independentes.
- Compatibilidade: piloto e direção exigem dados descompactados, sem data.acd. Bancos ausentes, inválidos ou ambíguos exigem escolher um doador válido. Não promete recuperar um banco corrompido nem valida som ou física sem teste no jogo.
- Conector atualizado para protocolo 4; lançador identifica versões anteriores. Site e conector precisam ser atualizados juntos para os novos endpoints.
- Validação: 68 testes automatizados aprovados e navegador com aplicação simulada, layout desktop/390px e parâmetros de esterço. Build web/conector gerado. Teste em pista ainda pendente; carros reais do ambiente não foram modificados nesta entrega.

## 13/12/2026 — Interface por tipo de tela e integração do CCC

- Base de comparação: distribuição publicada d5807dd, de 13/12/2026. Incluído nesta publicação.
- Configuração separada em cartões de cluster, multimídia e tela superior, com ícones e estado reconhecido/instalado. O catálogo filtra pelo tipo e lembra a escolha durante a sessão.
- Prévia da própria skin com proporção declarada e dados simulados, identificada na interface. A simulação depende de `?preview=1` e não é injetada nas telas instaladas. A prévia é descarregada ao sair da área de telas.
- Seleção de malha fica em detalhes expansíveis. Mensagem distingue superfícies reconhecidas de displays já configurados; ação informa o tipo a aplicar/atualizar, preservando os demais.
- CCC mantém contexto de carro/tipo, abre a área correspondente e apresenta Salvar no Toolkit quando conectado ou Baixar ZIP sem conexão. A importação continua exigindo confirmação em conflito e aplicação explícita no carro. CCC não cria telas superiores; importação de ZIP permanece disponível.
- Navegação com ícones SVG, estados acessíveis e layout validado em desktop e 390px.
- Compatibilidade: exige conector atualizado para a nova prévia simulada. Runtime e catálogo de terceiros preservados; não altera os arquivos dos carros nesta entrega.
- Validação: 53 testes existentes aprovados, build web/conector gerado; fluxo de seleção, escolhas independentes, contexto do CCC, aplicação simulada e largura móvel verificados no navegador, sem erros JavaScript. Sem teste em pista nesta entrega.

## 13/12/2026 — Lista focada em carros do Automation

- A lista exclui carros convencionais e identifica exports do Automation pelas tags, autoria do exportador ou cabeçalho do relatório, sem depender do nome da pasta.
- Filtro inicial mostra carros com padrões de tela no relatório ou com configuração Caetech existente. Desmarcar permite os demais carros do Automation para configuração manual; carros convencionais permanecem fora.
- Opções indicam cluster, multimídia e tela superior. Seleções ocultas pelo filtro são substituídas por uma opção válida, com contagem e estado vazio.
- Listagem usa somente metadados/relatórios, evitando carregar todos os KN5. A malha exata continua sendo validada na inspeção/aplicação. Cache da inspeção mantém entradas por modelo sem limpar toda a coleção após 20 arquivos.
- Conector atualizado para protocolo interno 3; o lançador substitui o serviço anterior ao abrir a versão nova para disponibilizar os dados de compatibilidade.
- Validação: 53 testes automatizados e filtro no navegador, inclusive em 390px. Na instalação do ambiente: 18 exports do Automation e quatro opções no filtro inicial. Teste em pista não realizado nesta entrega.
- Publicação: commit d5807dd da distribuição, enviado em 13/12/2026.

## 13/12/2026 — Estados de conexão e notificações

- Conectar ao Assetto mostra abertura, espera, verificação autenticada e conexão confirmada. Tem cancelamento, timeout, recuperação por janela local e orientação para instalar/reparar. Uma resposta de abertura do sistema não é tratada como sucesso; a API da instalação precisa autorizar o acesso.
- Notificações do Mothership DS para progresso, informação, sucesso e erro, com ações, dispensa, temporizador e histórico da sessão. Erros e operações em andamento permanecem visíveis. As mensagens são compostas como texto, sem interpretar HTML dos arquivos ou erros.
- Aplicação/restauração de telas, importação, músicas, mod, exportação do criador e encerramento do conector passam a mostrar feedback. Downloads são identificados como solicitados, sem afirmar que terminaram; captura de botão e atualização aguardando jogo fechado não são anunciadas como concluídas.
- Botões de uma operação preservam os estados anteriores ao serem liberados, sem habilitar indevidamente controles de outras áreas. Perda de conexão, sessão expirada e falhas da consulta de controles têm aviso e recuperação.
- Corrigido registro do protocolo no Linux: cache de aplicativos atualizado e caminhos simples sem aspas incompatíveis com o parser genérico do xdg-open. Abertura pelo protocolo e autorização na instalação real do ambiente foram verificadas sem reinstalar suas telas.
- Validação: 52 testes automatizados; estados com timeout, bloqueio de pop-up, cancelamento, resposta tardia, token recusado, progresso e erro/sucesso de operações, histórico e viewport de 390px. Compatibilidade nativa do Windows e teste em pista não validados nesta entrega.
- Publicação: commit cba5049 da distribuição, enviado em 13/12/2026.

## 13/12/2026 — Instalação completa em um único fluxo

- Tutorial reorganizado em cinco etapas navegáveis, com foco acessível, retomada da etapa, instruções curtas, ações para as áreas correspondentes e confirmação esperada em cada etapa. Cards, badges, alertas, acordeões e contador de etapas usam os estilos e tokens do Mothership DS, compostos em HTML. Ajuda agrupada por sintoma e validada por teclado e em 390px.
- A entrada principal passa a ser Instalar no Assetto Corsa. Um ZIP completo por sistema inclui Runtime, conector e Node portátil. Extraia o ZIP e execute o instalador; ele pede a pasta principal do jogo, instala e registra a conexão local, abrindo o Toolkit no navegador padrão.
- Nas próximas visitas, Conectar ao Assetto inicia o conector instalado. A seleção nativa de pasta elimina a dependência de Chrome/Edge do fluxo principal; preparação direta pelo navegador fica em opções avançadas.
- Instalação do pacote funciona offline, com SHA-256 dos componentes, backup e preservação de alterações posteriores. O Runtime recebe seu token local sem baixar novamente o mod. Jogo aberto impede instalação.
- Compatibilidade: Windows x64 e Linux x64; CSP 0.2.8+ deve estar instalado previamente. No Linux usa zenity/kdialog para escolher a pasta ou pede o caminho no terminal quando indisponíveis. Downloads separados continuam disponíveis.
- Validação: 52 testes automatizados; ZIP extraído e instalação offline executados com o Node incluído em uma pasta temporária com espaços. Interface verificada sem File System Access API e em 390px. Seletor e registro nativos no Windows e teste em pista não validados nesta entrega.
- Publicação: commit eafe3c6 da distribuição, enviado em 13/12/2026.

## 13/12/2026 — Preparação pelo site e abertura do conector

- Em Chrome/Edge, Preparar Assetto permite escolher a pasta principal do jogo e instalar Runtime, conector e Node.js portátil 24.24.0 juntos. Windows x64 e Linux x64; CSP 0.2.8+ já instalado é pré-requisito.
- O ativador criado na pasta do jogo registra uma vez o protocolo caetech-toolkit. Depois, Abrir conector instalado inicia o serviço e conecta a mesma página, mediante confirmação do navegador. O site não executa programas sem essa ativação local.
- Downloads verificam SHA-256, caminhos e limites; instalação tem backup e recuperação, preserva alterações posteriores e bloqueia com heartbeat do jogo ativo.
- Conector separado e Runtime separado continuam disponíveis. Firefox/Zen podem usar o conector, mas a seleção direta da pasta exige Chrome/Edge.
- Validação: 50 testes automatizados; preparação completa em pasta temporária, Node portátil Linux executado e pareamento do botão no Chromium com resposta nativa simulada. Ativação nativa no Windows e teste em pista não realizados nesta entrega.
- Publicação: commit 1d90062 da distribuição, enviado em 13/12/2026; fonte de desenvolvimento separado.

## 13/12/2026 — Toolkit web no GitHub Pages

### Distribuição e uso
- Aplicação web completa preparada em https://valnezjr.github.io/caetech-toolkit-assetto/ , com criador integrado, tutorial e áreas de configuração. Runtime continua separado em https://valnezjr.github.io/caetech-runtime-assetto/ .
- Repositório público de distribuição valnezjr/caetech-toolkit-assetto; commits f751637 (distribuição inicial), 83a0bc3 (continuidade da exportação sem conexão) e 2585dcb (link do conector). Publicados em 13/12/2026. Fonte de desenvolvimento permanece separado.
- Criador e tutorial funcionam sem conector; exportação baixa ZIP no navegador. Com instalação conectada, o ZIP vai ao catálogo local e ao fluxo de aplicação existente.
- Conector compilado disponível na página conector/, com Node.js 24 ou posterior e lançadores Windows/Linux. O botão usa o arquivo original do GitHub: a cópia servida pelo Pages havia retornado vazia, embora o repositório e o artefato da implantação contivessem 6.216.275 bytes íntegros; download original validado pelo SHA-256 699b8b08540947016ce85f5ce94e83dbdb2dc82c61d7d9638f5e348d6f8a59ff. Catálogo distribuído começa vazio; inclui serviços de compatibilidade e créditos, sem telas pessoais ou configurações.
- Launcher local passa a abrir o Toolkit hospedado, mantendo a inicialização do conector quando necessário. Site e conector podem ser encerrados após a configuração; o Runtime executa as telas durante a sessão.

### Conexão local
- Pareamento confirmado em janela local gera sessão temporária de oito horas, revogável e distinta do token persistente usado pelo CSP.
- API permanece em loopback, com CORS limitado à origem oficial e autenticação em todas as chamadas do site. Sessão web não acessa HTML/token persistente locais. Preflight de rede privada tratado sem CORS genérico.
- Perda da conexão mantém o editor aberto e habilita exportação por download. Mensagens orientam iniciar o conector e conceder a permissão de rede local do navegador.
- Nenhum acesso de gravação ao jogo é executado pelo servidor do Pages; as operações são locais no conector. Downloads e assets usam nomes com hashes; pacote atual identificado em distribution.json.

### Validação e limites
- 47 testes passaram, incluindo expiração/revogação, origem não autorizada, autenticação e preflight.
- QA web em Chromium, com permissão local concedida: exportação sem conector, pareamento, listagem de carros, bloqueio do HTML local, perda de conexão, projeto preservado e layout de 390 px.
- Conector compilado iniciou com HOME vazio, importou ZIP, baixou Runtime do canal público, aplicou e restaurou uma tela em instalação Linux temporária. Windows e Zen/Firefox aguardam teste manual.
- Primeira implantação concluída no Pages em 13/12/2026. Endereço público real validado em Chromium: exportação de ZIP sem conector, pareamento com a instalação, API autenticada, bloqueio do HTML local, desconexão e layout de 390 px. Download público do conector e checksum conferidos. Atualização 83a0bc3 também implantada e validada pelo endereço público, incluindo exportação após perda simulada da conexão com o conector. Correção do link em 2585dcb implantada com sucesso; manifesto público passou a informar a origem do download original. Sem novo teste de pista nesta entrega.

## 13/12/2026 — instalação e atualizações pelo GitHub Pages

### Distribuição publicada
- Canal público: https://valnezjr.github.io/caetech-runtime-assetto/ . Repositório de distribuição: valnezjr/caetech-runtime-assetto; commit publicado do pacote: 69fb6be.
- Build identificada pelo hash 45f76ee84adbead86778a960c521ac5bc217b7b5435a0bf792f37dd00edf62e7, sem versão semântica inventada. Pacote de 48.142 bytes com oito arquivos do Runtime; manifesto latest.json contém hashes, tamanho e URL do ZIP.
- Fonte privado do Toolkit, catálogo, músicas e token local ficam fora da publicação. O pacote leva o marcador de configuração; o instalador personaliza o token apenas no destino local. A síntese de ventilação do fornecedor permanece no pacote do carro e não entrou nesta distribuição.

### Interface e instalação
- Nova área “Instalação e atualizações”: pasta principal do Assetto, versão instalada/disponível, canal oficial, consulta manual, atualização e alternativa com pacote incluído.
- Instalação direta em apps/lua/CaetechControls. Caminho absoluto validado por content/cars e extension; pasta MODS não é necessária. Configuração persistida e utilizada ao abrir o Toolkit.
- Ao abrir o Toolkit, verifica/instala automaticamente se habilitado. Atualizações pendentes aguardam o jogo fechar; runtime em jogo continua independente do Toolkit. A biblioteca de músicas e preferências existentes são preservadas.
- Instalação anterior reconhecida é inventariada antes da primeira atualização. Updates conservam backup, recibo de hashes e ZIP baixado; falhas de gravação desfazem as substituições. Alterações posteriores fora do atualizador são preservadas e impedem sobrescrita.
- Arquivos e ZIP validados antes de instalação, com URL restrita ao canal, HTTPS, limites, paths permitidos e checksums. Versão já íntegra consulta apenas o manifesto, sem novo download do ZIP.
- Runtime público inclui display e adaptadores próprios; novas aplicações de tela podem usar o template instalado validado pelo recibo. Adaptadores globais acompanham o mod; dados e assets específicos de cada tela permanecem no carro.

### Validação e limites
- Suíte de 42 testes passou antes da publicação; testes específicos adicionais cobrem adiamento da instalação inicial e rollback por falha de escrita. Sete testes do atualizador passaram após os ajustes finais.
- Download e instalação reais pelo GitHub Pages verificados em instalação temporária; segunda consulta não repetiu o ZIP. Nova interface testada com instalação, pasta incorreta e largura de 390 px, sem erro JS; seis abas e editor preservados.
- Instalação do usuário configurada e atualizada pelo canal público com backup. Isso valida instalação/download, sem alegar novo teste de pista desta build. Músicas, ventilação e botões físicos continuam com os limites de validação registrados nas entregas anteriores.

## 13/12/2026 — áudio local e recuperação do servidor (local, sem publicação)

### Correções
- Identificado no log real: após recarregar o app Lua, a porta 4788 permanecia ocupada e o runtime falhava ao iniciar. Telas em memória mantinham telemetria, mas novas requisições, incluindo áudio, ficavam sem resposta.
- Servidor tenta portas locais 4788–4798 e publica a porta ativa pelo CSP. Displays passam a navegar para o endereço publicado; falha de bind não encerra o mod, que tenta iniciar novamente. Fechamento das conexões tolera erros de liberação.
- Leitura padrão Lua falhava nos caminhos UTF-8 da pasta Músicas. Adicionado fallback para o leitor nativo do CSP, com cache de uma faixa; Range e HEAD preservados.
- Revisão do script incluída na seção de display para recarregar sua configuração quando o runtime muda. Endpoint local de diagnóstico informa porta, carro e estado reportado dos players; sem reinício de CEF ou aplicativo externo.

### Auditoria e validação
- Runtime real no jogo serviu a biblioteca com 351 faixas e entregou 1.024 bytes de MP3 com HTTP 206 após a correção.
- Diagnóstico posterior do próprio CEF no jogo: ambas as telas recebendo dados, faixa em readyState 4, pausada e sem erro; multimídia como dona do áudio e cluster sem duplicar reprodução. Confirma carregamento/decodificação, não saída audível.
- Player verificado em navegador de teste usando o servidor real do jogo: reprodução avançou, readyState 4 e nenhum erro de decodificação. Isso não é confirmação auditiva da saída do CEF dentro do carro.
- 37 testes passaram; verificação específica de porta ocupada, caminho UTF-8 e ordem de inicialização passou após os últimos ajustes. Ororo e Camposa atualizados com backup.
- Ambos os carros continuam sem vínculos de volante salvos; botões físicos não podem ser considerados configurados ou validados. Telemetria, mapa e encaminhamento do touch já tiveram confirmação no log real. Ventilação e saída audível da música ainda exigem conferência em uso nesta versão.

## 13/12/2026 — recuperação do CEF com Toolkit encerrado (local, sem publicação)

- Janela externa identificada pelo processo: ac_cef.exe do Assetto, não o navegador do usuário. Havia um processo principal anterior à sessão atual e subprocessos acumulados; encerrados somente 12 processos desse executável do jogo.
- Uma inicialização limpa controlada recuperou as duas telas na sessão corrente. Às 08:03:31, os dois displays registraram recebimento de telemetria e do mapa real da pista no log do CSP.
- Verificação após recuperação: nenhuma janela Chromium no Hyprland e serviço do Toolkit inacessível na porta 4786. Execução independente confirmada para o carregamento das telas, telemetria e mapa nesta sessão real.
- Código temporário de recuperação removido da instalação; não foi adicionado loop de reinício nem encerramento automático de processos. Música, touch e comandos físicos não foram novamente validados nesta recuperação; recorrência após outra sessão ainda precisa ser observada.

## 13/12/2026 — inicialização das telas após prontidão do mod (local, sem publicação)

- Diagnóstico em sessão real: Caetech Runtime carregado pelo CSP, socket.core aberto e HTML do cluster respondendo HTTP 200 pela porta 4788 com o Toolkit encerrado. A falha simultânea das telas corresponde à queda de libcef no Proton (código 0xC0000005), não à ausência do serviço do Toolkit.
- Criação do browser adiada até o sinal de prontidão do mod; navegação enviada imediatamente após criação, antes de desenho e telemetria. Evita criar tabs sem destino durante a inicialização do runtime.
- Tentativas de reiniciar o CEF durante o diagnóstico produziram janelas externas e foram removidas. Nenhum reinício automático do processo é instalado nesta correção.
- Canal opcional de configuração reduz as consultas quando o Toolkit está encerrado, evitando tentativas de conexão a cada meio segundo.
- Scripts dos dois carros atualizados com backup. Sete testes pertinentes passaram, incluindo a ordem de criação/navegação do CEF com APIs simuladas. Correção da queda ainda depende de nova sessão real; não declarada resolvida por teste simulado.

## 13/12/2026 — execução pelo mod, sem Toolkit aberto (local, sem publicação)

### Execução e instalação
- Mod Lua Caetech Runtime executado dentro do CSP, sem iniciar Node ou outro processo externo. Transporte HTTP não bloqueante em 127.0.0.1:4788, com Host restrito, limites de conexões e envio por trechos. O serviço de configuração do Toolkit continua em portas separadas.
- Telas e dependências copiadas para extension/caetech/web do carro ao aplicar; manifesto identifica os assets permitidos e seus hashes. Adaptação de HTML separada do snapshot do fornecedor; referência opcional ao touch do BeamNG removida no pacote Assetto.
- Script de display recebe perfis por armazenamento compartilhado do CSP; o mod faz as leituras externas, respeitando a restrição de I/O dos scripts de carro. O browser aguarda o sinal de prontidão do runtime.
- Biblioteca indexada localmente em extension/state/caetech/media.json, com caminhos compatíveis com Proton; áudio lido pelo mod com Range/HEAD, sem copiar músicas para o carro. Adicionar arquivos requer reler a biblioteca no Toolkit; os codecs continuam dependendo do CEF.
- Reserva de botões migrada para Lua, independente de heartbeat do aplicativo. Perfil por GUID, POV, alternativas e modificadores; recuperação de journal após interrupção e restauração ao encerrar a sessão. Fechar o Toolkit preserva a reserva ativa do mod.
- Configuração/captura de botões ainda pode usar o Toolkit aberto, por um canal opcional. Encerrar esse canal não interrompe a execução instalada.

### Usabilidade e migração
- Botão “Encerrar Toolkit” encerra os servidores locais de configuração, com acesso protegido por token/origem. Tutorial atualizado para execução autônoma.
- Ororo JP3 (multimídia) e Camposa Cortavento (cluster e multimídia) migrados; configurações anteriores preservadas em extension/state/caetech/backups. Atualizações de assets e do app Lua guardam cópias anteriores; arquivos alterados após instalação são preservados.

### Validação e limites
- 36 testes passaram: instalação, restauração, preservação de arquivos, reserva offline e recuperação em Lua, leitura local/Range e transporte HTTP não bloqueante com envios parciais simulados.
- Pacote real instalado renderizado no navegador com amostra de telemetria simulada: biblioteca carregada, sem asset ausente, erro JS ou acesso ao Toolkit. Navegação e layout de 390 px conferidos novamente.
- Execução efetiva dentro do CSP 0.2.8 e teste físico com Toolkit encerrado ainda precisam de validação na pista. Não há resultado de jogo nesta entrega. Mudanças em dimensões/scripts podem exigir recarregar a sessão; atualização visual durante a sessão não foi certificada.
- Sem commit ou publicação. A primeira sessão após a migração deve carregar o novo mod e os scripts instalados.

## 13/12/2026 — interface Mothership DS e tutorial (local, sem publicação)

### Interface e uso
- Tokens locais do Mothership DS e estilos de Button reutilizados, tema Flat escuro, superfícies, campos, foco e indicação de aba ativa pelo anel do sistema. Licença MIT incluída; sem dependência de rede para os estilos.
- Instalação e gerenciamento/restauração separados; tipos de tela traduzidos no catálogo. Lista de vínculos com colunas alinhadas e adaptação para telas estreitas.
- Quinta aba Tutorial e acesso “Como usar”, com passos de exportação/instalação, criação, escolha da malha, múltiplas telas, músicas, captura/reserva de botões, teste na pista e solução de problemas. Atalhos levam às áreas correspondentes.
- Navegação por setas, Home e End atualizada para cinco abas; atalho para pular ao conteúdo e respeito a movimento reduzido. Mensagem de sucesso evita expor JSON de configuração.

### Compatibilidade, validação e limites
- Criador compilado e snapshot do fornecedor preservados. Sem alteração nas telas instaladas ou nos vínculos do usuário.
- QA de navegador: cinco abas, atalhos do tutorial, teclado, quinze linhas de controles, editor carregado e preservado entre abas, ausência de erro JS e de overflow horizontal nas quatro áreas a 390 px. Inspeção visual por capturas desktop e mobile.
- Verificações existentes de editor, controles e múltiplas telas passaram. Esta entrega não inclui novo teste no Assetto nem certificação geral de acessibilidade ou de outros temas.
- Sem versão publicada ou commit de publicação nesta entrega. Atualizar a página do Toolkit para carregar a interface.

## 13/12/2026 — reserva de botões por carro (local, sem publicação)

- Opção “Reservar os botões mapeados para este carro”, habilitada por padrão, com estado real da reserva na interface.
- Ponte Lua do CSP recarrega controles após mudanças e informa quando a reserva está aplicada. A ponte foi detectada conectada nesta sessão; Camposa ainda sem vínculos salvos no momento da verificação.
- Conflitos de botões e POV do Content Manager, incluindo modificadores e vínculos alternativos, suspensos apenas no perfil ativo. Correspondência por GUID; eixos e comandos de outros dispositivos preservados.
- Ao reservar D-pad, a navegação nativa de boxes e a captura do D-pad pelo quick-pits do CSP são suspensas durante o uso desse perfil.
- Restauração ao trocar/sair do carro, encerrar o Toolkit, perder heartbeat ou recuperar uma interrupção, com journal e comparação das linhas aplicadas. Mudanças externas posteriores são preservadas.
- Token local persistente evita invalidar as telas a cada reinício do serviço. App de apoio instalado em apps/lua/CaetechControls; não altera o snapshot do fornecedor.
- Formato de POV e alternativas conferido no código público do Content Manager; RELEASE_DPAD e integração de boxes conferidos na configuração instalada do CSP.
- Validação: 31 testes passaram, incluindo reserva/restauração em perfis temporários e execução da ponte Lua com APIs simuladas. Ponte conectada confirmada no jogo; cada ação física e supressão efetiva dos menus ainda precisa de validação com o volante. Os testes simulados não são apresentados como testes no Assetto.

## 13/12/2026 — criador integrado e navegação do Toolkit (local, sem publicação)

### Usabilidade
- Áreas separadas para Telas do carro, Criador de telas, Botões do volante e Músicas; carro selecionado mantido entre áreas e navegação por teclado nas abas.
- Editor aberto localmente sob demanda, com canvas ampliado e projeto mantido ao alternar áreas. Distribuição compilada do CCC incluída; origem e commit registrados em editor/source.json. Fonte privado e repositório de publicação não foram alterados.
- Exportar ZIP no criador envia o pacote diretamente ao catálogo, seleciona a skin e leva à instalação; PNG, máscaras e presets continuam com seus downloads normais.
- Substituição de skin existente exige confirmação e guarda arquivos anteriores no catálogo. Importação valida pertencimento dos arquivos à skin e desfaz gravações em caso de falha.
- Caminho do Assetto recolhido em detalhes; quebra de textos longos e navegação ajustadas para tela estreita.

### Detecção de telas
- Malhas detectadas no KN5 estático por materiais cluster/upper com proporção, textura de painel legado e cor-chave FEFEFE do relatório de exportação.
- Superfície do housing não é confundida com multimídia pelo nome; versos _BACK duplicados são ignorados.
- Candidata única preenche a malha; ambiguidade mantém escolha explícita e edição manual. Modelos protegidos/não suportados e exportações sem relatório têm fallback manual.
- Camposa analisado com as malhas 244_0 para cluster e 246_2 para multimídia FEFEFE, preservando a escolha já instalada.

### Validação e limites
- 24 testes automatizados passaram: detecção, importação com backup, isolamento de arquivos e regressões das integrações existentes.
- Editor local carregou com quatro áreas e sem assets faltando ou erros JS. Exportação real do CCC importada em catálogo temporário; conflito na SX chegou ao diálogo e foi cancelado sem alterar as telas do usuário.
- Layout do editor revisado em desktop; interface verificada a 390 px sem rolagem horizontal. As simulações do editor continuam separadas da telemetria real do Assetto.
- Salvar/abrir projetos usa os mecanismos existentes do CCC; a instalação no carro continua como uma ação explícita após a importação. Nada publicado ou enviado ao Discord.

## 13/12/2026 — múltiplas telas e botões do volante (local, sem publicação)

### Telas por carro
- Camposa: superfície estática antiga 245_3 e seu verso ocultados na configuração do cluster para eliminar sobreposição; destino FEFEFE da multimídia preservado. Malhas ocultas ficam registradas por tela e são preservadas nas atualizações. A ocultação agora é aplicada por malha a cada quadro, com contagem registrada no log; recarga completa da sessão solicitada para descartar o material antigo. Validação visual pendente.
- Caetech Camposa Cortavento instalado como caetech_camposa_cortavento: cluster SX na malha FX_EFixtureType__EFT_INTERIOR_244_0 (material 65krpm) e multimídia Caetech Padrão na FX_EFixtureType__EFT_INTERIOR_246_2 (M_Example_Custom_Texture_Paint, cor-chave FEFEFE), identificadas no KN5. O primeiro destino da multimídia, 245_3, era uma superfície do housing e foi corrigido após o teste visual de Valnez. Ajustes de áudio e piloto aplicados com backup; validação conjunta na pista pendente.
- Multimídia, cluster e tela superior podem coexistir em malhas diferentes, com runtimes separados.
- Interface lista telas instaladas e permite atualizar ou restaurar apenas a selecionada; malhas em uso e alterações posteriores conflitantes são recusadas.
- Migração da instalação antiga preserva alterações externas e guarda configuração e runtime anteriores. Multimídia do OrorO JP3 migrada, sem instalar um cluster em malha desconhecida.
- Sincronização de visualização, música, volume, configurações e reset da viagem entre telas; somente a tela principal reproduz música e ventilação.

### Botões do volante
- Nova seção no Toolkit com captura, limpeza e persistência de vínculos por carro, usando GUID do dispositivo reconhecido pelo Assetto.
- Captura de botões e direcional/POV, com prazo de 20 segundos e recusa de vínculos duplicados.
- Quinze ações: menu de cinco direções do PS Tech Toolkit, visualização do cluster, reset da viagem, música, ventilação, faróis/alto e velocidade do limpador.
- G29 detectado pela ponte dentro do jogo. O mapeamento adicional é salvo em controls.json; controles originais do Assetto permanecem sob sua configuração existente.

### Validação e limites
- 17 testes automatizados passaram, incluindo coexistência, restauração parcial, migração com alterações externas, captura e duplicatas.
- Duas telas em Chromium: comando de visualização chegou ao cluster, volume sincronizou e áudio do cluster permaneceu parado; UI mostrou o G29 e 15 ações, sem erros JS. Player e climatização passaram na regressão de navegador.
- Captura com botão físico, ações nativas e duas malhas simultâneas ainda exigem validação no Assetto. Cada skin precisa oferecer o componente de menu para desenhar os controles do computador de bordo.
- Serviço continua local e sem inicialização automática no login; nada publicado ou enviado ao Discord.

## 13/12/2026 — telemetria e computador de bordo (local, sem publicação)

- Ponte ampliada para turbo, pressão/temperatura do óleo, tensão, força G, pneus, temperatura ambiente e odômetro. Óleo e tensão são estimativas fornecidas pelo CSP; sinais ausentes permanecem sem valor.
- Pressões dos pneus convertidas de PSI para bar e turbo adaptado para os instrumentos do CCC; TPMS habilitado quando os dados chegam.
- Computador de bordo com memórias desde a partida, desde o abastecimento e de longo prazo, salvas por carro. Usa distância e tempo da simulação e variação de combustível, tratando pausa, reset e reabastecimento.
- Consumo médio, janela de consumo recente, velocidade média, combustível consumido, histórico e autonomia calculada; autonomia fica indisponível até haver consumo medido suficiente.
- Mapa, música, ventilação e toque confirmados por Valnez nos testes anteriores.
- Validação: 13 testes automatizados passaram; teste de navegador preservou reprodução, pausa, busca e climatização sem erros JavaScript. Telemetria e mapa reconfirmados no log após recarga; valores dos novos instrumentos ainda precisam de conferência visual no jogo.

## 13/12/2026 — teste do OrorO JP3 e integrações locais (sem publicação)

### Central e compatibilidade
- Central Caetech Padrão importada do CCC e instalada no OrorO JP3.
- Transporte Lua–JavaScript por mensagens do CEF, com confirmação no log; telemetria recebida no Assetto.
- Cliques por raycast da malha e estado global do mouse. Valnez informou que a interação parece funcionar.
- Correção de bloqueio indevido da navegação de páginas; avisos específicos para funções ainda não integradas.
- Aumento de prioridade do CEF desativado nesta instalação: Proton 9 não implementa a chamada usada pelo navegador.

### Música e mapa
- Player independente na própria central, sem depender de MPD, MPRIS ou outro aplicativo do sistema.
- Pasta configurável no Toolkit, persistente; subpastas agrupadas em playlists, com botão para reler a biblioteca.
- Reprodução, pausa, próxima/anterior, busca, shuffle e volume; seleção e posição lembradas sem iniciar reprodução automaticamente.
- Streaming por intervalos HTTP para busca na faixa; somente arquivos indexados dentro da pasta configurada, ignorando links simbólicos.
- Formatos aceitos: MP3, OGG, WAV, FLAC, M4A, OPUS e WEBM, sujeitos aos codecs disponíveis no CEF.
- Mapa pelo traçado AI real da pista, posição do carro e bússola; sem cálculo de rotas externas. Confirmação agora exige DOM pronto e traçado realmente presente no PSMap, evitando perder o mapa durante o carregamento. Regressão testada; Valnez confirmou o mapa na pista.
- Serviço temporário de usuário mantém o Toolkit ativo fora do terminal; não habilitado para iniciar no login.

### Ajustes locais do carro e limites
- Identificador ASCII caetech_ororo_jp3 e aliases de áudio; som do motor ainda precisa de confirmação do usuário.
- Modelo de piloto mantém o esqueleto original e desativa a visibilidade das nove malhas. A tentativa anterior com modelo vazio causou crash e foi substituída; o usuário confirmou que o jogo voltou a abrir.
- Climatização sonora com o gerador Web Audio original de psFan.lua: intensidade, saídas de ar e recirculação alteram o vento. Preferências persistentes; som silenciado fora da cabine, sem foco, em pausa ou sem telemetria. Não altera a física ou temperatura do Assetto.
- Câmera de ré, sensores e assistências ainda sem adaptação.
- Backups locais preservados; mudanças manuais posteriores no carro continuam impedindo restauração automática para não serem apagadas.
- Testes de biblioteca, persistência, Range HTTP e proteção contra links externos passaram, além dos testes existentes. Em Chromium, um WAV temporário silencioso foi reproduzido, pausado e reposicionado, com climatização liberada e preferências salvas, sem erros JS. Som e controles no Assetto e mapa ainda precisam de confirmação visual/auditiva.

## 13/12/2026 — implementação local, sem publicação ou commit

### Base e catálogo
- Snapshot do PS Tech Toolkit 2.2.1 do Pedro preservado em vendor/, conforme autorização informada por Valnez. Origem e hashes em vendor/source.json.
- Catálogo do fornecedor e importação dos pacotes SX, Órbita e P S Classic do CCC.

### Integração Assetto
- Aplicativo local nas portas 4786 (configuração) e 4787 (páginas somente leitura).
- Instalação de scriptable display CSP na malha informada, com substituição do display anterior exclusivo da malha e backup integral do ext_config.ini.
- Restauração exata, recusando arquivos alterados depois da instalação.
- Ponte para velocidade, RPM, marcha, combustível, temperatura da água e pedais. Dados ausentes não são preenchidos com amostras.
- Atalho local Caetech Toolkit · Assetto Corsa.

### Validação e limites
- Testes automatizados de restauração, conflitos, caminhos e unidades; três skins carregadas em Chromium sem erros JS, usando dados controlados.
- Instalação inicial da SX no Volkrad Speedster Jetto Langheck Koncept, na malha INTERIOR_MESH_abscreen_race_187.
- Sem validação dentro do Assetto. CEF/CSP sob Proton, renderização e atualização real pendentes.
- Navegação, mídia, toque, assistências e identificação automática de malhas KN5 ainda não portados.
- Aplicativo deve permanecer rodando durante a sessão; reexportar o carro pode exigir reaplicar a integração.
