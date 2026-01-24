# Acordo de Desenvolvimento (Dev Agreement)

Este documento descreve os padrões e boas práticas adotados no módulo `project-flow-backend`, servindo como guia para novos desenvolvedores e referência para discussões técnicas.

## Arquitetura e Organização

O projeto segue uma estrutura baseada em módulos do NestJS, inspirada em arquitetura limpa/hexagonal, onde cada "feature" possui seu próprio diretório.

### Estrutura de Diretórios (Exemplo: Role)

```
src/role/
├── dto/                    # Data Transfer Objects (Entrada/Saída de API)
├── infrastructure/         # Implementações concretas (Ex: Prisma Repository)
├── role.controller.ts      # Camada de Apresentação (HTTP)
├── role.service.ts         # Camada de Aplicação/Domínio (Regras de Negócio)
├── role.entity.ts          # Entidade de Domínio
├── role.repository.ts      # Interface do Repositório (Porta de Saída)
└── role.module.ts          # Definição do Módulo NestJS
```

### Fluxo de Dados

1.  **Controller**: Recebe a requisição HTTP e um DTO.
    *   *Responsabilidade*: Validação inicial (via Pipes/DTO), conversão de parâmetros e chamada do Service.
    *   *Não deve*: Conter regras de negócio complexas ou acessar o banco diretamente.
    *   *Uso de DTOs*: Use validações (`class-validator`) e mensagens de erro em PT-BR.
2.  **Service**: Recebe DTOs ou dados primitivos do Controller.
    *   *Responsabilidade*: Executar as regras de negócio.
    *   *Abstração*: Não gera IDs ou timestamps manualmente se o banco puder fazer isso.
    *   *Dependência*: Depende da interface (`RoleRepository`), não da implementação concreta.
3.  **Repository Interface**: Contrato que define como os dados são persistidos/recuperados.
    *   *Responsabilidade*: Desacoplar o domínio da tecnologia de banco de dados.
4.  **Repository Implementation (Prisma)**: Implementa o contrato usando Prisma ORM.
    *   *Responsabilidade*: Conversão entre Entidade de Domínio e Modelo do Banco (Prisma Client).
    *   *Atenção*: Evite retornar tipos do Prisma diretamente para o Service; mapeie sempre para a Entidade de Domínio. Evite tipos `any`.

## Boas Práticas Adotadas

### 1. DTOs e Validação
*   Use `class-validator` para todas as entradas.
*   Defina limites claros (`@MaxLength`).
*   **Mensagens claras em PT-BR**: Configure a propriedade `message` nos decorators.
    ```typescript
    @IsNotEmpty({ message: 'O nome não pode ser vazio' })
    ```

### 2. Tratamento de IDs e Datas
*   Deixe o banco de dados (ou a camada de persistência) gerenciar a criação de UUIDs e Timestamps (`createdAt`, `updatedAt`).
*   O Service não deve instanciar valores que são responsabilidade da infraestrutura, a menos que seja uma regra de negócio explícita.

### 3. Testes
Os testes são cidadãos de primeira classe neste projeto.

#### Unitários (`.spec.ts`)
*   Focam no **Service**.
*   **Mocks**: O Repositório deve ser sempre mockado.
*   **Cobertura**: Teste o caminho feliz (`success`) e os caminhos de erro/exceção (`NotFound`, `Validation`).
*   Evite `any` nos mocks; defina o comportamento esperado explicitamente.

#### End-to-End (`.e2e-spec.ts`)
*   Focam no **Controller** e na integração com o banco (via Docker/Container de teste).
*   Verificam se a API responde conforme contrato (status code, corpo da resposta).
*   Testam validações de entrada (ex: enviar campo vazio e esperar erro 400 com mensagem correta).

### 4. Código Limpo
*   Variáveis e métodos em inglês (padrão de código).
*   Comentários apenas se o "porquê" não for óbvio pelo código. Evite comentários redundantes ("cria um usuário").
*   Commits semânticos em Inglês (`feat:`, `fix:`, `chore:`, `refactor:`).

---
Este acordo é um documento vivo. Sugestões de melhoria devem ser discutidas com a equipe e consolidadas através de Pull Requests.
