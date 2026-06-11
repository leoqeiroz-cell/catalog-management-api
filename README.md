# ShopFlow Catalog API

API REST desenvolvida com Express.js e TypeScript para gerenciamento de categorias e produtos.

## Funcionalidades

### Categorias

* `GET /category`
* `GET /category/:id`
* `POST /category`
* `PUT /category/:id`
* `DELETE /category/:id`
* Paginacao com Query String
* Validacao de UUID

### Produtos

* `GET /products`
* `POST /products`
* `DELETE /products/:id`
* Filtro por categoria

### Validacao

* Zod
* SafeParse
* Middleware reutilizavel `validateData`

### Arquitetura

* Routers
* Controllers
* Schemas
* Middlewares

### Tecnologias

* Node.js
* Express.js
* TypeScript
* Zod

## Como executar

```bash
npm install
npm run dev
```

Para gerar a versao compilada:

```bash
npm run build
npm start
```

## Exemplos de uso

### Criar categoria

```json
{
  "name": "Eletronicos"
}
```

### Criar produto

```json
{
  "name": "Notebook",
  "price": 3899.9,
  "categoryId": "7ebc0d92-67b2-49b8-9564-193f8f2381d2"
}
```

## Observacao academica

O projeto aplica separacao de responsabilidades: os routers apenas direcionam as requisicoes, os controllers tratam a resposta HTTP e os schemas concentram as regras de validacao com Zod.

Repositorio de entrega: [leoqeiroz-cell/catalog-management-api](https://github.com/leoqeiroz-cell/catalog-management-api)
