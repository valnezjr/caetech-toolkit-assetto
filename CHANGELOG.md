# Histórico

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
