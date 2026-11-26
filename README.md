# 💡 LED Outdoor Feedback

## 📌 Sobre o projeto

O LED Outdoor Feedback é um sistema web de avaliação de atendimento desenvolvido para a LED OUTDOOR, empresa especializada em painéis de LED.

O projeto surgiu da necessidade de coletar feedbacks dos clientes após os atendimentos comerciais, permitindo acompanhar a satisfação dos consumidores e contribuir para a melhoria contínua dos serviços prestados.

O sistema possui uma interface moderna, responsiva e inspirada na tecnologia dos painéis de LED.

## 🚀 Funcionalidades

- Avaliação individual dos vendedores.
- Avaliação da empresa como um todo.
- Sistema interativo de avaliação de 0 a 5 estrelas.
- Registro de elogios, comentários, sugestões e críticas.
- Avaliações anônimas.
- Carregamento dinâmico dos vendedores.
- Armazenamento das avaliações no banco de dados.
- Validação de dados no front-end e back-end.
- Animações interativas de estrelas e confirmação de envio.
- Interface responsiva para computadores e dispositivos móveis.

## 🛠️ Tecnologias utilizadas

### Back-end

- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- Jakarta Validation
- API REST
- Maven

### Front-end

- HTML5
- CSS3
- JavaScript
- Fetch API

### Banco de dados

- Microsoft SQL Server
- SQL Server Management Studio (SSMS)

### Ferramentas

- IntelliJ IDEA
- Postman
- Git
- GitHub

## 🏗️ Arquitetura do projeto

O sistema utiliza uma arquitetura em camadas, separando as responsabilidades da aplicação para facilitar sua organização, manutenção e escalabilidade.

```text
src/
└── main/
    ├── java/com/ledoutdoor/feedback/
    │   ├── controller/
    │   ├── dto/
    │   ├── model/
    │   ├── repository/
    │   ├── service/
    │   └── FeedbackLedOutdoorApplication.java
    │
    └── resources/
        ├── static/
        │   ├── css/
        │   │   └── style.css
        │   ├── js/
        │   │   └── script.js
        │   ├── img/
        │   │   └── logo.png
        │   └── index.html
        └── application.properties
```

## 🔗 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/vendedores` | Listar vendedores ativos |
| POST | `/api/avaliacoes` | Registrar uma nova avaliação |

### Exemplo de requisição POST

```json
{
    "vendedorId": 1,
    "nota": 5,
    "comentario": "Excelente atendimento!"
}
```

### Exemplo de resposta

HTTP 201 - Created

```json
{
    "mensagem": "Avaliação enviada com sucesso!"
}
```

## 🗄️ Banco de dados

O banco de dados possui duas tabelas principais:

### Vendedor

- id
- nome
- ativo

### Avaliacao

- id
- fk_vendedor
- nota
- comentario
- data_avaliacao

As avaliações possuem uma relação Many-to-One com os vendedores.

Quando uma avaliação é direcionada à empresa como um todo, a chave estrangeira do vendedor recebe o valor NULL.

## 🎨 Interface

A identidade visual do sistema foi desenvolvida com base na marca da LED OUTDOOR, utilizando:

- Tema escuro.
- Iluminação em azul neon.
- Efeitos visuais inspirados em pixels de LED.
- Animações suaves.
- Estrelas interativas.
- Tela de confirmação personalizada.
- Design responsivo.

## ⚙️ Como executar o projeto

### Pré-requisitos

- Java 21
- Maven
- SQL Server
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/wilsondebus/FeedbackLedOutdoor.git
```

### 2. Acessar o diretório

```bash
cd FeedbackLedOutdoor
```

### 3. Configurar o banco de dados

Crie o banco FeedbackLedOutdoor no SQL Server e execute
o script de criação das tabelas.

Configure as credenciais de conexão no arquivo
application.properties, utilizando variáveis de ambiente
para proteger informações sensíveis.

### 4. Executar a aplicação

No Windows:

```bash
mvnw.cmd spring-boot:run
```

No Linux ou macOS:

```bash
./mvnw spring-boot:run
```

### 5. Acessar o sistema

```text
http://localhost:8080
```

## 📚 Conhecimentos aplicados

Durante o desenvolvimento deste projeto, foram aplicados
conhecimentos relacionados a:

- Programação orientada a objetos.
- Desenvolvimento Full Stack.
- Arquitetura de software em camadas.
- Desenvolvimento de APIs REST.
- Modelagem de bancos de dados relacionais.
- Persistência de dados com JPA e Hibernate.
- Integração entre front-end e back-end.
- Validação e tratamento de dados.
- Design responsivo.
- Versionamento de código.

## 🔮 Melhorias futuras

- [ ] Painel administrativo.
- [ ] Autenticação de administradores.
- [ ] Dashboard com indicadores de satisfação.
- [ ] Média de avaliações por vendedor.
- [ ] Filtros por período e classificação.
- [ ] Exportação de relatórios.
- [ ] Links personalizados para cada vendedor.
- [ ] Proteção contra spam.
- [ ] Hospedagem em nuvem.

## 📊 Status do projeto

🟢 MVP funcional em ambiente local.

🟡 Preparação para publicação em produção.

## 👨‍💻 Desenvolvedor

**Wilson Dias Debus**

Estudante de Ciência da Computação — Universidade Franciscana (UFN).

[GitHub](https://github.com/wilsondebus)

---

Desenvolvido para a LED OUTDOOR, aplicando conhecimentos
acadêmicos na solução de uma necessidade empresarial real.
