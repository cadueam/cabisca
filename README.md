# Cabisca — Estúdio Criativo

Site oficial da Cabisca, estúdio criativo de design e fotografia.

## Estrutura de arquivos

```
cabisca/
├── index.html          # Página principal
├── css/
│   └── style.css       # Todos os estilos
├── js/
│   └── main.js         # Interações (lightbox, bento grid, formulário)
├── img/
│   ├── logo.png        # ← Adicionar sua logo aqui
│   ├── foto-equipe.png # ← Adicionar foto de vocês na seção "Sobre"
│   ├── post-id.png
│   ├── post-imagem-texto.png
│   ├── post-quotes.png
│   └── post-principal.png
└── README.md
```

2. Adicione `logo.png` na pasta `img/` e ative a linha da logo no `index.html`
3. Adicione `foto-equipe.png` na pasta `img/` para a seção Sobre
4. Adicione mais imagens em `img/` e substitua os placeholders no `index.html`
5. Abra `index.html` no navegador — funciona sem servidor

## Formulário de contato

O formulário atualmente exibe uma confirmação visual ao enviar.
Para receber os e-mails de verdade, integre com um dos serviços abaixo:

### Opção 1 — Formspree (mais fácil, gratuito)
1. Acesse [formspree.io](https://formspree.io) e crie uma conta
2. Crie um novo form e copie o endpoint gerado
3. No `index.html`, troque a tag `<form>` por:
   ```html
   <form class="form" action="https://formspree.io/f/SEU_ID_AQUI" method="POST">
   ```
4. Remova o `onsubmit="handleSubmit(event)"` do form
5. Pronto — as mensagens chegam no e-mail cadastrado

### Opção 2 — EmailJS (sem backend, JS puro)
1. Acesse [emailjs.com](https://www.emailjs.com) e crie uma conta
2. Configure um serviço de e-mail (Gmail funciona)
3. Siga a documentação deles para integrar com o formulário existente em `js/main.js`

### Opção 3 — Netlify Forms (se hospedar no Netlify)
1. Adicione `netlify` como atributo no `<form>`
2. O Netlify captura os envios automaticamente no painel deles

## Hospedagem recomendada

- **GitHub Pages** — grátis, direto do repositório

## Adicionando mais fotos ao portfólio

No `index.html`, encontre os itens com classe `bi bX` que têm placeholder.
Substitua o conteúdo interno por:
```html
<img src="img/nome-da-sua-foto.jpg" alt="Descrição do projeto" loading="lazy">
<div class="bi-overlay"></div>
<div class="bi-label">Nome do projeto</div>
```
E adicione `data-src="img/nome-da-sua-foto.jpg"` na div pai para o lightbox funcionar.

---

Feito com 🖤 pela Cabisca Estúdio Criativo
