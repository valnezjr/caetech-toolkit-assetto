# Caetech Toolkit · Assetto Corsa

[**Abrir o Toolkit web**](https://valnezjr.github.io/caetech-toolkit-assetto/) · [Conector local](https://valnezjr.github.io/caetech-toolkit-assetto/conector/) · [Runtime separado](https://valnezjr.github.io/caetech-runtime-assetto/)

Aplicação web para criar telas, consultar o tutorial e configurar a integração Caetech com Assetto Corsa. Interface e editor são hospedados no GitHub Pages; a preparação usa a File System Access API mediante seleção da pasta; configurações dos carros usam o conector local.

## Uso

- **Soundworks:** crie e ouça motores no navegador, agora com bases revisadas, admissão própria, famílias VR/W, 2T/diesel e START/STOP por pressão sustentada. O botão Guia do Soundworks oferece Primeiro som (6 passos) e Tour completo (14), sem alterar o motor nem ligar áudio automaticamente. Para gerar bancos, prepare AC Audio SDK 1.9 na pasta do jogo e FMOD Studio 1.08.12 (download oficial com login); no Linux, use Wine e o prefixo descrito no guia. Links de preparação ficam em Instalação e atualizações e em Aplicar som. FMOD/SDK não são incluídos no instalador.

- **Criar telas e consultar o tutorial:** abra o site. Não precisa do conector. Exportar uma tela sem conexão baixa o ZIP no navegador.
- **Instalar no Assetto Corsa:** baixe o pacote do seu sistema no site, extraia o ZIP completo e execute Instalar Caetech.cmd (Windows) ou `sh instalar-caetech.sh` em um terminal (Linux). O instalador inclui Runtime, conector e Node portátil, pede a pasta do jogo, registra a conexão e abre o site no navegador padrão. CSP 0.2.8+ já instalado é pré-requisito.
- **Nas próximas visitas:** use Conectar ao Assetto no site e confirme a abertura do aplicativo. Não precisa executar um ativador separado.
- **Compatibilidade:** Windows x64 e Linux x64. Zen/Firefox podem ser usados no fluxo principal. No Linux, a seleção de pasta usa zenity/kdialog quando disponíveis e permite informar o caminho no terminal como alternativa. Preparação direta pelo navegador e downloads separados ficam como opções avançadas.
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
