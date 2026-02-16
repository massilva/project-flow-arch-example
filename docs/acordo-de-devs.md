# Acordo de Desenvolvimento (Dev Agreement)

Este documento descreve os padrões e boas práticas adotados no módulo `project-flow-backend`, servindo como guia para novos desenvolvedores e referência para discussões técnicas.

## Arquitetura e Organização

O projeto adota padrões de arquitetura para separar responsabilidades. Atualmente, coexistem dois modelos (evolução histórica):

1.  **Arquitetura em Camadas (Ex: Módulo Role)**: Separação simples em Controller, Service e Repository.
2.  **Arquitetura Hexagonal (Ex: Módulo Project)**: Separação estrita em camadas de Domínio, Aplicação, Infraestrutura e Apresentação, focado em UseCases.

### Módulo Role (Camadas Simplificado)
*   **Ideal para**: CRUDs simples, tabelas auxiliares.
*   **Estrutura**:Controller -> Service -> Repository. O Service contém a lógica de negócio.

### Módulo Project (Arquitetura Hexagonal)
*   **Ideal para**: Core business, regras de negócio complexas, fluxos críticos.
*   **Estrutura**:
    *   **Domain**: Entidades puras e Interfaces de Repositório. Nada de frameworks.
    *   **Application**: Contém os **UseCases** (Casos de Uso). Cada ação do sistema é um UseCase que implementa a interface `UseCase<Input, Output>`.
        *   Ex: `CreateProjectUseCase`, `ListProjectsUseCase`.
        *   **Importante**: Use Tokens de Injeção para registrar e injetar UseCases (ex: `CREATE_PROJECT_USE_CASE`), desacoplando a implementação da interface.
    *   **Infrastructure**: Implementações concretas (PrismaRepository, Mappers). Converte objetos do banco para Domínio.
    *   **Presentation**: Controllers e DTOs de entrada da API. Invoca os UseCases injetados via Token.

### Guia de Implementação (Hexagonal)

1.  **Comece pelo Domínio**: Defina a Entidade e a Interface do Repositório.
2.  **Crie o UseCase**: Implemente a lógica de negócio na camada `application`.
    *   Ele deve depender apenas da interface do repositório (Inversão de Dependência).
    *   Exporte uma `const TOKEN = 'TOKEN_NAME'` para injeção de dependência.
3.  **Implemente a Infraestrutura**: Crie o Repositório do Prisma e os Mappers.
4.  **Conecte na Apresentação**: Crie o Controller que recebe o DTO, chama o UseCase (injetado via Token com a interface `UseCase`) e retorna a resposta.

### Comparativo: Role vs Project

| Característica | Módulo Role (Camadas) | Módulo Project (Hexagonal) |
| :--- | :--- | :--- |
| **Complexidade** | Baixa | Média/Alta |
| **Lógica** | No Service (métodos agrupados) | Nos UseCases (classes isoladas) |
| **Dependências** | Service acoplado a Frameworks (opcional) | UseCase puro (sem NestJS/Prisma) |
| **Testabilidade** | Testar Service (mock Repo) | Testar UseCase unitariamente |
| **Manutenibilidade** | Fácil para código pequeno | Melhora com o crescimento do app |

## Fluxo de Dados

1.  **Controller**: Recebe a requisição HTTP e um DTO.
    *   *Responsabilidade*: Validação inicial (via Pipes/DTO), conversão de parâmetros e chamada do Service/UseCase.
    *   *Não deve*: Conter regras de negócio complexas ou acessar o banco diretamente.
    *   *Uso de DTOs*: Use validações (`class-validator`) e mensagens de erro em PT-BR.
2.  **Service / UseCase**: Recebe DTOs ou dados primitivos.
    *   *Responsabilidade*: Executar as regras de negócio.
    *   *Abstração*: Não gera IDs ou timestamps manualmente se o banco puder fazer isso.
    *   *Dependência*: Depende da interface (`Repository`), não da implementação concreta.
3.  **Repository Interface**: Contrato que define como os dados são persistidos/recuperados.
    *   *Responsabilidade*: Desacoplar o domínio da tecnologia de banco de dados.
4.  **Repository Implementation (Prisma)**: Implementa o contrato usando Prisma ORM.
    *   *Responsabilidade*: Conversão entre Entidade de Domínio e Modelo do Banco (Prisma Client).
    *   *Atenção*: Evite retornar tipos do Prisma diretamente; mapeie sempre para a Entidade de Domínio. Evite tipos `any`.

## Boas Práticas Adotadas

### 1. DTOs e Validação
*   Use `class-validator` para todas as entradas.
*   Defina limites claros (`@MaxLength`).
*   **Mensagens claras em PT-BR**: Configure a propriedade `message` nos decorators.

### 2. Tratamento de IDs e Datas
*   Deixe o banco de dados (ou a camada de persistência) gerenciar a criação de UUIDs e Timestamps.

### 3. Testes
Os testes são cidadãos de primeira classe neste projeto.

#### Unitários (`.spec.ts`)
*   **UseCases**: Teste a regra de negócio isolada. Mocke o repositório.
*   **Cobertura**: Teste caminho feliz e exceções.

#### End-to-End (`.e2e-spec.ts`)
*   **Controller**: Teste a integração da rota, validação de entrada (HTTP 400) e persistência no banco de teste.

### 4. Código Limpo
*   Commits semânticos em Inglês (`feat:`, `fix:`, `chore:`, `refactor:`).

## Padronização de CRUD (Herança de Controller)

Para reduzir boilerplate e garantir consistência na paginação e ordenação, adotamos o padrão de herança para operações de CRUD.

### Estrutura Base
- **BaseCrudController**: Localizado em `src/shared/presentation/controllers/`, provê os endpoints padrão (`GET`, `POST`, `GET :id`, `PATCH :id`, `DELETE :id`).
- **PaginationQueryDto**: DTO padrão para listagem com os seguintes valores default:
  - `page`: 1
  - `limit`: 20
  - `sortBy`: 'createdAt'
  - `orderBy`: 'desc'
- **CrudService**: Interface que deve ser implementada pelo Service para ser compatível com o controller base.

### Como usar

1.  **Implemente a Interface no Service**:
    ```typescript
    export class MyService implements CrudService<Entity, CreateDto, UpdateDto> { ... }
    ```
2.  **Estenda o Controller Base**:
    ```typescript
    @ApiTags('items')
    @Controller('items')
    export class MyController extends BaseCrudController<Entity, CreateDto, UpdateDto> {
      constructor(private readonly myService: MyService) {
        super(myService);
      }
    }
    ```

### Casos Especiais (Arquitetura Hexagonal)
Para módulos que utilizam UseCases (como o módulo `Project`), deve-se criar um **CRUD Service Wrapper** que encapsula a chamada dos UseCases individuais, permitindo assim o uso da herança no Controller sem quebrar o isolamento dos UseCases. Veja o `ProjectCrudService` como exemplo.

---
Este acordo é um documento vivo. Sugestões de melhoria devem ser discutidas com a equipe e consolidadas através de Pull Requests.
