<div align="center">

# 🛡️ Safeguard

**Transforme o WhatsApp no sistema de vendas e BI do seu negócio.**

Registro de vendas, controle de estoque e relatórios de desempenho para o pequeno e médio varejista.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Java](https://img.shields.io/badge/Java-JAX--RS%20(Jersey)-ED8B00?logo=openjdk&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle-Database-F80000?logo=oracle&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-Jetty-C71A36?logo=apachemaven&logoColor=white)

---

## 📌 Sobre o projeto

Pequenos e médios varejistas costumam perder vendas por reposições esquecidas, falta de controle de estoque e oportunidades não aproveitadas. O **Safeguard** propõe levar o controle de vendas para onde o lojista já está: o **WhatsApp**.

A ideia da plataforma:

- 💬 **Registro de vendas pelo WhatsApp**, digitando no chat ou lendo o código do produto (EAN/QR Code) com a câmera do celular.
- 📦 **Estoque atualizado a cada venda**, com alertas de baixo volume e sugestões de reposição.
- 📊 **Painel de BI** com produtos mais vendidos, produtos encalhados, vendas totais e desempenho por região.
- 🤝 **Atacadistas conectados aos varejistas**, recebendo *insights* sobre demanda para recomendar quantidades.

### O que existe nesta entrega

| Parte | O que é | Tecnologias |
|---|---|---|
| 🌐 **Site** | Landing page, login/cadastro e área do lojista (registrar vendas, produtos vendidos, dashboard, conta e mockup do chat) | React, Vite, React Router, Chart.js, Recharts |
| ☕ **API REST** | CRUD dos recursos do negócio, com acesso ao Oracle via JDBC | Java, Jersey (JAX-RS), Maven, Jetty |
| 🗄️ **Banco de dados** | Script DDL com tabelas, sequences e triggers, e diagrama ER | Oracle |

> ℹ️ **Estado atual:** o site funciona de forma independente, com dados de exemplo e `localStorage`, e ainda não consome a API. O bot de WhatsApp é representado por um mockup de chat.

---

## 🌐 Site

### Páginas

| Rota | Página | O que faz |
|---|---|---|
| `/` | Home | Apresentação do produto, galeria, gráfico de causas de perda de vendas (Chart.js), seção de registro por QR Code, vídeo do pitch e FAQ |
| `/login` | Login e cadastro | Entrar ou criar conta, escolhendo o perfil **Lojista** ou **Atacadista** |
| `/lojista/registrar` | Registrar vendas | Escolhe o produto e a quantidade, registra a venda, limpa registros e **exporta um Excel** com os dados |
| `/lojista/lista-produtos` | Produtos vendidos | Tabela das vendas registradas, com busca por ID, nome ou EAN |
| `/lojista/dashboard` | Dashboard | Cards de indicadores e gráfico de barras do desempenho semanal, segmentado por região (Total, Nordeste, Sul e Sudeste) |
| `/lojista/conta` | Conta | Dados do usuário logado e troca de senha |
| `/lojista/chat` | Chat | Mockup de conversa no estilo WhatsApp, com respostas automáticas simples |

### Destaques

- Exportação para **Excel** (`mock_db_com_vendas.xlsx`) com uma aba para cada tabela do modelo: Users, Products, Wholesaler_Products, Retailer_Stock, Retailer_Sales, Insights e Wholesaler_Retailers.
- Gráficos com **Chart.js** (Home) e **Recharts** (Dashboard), com tooltip mostrando a participação da região na semana.
- Menu lateral com acesso rápido a Registrar vendas, Dashboard e Conta.
- Dados de exemplo em `src/data/MockData.js`, no mesmo formato das tabelas do banco.

### Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 20.19 ou superior.

```bash
cd Entrega/Site/site
npm install
npm run dev
```

Abra o endereço exibido no terminal (por padrão, `http://localhost:5173`).

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (pasta `dist`) |
| `npm run preview` | Visualiza o build localmente |
| `npm run lint` | Executa o ESLint |

---

## ☕ API REST

API em **Java** com **Jersey (JAX-RS, Jakarta)**, empacotada como `war` e executável com o plugin do **Jetty**. A organização segue um padrão em camadas simples:

```mermaid
flowchart LR
    C["Cliente<br/>Postman • Insomnia"] -- "JSON / HTTP" --> R["Resource<br/>rotas JAX-RS"]
    R --> D["DAO<br/>JDBC + SQL"]
    D --> F["ConnectionFactory"]
    F --> O[("Oracle")]
```

| Pacote (`br.com.fiap`) | Função |
|---|---|
| `resource` | Endpoints REST (um por recurso) |
| `dao` | Acesso ao banco com `PreparedStatement` |
| `model` | Classes de domínio serializadas em JSON |
| `factory` | `ConnectionFactory`, que abre a conexão com o Oracle |
| `config` | `ApplicationConfig`, que define o caminho base `/api` |

### Endpoints

Base: `http://localhost:8080/api`

| Recurso | Rota | Operações |
|---|---|---|
| Usuários | `/users` | `GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}` |
| Produtos | `/products` | `GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}` |
| Produtos do atacadista | `/wholesaler-products` | `GET`, `GET /{id}`, `POST`, `DELETE /{id}` |
| Estoque do varejista | `/retailer-stock` | `GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}` |
| Vendas do varejista | `/retailer-sales` | `GET`, `GET /{id}`, `POST`, `DELETE /{id}` |
| Insights | `/insights` | `GET`, `GET /{id}`, `POST`, `PUT /{id}`, `DELETE /{id}` |
| Atacadista ↔ varejista | `/wholesaler-retailers` | `GET`, `GET /{id}`, `POST`, `DELETE /{id}` |

Exemplo de `POST /api/users`:

```json
{
  "name": "Loja Norte",
  "email": "norte@lojista.com",
  "phone": "11999999999",
  "passwordHash": "<hash-da-senha>",
  "userType": "retailer"
}
```

`userType` aceita `retailer` (varejista) ou `wholesaler` (atacadista).

### Como executar

Pré-requisitos: JDK 15 ou superior, Maven e acesso a um banco Oracle com o script `Safeguard DDL.sql` já executado.

1. Abra a pasta `Entrega/Java/Java` na IDE.
2. Em `factory/ConnectionFactory.java`, informe a URL, o usuário e a senha do seu banco Oracle.
3. Suba a API:

   ```bash
   mvn jetty:run
   ```

4. Teste os endpoints no Postman, Insomnia ou similar, em `http://localhost:8080/api`.

> ⚠️ **Nunca versione suas credenciais do banco.** Mantenha usuário e senha fora do repositório.

---

## 🗄️ Banco de dados

O script `Safeguard DDL.sql` cria o schema no **Oracle**, com:

- **9 sequences** e **triggers** `BEFORE INSERT` que preenchem as chaves primárias automaticamente;
- chaves estrangeiras entre todas as tabelas;
- restrições de unicidade: e-mail do usuário, SKU do produto e os pares atacadista–produto, varejista–produto (estoque) e atacadista–varejista.

### Modelo relacional

```mermaid
erDiagram
    USERS ||--o{ WHOLESALERS : "é"
    USERS ||--o{ RETAILERS : "é"
    WHOLESALERS ||--o{ WHOLESALER_PRODUCTS : oferece
    PRODUCTS ||--o{ WHOLESALER_PRODUCTS : "é ofertado"
    WHOLESALERS ||--o{ WHOLESALER_RETAILERS : atende
    RETAILERS ||--o{ WHOLESALER_RETAILERS : "é atendido"
    RETAILERS ||--o{ RETAILER_STOCK : mantém
    PRODUCTS ||--o{ RETAILER_STOCK : "está em"
    RETAILERS ||--o{ RETAILER_SALES : registra
    PRODUCTS ||--o{ RETAILER_SALES : "é vendido em"
    WHOLESALERS ||--o{ INSIGHTS : recebe
    PRODUCTS ||--o{ INSIGHTS : "gera"

    USERS {
        number user_id PK
        varchar name
        varchar email UK
        varchar phone
        varchar password_hash
        varchar user_type
        timestamp created_at
    }
    WHOLESALERS {
        number wholesaler_id PK
        number user_id FK
    }
    RETAILERS {
        number retailer_id PK
        number user_id FK
    }
    PRODUCTS {
        number product_id PK
        varchar name
        varchar sku UK
        varchar category
        number unit_price
        timestamp created_at
    }
    WHOLESALER_PRODUCTS {
        number id PK
        number wholesaler_id FK
        number product_id FK
        timestamp created_at
    }
    RETAILER_STOCK {
        number stock_id PK
        number retailer_id FK
        number product_id FK
        number quantity
        timestamp updated_at
    }
    RETAILER_SALES {
        number sale_id PK
        number retailer_id FK
        number product_id FK
        number quantity
        date sale_date
        timestamp created_at
    }
    INSIGHTS {
        number insight_id PK
        number wholesaler_id FK
        number product_id FK
        varchar region
        varchar insight_type
        varchar message
        number recommended_quantity
        timestamp generated_at
        char is_actioned
    }
    WHOLESALER_RETAILERS {
        number id PK
        number wholesaler_id FK
        number retailer_id FK
    }
```

---

## 📁 Estrutura da entrega

```text
Entrega/
├── Java/
│   ├── Entidade Relacional + DDL/
│   │   ├── Safeguard DDL.sql              # tabelas, sequences e triggers (Oracle)
│   │   └── Safeguard ER.png               # diagrama entidade-relacionamento
│   ├── Java/                              # API REST (Maven)
│   │   ├── pom.xml
│   │   └── src/main/
│   │       ├── java/br/com/fiap/
│   │       │   ├── config/                # ApplicationConfig (/api)
│   │       │   ├── dao/                   # DAOs com JDBC
│   │       │   ├── factory/               # ConnectionFactory
│   │       │   ├── model/                 # classes de domínio
│   │       │   └── resource/              # endpoints REST
│   │       └── webapp/WEB-INF/web.xml
│   └── Instruções.txt
├── Site/
│   ├── site/                              # React + Vite
│   │   └── src/
│   │       ├── components/Sidebar/
│   │       ├── data/MockData.js           # dados de exemplo
│   │       ├── hooks/useVendas.js
│   │       └── pages/                     # Home, Login e Varejista/*
│   └── instruções.txt
└── link pitch.pdf
```

---

## 🛠️ Tecnologias

| Área | Tecnologias |
|---|---|
| Site | React 19, Vite 7, React Router DOM 7, Chart.js 4, Recharts 3, SheetJS (`xlsx`), ESLint 9 |
| API | Java 15, Jersey 3.1 (JAX-RS/Jakarta), Jackson (JSON), JDBC (`ojdbc8`), Maven, Jetty 11 |
| Banco de dados | Oracle Database (sequences, triggers, constraints) |

---

## 🔮 Próximos passos

- Conectar o site à API, substituindo os dados de exemplo e o `localStorage`.
- Implementar o bot de WhatsApp para registrar vendas por chat e por leitura de QR Code/EAN.
- Gerar *insights* e alertas de reposição automaticamente a partir das vendas e do estoque.
- Adicionar autenticação (por exemplo, JWT) à API e armazenar senhas com hash.
- Alimentar o dashboard com dados reais por região.

