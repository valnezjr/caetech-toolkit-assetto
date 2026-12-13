# Histórico

## 13/12/2026 — Lista focada em carros do Automation

- A lista exclui carros convencionais e identifica exports do Automation pelas tags, autoria do exportador ou cabeçalho do relatório, sem depender do nome da pasta.
- Filtro inicial mostra carros com padrões de tela no relatório ou com configuração Caetech existente. Desmarcar permite os demais carros do Automation para configuração manual; carros convencionais permanecem fora.
- Opções indicam cluster, multimídia e tela superior. Seleções ocultas pelo filtro são substituídas por uma opção válida, com contagem e estado vazio.
- Listagem usa somente metadados/relatórios, evitando carregar todos os KN5. A malha exata continua sendo validada na inspeção/aplicação. Cache da inspeção mantém entradas por modelo sem limpar toda a coleção após 20 arquivos.
- Conector atualizado para protocolo interno 3; o lançador substitui o serviço anterior ao abrir a versão nova para disponibilizar os dados de compatibilidade.
- Validação: 53 testes automatizados e filtro no navegador, inclusive em 390px. Na instalação do ambiente: 18 exports do Automation e quatro opções no filtro inicial. Teste em pista não realizado nesta entrega.
- Publicação: commit desta atualização no histórico Git da distribuição, em 13/12/2026.

## 13/12/2026 — Estados de conexão e notificações

- Conectar ao Assetto mostra abertura, espera, verificação autenticada e conexão confirmada. Tem cancelamento, timeout, recuperação por janela local e orientação para instalar/reparar. Uma resposta de abertura do sistema não é tratada como sucesso; a API da instalação precisa autorizar o acesso.
- Notificações do Mothership DS para progresso, informação, sucesso e erro, com ações, dispensa, temporizador e histórico da sessão. Erros e operações em andamento permanecem visíveis. As mensagens são compostas como texto, sem interpretar HTML dos arquivos ou erros.
- Aplicação/restauração de telas, importação, músicas, mod, exportação do criador e encerramento do conector passam a mostrar feedback. Downloads são identificados como solicitados, sem afirmar que terminaram; captura de botão e atualização aguardando jogo fechado não são anunciadas como concluídas.
- Botões de uma operação preservam os estados anteriores ao serem liberados, sem habilitar indevidamente controles de outras áreas. Perda de conexão, sessão expirada e falhas da consulta de controles têm aviso e recuperação.
- Corrigido registro do protocolo no Linux: cache de aplicativos atualizado e caminhos simples sem aspas incompatíveis com o parser genérico do xdg-open. Abertura pelo protocolo e autorização na instalação real do ambiente foram verificadas sem reinstalar suas telas.
- Validação: 52 testes automatizados; estados com timeout, bloqueio de pop-up, cancelamento, resposta tardia, token recusado, progresso e erro/sucesso de operações, histórico e viewport de 390px. Compatibilidade nativa do Windows e teste em pista não validados nesta entrega.
- Publicação: commit desta atualização no histórico Git da distribuição, em 13/12/2026.

## 13/12/2026 — Instalação completa em um único fluxo

