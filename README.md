# Nossa História — álbum digital

Projeto estático em HTML, CSS e JavaScript, responsivo para celular e desktop. Não precisa de backend ou banco de dados.

## Executar localmente

Abra `index.html` no navegador ou execute um servidor estático na pasta do projeto:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Personalização obrigatória

1. Em `script.js`, altere `relationshipStartDate` para a data real do relacionamento no formato `AAAA-MM-DD`.
2. Em `index.html`, substitua as imagens de demonstração por fotos do casal. Atualize tanto o `src` da imagem quanto o `data-full` do botão correspondente na galeria.
3. Coloque um arquivo de áudio próprio ou licenciado em `assets/sua-musica.mp3`. O botão de música já está configurado para esse caminho. A reprodução começa somente após a pessoa tocar no botão, conforme as políticas dos navegadores.
4. Edite os textos da linha do tempo e da carta para contar a história de vocês.

## Deploy

O projeto pode ser publicado diretamente como site estático na Vercel, Netlify ou GitHub Pages. Não há etapa de build.

As fontes são carregadas do Google Fonts e as fotos de demonstração usam imagens externas do Unsplash. Para uma versão totalmente independente de serviços externos, baixe as imagens escolhidas e atualize os caminhos para arquivos locais.
