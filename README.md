# 🎙️ Gerenciador de Podcasts 

Uma aplicação inspirada na experiência de navegação da Netflix para organizar e disponibilizar episódios de podcasts em vídeo, agrupados por categorias.

## 📖 Sobre o Projeto

O **Podcast Manager** é uma API desenvolvida para centralizar episódios de podcasts e facilitar sua consulta através de categorias e filtros de busca.

O objetivo é proporcionar uma experiência simples e organizada para consumir conteúdos de diferentes podcasts, permitindo que os usuários encontrem rapidamente episódios relacionados aos seus interesses.

---

## ✨ Funcionalidades

### 📂 Listagem de episódios por categoria

Os episódios são agrupados em categorias para facilitar a navegação, como:

* Saúde
* Esporte
* Bodybuilder
* Mentalidade
* Humor
* Corrida
* Entre outras

---

## 🚀 Tecnologias Utilizadas

* **TypeScript** — Linguagem principal do projeto.
* **Node.js** — Ambiente de execução JavaScript no servidor.
* **TSX** — Executor para projetos TypeScript.
* **Tsup** — Ferramenta para build e empacotamento.
* **@types/node** — Definições de tipos para Node.js.

---

## 📁 Estrutura da API

### Listar todos os episódios

**Endpoint**

```http
GET /list
```

**Descrição**

Retorna todos os episódios cadastrados organizados por categorias.

**Exemplo de Resposta**

```json
[
   {
    "podcastName": "flow",
    "episode": "RUBENS BARRICHELLO - Flow #339",
    "videoId": "4KDGTdiOV4I",
    "categories": ["esporte", "corrida"]
  },

  {
    "podcastName": "venus",
    "episode": "Pedro - Venus #100",
    "videoId": "00001",
    "categories": ["esporte"]
  }
]
```
---
## 📌 Casos de Uso

* Organização de conteúdos de podcasts.
* Catálogo de vídeos por categoria.
* Consulta rápida de episódios específicos.
* Base para aplicações de streaming ou agregadores de conteúdo.

---

## 📄 Licença

Este projeto está licenciado sob a licença MIT.

Desenvolvido como projeto de estudo para prática de desenvolvimento de APIs com TypeScript e Node.js.

---

