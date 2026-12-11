# Mykael Veículos

Exportação do site estático Mykael Veículos, revisão `69cf6ea`. O HTML em `src/index.html` reúne a página, as seções, os ícones SVG, os estilos e os scripts. A pasta `src/media/` contém as imagens, o logotipo e o vídeo da fachada. Todos os arquivos do site foram copiados sem alteração.

## Executar no computador

Use Node.js 22 ou superior. O projeto usa somente os módulos nativos do Node.js e não precisa instalar pacotes.

```sh
npm run dev
```

Abra http://127.0.0.1:3000/. Para gerar e visualizar a versão de publicação:

```sh
npm run build
npm start
```

O build copia o conteúdo de `src/` para `dist/`. O servidor local aceita requisições parciais para o vídeo.

## Hospedar na Vercel

Extraia o ZIP e envie a pasta `mykael-veiculos-vercel` a um repositório Git. Importe o repositório como projeto na Vercel. Se a pasta estiver dentro de um repositório maior, selecione-a em **Root Directory**. O `vercel.json` configura o preset **Other**, o comando `npm run build` e a saída `dist`.

A configuração original da origem está em `.openai/hosting.json` para referência. O controle de acesso privado do ChatGPT Sites pertence à plataforma de origem. Configure a proteção de acesso na Vercel antes da publicação se quiser manter a página restrita.

As chamadas ao WhatsApp e ao Instagram e o carregamento de fontes pelo Google Fonts mantêm os endereços usados na versão original e dependem de conexão.
