# Caetech Toolkit · Assetto Corsa

[**Abrir o Toolkit web**](https://valnezjr.github.io/caetech-toolkit-assetto/) · [Conector local](https://valnezjr.github.io/caetech-toolkit-assetto/conector/) · [Runtime separado](https://valnezjr.github.io/caetech-runtime-assetto/)

Aplicação web para criar telas, consultar o tutorial e configurar a integração Caetech com Assetto Corsa. Interface e editor são hospedados no GitHub Pages; a preparação usa a File System Access API mediante seleção da pasta; configurações dos carros usam o conector local.

## Uso

- **Criar telas e consultar o tutorial:** abra o site. Não precisa do conector. Exportar uma tela sem conexão baixa o ZIP no navegador.
- **Preparar a instalação:** em Chrome/Edge, abra Instalação e atualizações e clique em Preparar Assetto. Escolha a pasta principal do jogo. Runtime, conector e Node portátil são instalados juntos. Requer CSP 0.2.8+ já instalado, Windows x64 ou Linux x64.
- **Ativar uma vez:** execute Ativar Caetech Toolkit.cmd (Windows) ou `sh ativar-caetech-toolkit.sh` (Linux) na pasta do jogo. Isso registra o protocolo local. Nas próximas vezes, use **Abrir conector instalado** no site e confirme no navegador.
- **Alternativa manual:** baixe o conector separado e use Node.js 24+. Firefox/Zen podem conectar ao serviço local, mas não oferecem a seleção direta da pasta usada nesta preparação.
- O navegador pode pedir permissão para acessar serviços deste computador. Essa permissão é necessária para consultar a instalação pelo site.
- Em Instalação e atualizações, informe a pasta principal do Assetto Corsa. Selecione o carro e aplique as telas; músicas e vínculos do volante continuam por essa conexão local.
- **Para jogar:** o site e o conector podem ser encerrados. O Runtime do CSP executa as telas instaladas.

## Arquitetura e dados

GitHub Pages distribui a interface e os manifestos. Pacotes são baixados do repositório oficial no GitHub, com verificação SHA-256. Node portátil inclui a licença upstream. O criador roda no navegador. O conector expõe uma API apenas em loopback e utiliza sessão temporária após confirmação local. CORS é limitado à origem oficial e todas as chamadas vindas do site precisam da sessão; páginas e token persistente locais não são expostos a essa sessão.

Arquivos do Assetto, músicas e perfis ficam no computador. Não há serviço de upload no Pages. O download separado do Runtime e seu manifesto permanecem no repositório caetech-runtime-assetto.

Este repositório contém a distribuição compilada, editor compilado e ZIP do conector. O link de download usa o arquivo original do GitHub; o checksum consta em distribution.json. O catálogo do conector começa vazio, com os serviços compartilhados necessários; não contém os carros, telas pessoais, preferências ou tokens do responsável pela publicação. Créditos e licenças dos componentes de compatibilidade acompanham a distribuição.

## Manutenção e testes

Gerar no projeto de desenvolvimento com node tools/build-toolkit-site.cjs <pasta-desta-distribuicao>. Não copiar o repositório privado inteiro. Conferir tokens/dados locais, testes de pareamento/CORS, exportação sem conector, conexão local, aplicação/restauração em instalação temporária e layout estreito antes de publicar. O workflow publica somente a aplicação e os downloads.

Validado em Chromium com permissão de rede local concedida: criador/exportação sem conector, pareamento, API autenticada, proteção do HTML local, desconexão, projeto preservado e largura de 390 px. O pacote compilado iniciou com HOME vazio e importou/aplicou/restaurou uma tela em instalação temporária no Linux. Windows e Zen/Firefox ainda precisam de validação manual. Sem novo teste de pista nesta publicação.

Sessões web expiram após oito horas ou ao reiniciar o conector. Se a API local mudar, baixe uma versão nova do conector. O aplicativo web é atualizado ao recarregar a página.

Responsabilidades de arquitetura, estado e testes desta distribuição estão reunidas neste README, seguindo ~/dotfiles/ai/PADRAO-PROJETOS.md. Publicação requer pedido explícito.
