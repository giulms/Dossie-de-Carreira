# 📁 Dossiê de Carreira

> Portfólio profissional desenvolvido em **HTML, CSS e JavaScript puro**, publicado via **GitHub Pages**.  
> Projeto da cadeira de Projetos — Cesar School.

---

## 🌐 Acesse o site

**[giulms.github.io/Dossie-de-Carreira](https://giulms.github.io/Dossie-de-Carreira)**

---

## 👤 Sobre

**Giulliano Muniz** — Quality Engineer  
Estudante de Análise e Desenvolvimento de Sistemas na **Cesar School** (Mar 2024 – Jul 2026).  
Atua na **Accenture** em projetos de automação de testes para Telecomunicações e Serviços Financeiros.

---

## 🗂️ Estrutura do Site

| Página | Descrição |
|--------|-----------|
| `index.html` | Início — apresentação e navegação |
| `perfil.html` | Perfil profissional, experiência e competências |
| `diagnostico.html` | Pontos fortes, dificuldades e plano de melhoria |
| `contexto.html` | Mercado de trabalho e análise de vagas |
| `hipoteses.html` | Objetivos de curto, médio e longo prazo |
| `experimentacao.html` | Participação em projetos e experimentos |
| `evidencias.html` | Certificados, prints e documentos |
| `projetos.html` | Timeline e detalhes de todos os projetos |
| `planejamento.html` | Pós-graduação, certificações e marcos |
| `sintese.html` | Evolução e carta profissional |

---

## 📁 Organização dos Arquivos

```
/
├── index.html
├── perfil.html
├── diagnostico.html
├── contexto.html
├── hipoteses.html
├── experimentacao.html
├── evidencias.html
├── projetos.html
├── planejamento.html
├── sintese.html
│
├── css/
│   └── style.css          # Estilos globais
│
├── js/
│   ├── sidebar.js          # Sidebar compartilhada (injeta em todas as páginas)
│   └── main.js             # Carrega dados.json e preenche elementos dinâmicos
│
└── info/
    ├── dados.json          # ⚙️ Dados pessoais centralizados
    ├── foto.jpg            # Foto de perfil
    ├── curriculo.pdf       # Currículo atualizado
    └── ...                 # Certificados e evidências
```

---

## ⚙️ Como personalizar

Edite o arquivo `info/dados.json` para atualizar nome, foto, links e objetivos em todas as páginas automaticamente:

```json
{
  "nome": "Giulliano Muniz",
  "curso": "Análise e Desenvolvimento de Sistemas",
  "periodo": "5º Período",
  "email": "giulliano.mnz@gmail.com",
  "linkedin": "https://www.linkedin.com/in/giulliano-muniz-4510b0302/",
  "github": "https://github.com/giulms",
  "foto": "./info/foto.jpg",
  "curriculo": "./info/curriculo.pdf"
}
```

---

## 🚀 Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat&logo=github&logoColor=white)

- Sem frameworks, sem dependências
- Sidebar compartilhada via `sidebar.js`
- Dados centralizados em `info/dados.json`
- Layout responsivo (mobile + desktop)

---

## 🔄 Atualização Contínua

Semanalmente (~20 min):

1. Atualizar conteúdo das páginas `.html`
2. Adicionar evidências em `/info/`
3. Atualizar `dados.json` se necessário
4. `git add . && git commit -m "update" && git push`

---

## 📬 Contato

| | |
|---|---|
| 📧 Email | giulliano.mnz@gmail.com |
| 💼 LinkedIn | [giulliano-muniz-4510b0302](https://www.linkedin.com/in/giulliano-muniz-4510b0302/) |
| 🐙 GitHub | [github.com/giulms](https://github.com/giulms) |

---

<p align="center">Feito com 💜 por <strong>Giulliano Muniz</strong> — Cesar School 2026</p>

