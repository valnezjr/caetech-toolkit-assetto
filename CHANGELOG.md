# Histórico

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