- Tutorial reorganizado em cinco etapas navegáveis, com foco acessível, retomada da etapa, instruções curtas, ações para as áreas correspondentes e confirmação esperada em cada etapa. Cards, badges, alertas, acordeões e contador de etapas usam os estilos e tokens do Mothership DS, compostos em HTML. Ajuda agrupada por sintoma e validada por teclado e em 390px.
- A entrada principal passa a ser Instalar no Assetto Corsa. Um ZIP completo por sistema inclui Runtime, conector e Node portátil. Extraia o ZIP e execute o instalador; ele pede a pasta principal do jogo, instala e registra a conexão local, abrindo o Toolkit no navegador padrão.
- Nas próximas visitas, Conectar ao Assetto inicia o conector instalado. A seleção nativa de pasta elimina a dependência de Chrome/Edge do fluxo principal; preparação direta pelo navegador fica em opções avançadas.
- Instalação do pacote funciona offline, com SHA-256 dos componentes, backup e preservação de alterações posteriores. O Runtime recebe seu token local sem baixar novamente o mod. Jogo aberto impede instalação.
- Compatibilidade: Windows x64 e Linux x64; CSP 0.2.8+ deve estar instalado previamente. No Linux usa zenity/kdialog para escolher a pasta ou pede o caminho no terminal quando indisponíveis. Downloads separados continuam disponíveis.
- Validação: 52 testes automatizados; ZIP extraído e instalação offline executados com o Node incluído em uma pasta temporária com espaços. Interface verificada sem File System Access API e em 390px. Seletor e registro nativos no Windows e teste em pista não validados nesta entrega.
- Publicação: commit desta atualização no histórico Git da distribuição, em 13/12/2026.

## 13/12/2026 — Preparação pelo site e abertura do conector

- Em Chrome/Edge, Preparar Assetto permite escolher a pasta principal do jogo e instalar Runtime, conector e Node.js portátil 24.24.0 juntos. Windows x64 e Linux x64; CSP 0.2.8+ já instalado é pré-requisito.
- O ativador criado na pasta do jogo registra uma vez o protocolo caetech-toolkit. Depois, Abrir conector instalado inicia o serviço e conecta a mesma página, mediante confirmação do navegador. O site não executa programas sem essa ativação local.
- Downloads verificam SHA-256, caminhos e limites; instalação tem backup e recuperação, preserva alterações posteriores e bloqueia com heartbeat do jogo ativo.
- Conector separado e Runtime separado continuam disponíveis. Firefox/Zen podem usar o conector, mas a seleção direta da pasta exige Chrome/Edge.
- Validação: 50 testes automatizados; preparação completa em pasta temporária, Node portátil Linux executado e pareamento do botão no Chromium com resposta nativa simulada. Ativação nativa no Windows e teste em pista não realizados nesta entrega.
- Publicação: commit desta atualização no histórico Git da distribuição; fonte de desenvolvimento separado.

## 13/12/2026 — primeira distribuição web do Toolkit

- Interface completa no GitHub Pages, com editor integrado e tutorial disponíveis sem conector.
- Exportação sem conexão baixa ZIP; instalação, catálogo local, músicas e volante utilizam conector durante a configuração.
- Conexão confirmada em janela local, sessão temporária e controle de origem/token. O site não acessa diretamente o token persistente ou o HTML local.
- ZIP do conector compilado para execução com Node.js 24 ou posterior; catálogo inicial vazio, serviços compartilhados e lançadores Windows/Linux.
- Runtime preservado no canal separado caetech-runtime-assetto; site e conector podem ficar encerrados durante o jogo.
- 47 testes passaram no projeto de desenvolvimento. Fluxo web validado em Chromium com permissão local concedida e layout de 390 px; conector compilado importou, instalou e restaurou em ambiente Linux temporário. Windows e Zen/Firefox ainda aguardam conferência manual. Sem novo teste de pista.
- Distribuição inicial registrada no commit f751637 em 13/12/2026; identificação atual em distribution.json e nomes de assets/pacote derivados dos hashes, sem versão semântica inventada.
- Falha de conexão com o conector recoloca o site em modo web: exportar ZIP continua disponível. Botão de encerramento identifica o conector, preservando o editor aberto.

## 13/12/2026 — link de download do conector

- Download do conector aponta ao arquivo original do repositório GitHub. O Pages continua hospedando a aplicação e as instruções.
- Pacote 699b8b085409, introduzido na distribuição 83a0bc3, conferido com 6.216.275 bytes e SHA-256 correspondente ao manifesto. O artefato da implantação também continha o pacote íntegro; a cópia servida pelo Pages havia retornado zero bytes.
