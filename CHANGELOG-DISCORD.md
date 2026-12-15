# Caetech Toolkit — Correção de versões — 15/12/2026

- Corrigida a reutilização de conector antigo após instalar uma atualização do Soundworks.
- Studio, módulos e worklet carregam a mesma revisão para evitar mistura de cache.
- A geração identifica versões diferentes antes de começar e informa qual conector está respondendo.
- A mensagem deixou de mandar apenas salvar o projeto quando é necessário atualizar/reiniciar o conector.

**Como atualizar:** encerre o conector antigo, baixe o novo instalador e execute com Assetto e Content Manager fechados. Depois recarregue o site com Ctrl+F5 e conecte novamente.

152 testes aprovados e reprodução no Chromium conferida. Sem novo teste no Assetto ou compilação nativa Windows. Bloqueios EPERM do Windows ainda precisam ser resolvidos localmente.
https://valnezjr.github.io/caetech-toolkit-assetto/
