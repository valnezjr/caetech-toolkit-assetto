# Histórico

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
