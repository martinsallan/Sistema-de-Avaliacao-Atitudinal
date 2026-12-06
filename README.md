# Sistema de Avaliação Atitudinal

Aplicação web voltada à avaliação formativa no Ensino Básico. O modelo organiza o acompanhamento de cada estudante por turma e reúne observações sobre atitudes, autoavaliações, devolutivas e intervenções pedagógicas.

A página `/lab/students` exibe 15 estudantes fictícios em cartões com nome, matrícula e situação. A listagem usa dados locais e pode ser executada sem configurar um banco de dados ou uma conta.

## Integrantes

- Allan Pinto Martins
- Felipe Pereira Madureira
- Gabriel Lima Castro Forte
- Samuel de Paula Paranhos

## Como executar

O ambiente de referência usa **Node.js 24.19.0** e **npm 11.17.0**. Na raiz do repositório, instale as dependências e inicie o servidor de desenvolvimento.

```sh
npm install
npm run dev
```

Abra [a listagem de estudantes](http://localhost:3000/lab/students). A página inicial também direciona para essa rota. Em uma cópia limpa do repositório, `npm ci` instala as versões registradas no arquivo de lock.

### Verificações locais

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
```

O comando `npm run typecheck` gera os tipos de rota do Next.js e verifica o projeto com TypeScript 7. O build executa essa verificação antes de compilar. Depois do build, use `npm start` para executar a versão de produção.

## Modelo do domínio

### Diagrama de classes

O estudante ocupa o centro do modelo porque o acompanhamento reúne registros individuais ao longo do tempo. Cada observação atitudinal associa o estudante a um professor e a uma dimensão avaliada. O modelo também vincula devolutivas e intervenções ao estudante e registra suas autoavaliações.

![Diagrama de classes do Sistema de Avaliação Atitudinal](public/uml.png)

### Diagrama entidade-relacionamento

O modelo relacional foi desenhado para PostgreSQL e usa UUIDs como chaves primárias. As tabelas de associação permitem que um professor acompanhe várias turmas e que um estudante tenha mais de um responsável, inclusive quando um mesmo responsável acompanha vários estudantes.

![Diagrama entidade-relacionamento do Sistema de Avaliação Atitudinal](public/der.png)

### Tipos TypeScript

`Estudante` reúne os dados de usuário e de matrícula e usa `turmaId` para representar o vínculo com a turma. Os tipos restringem as situações possíveis do estudante e permitem que o contexto de uma observação seja registrado quando houver informação adicional.

O domínio também exporta `Student` como alias de `Estudante` e define `ActionResult<T>` para representar sucesso com dados ou falha com código, mensagem e mensagens opcionais por campo.

## Dados e interface

### Dados fictícios

Os 15 registros simulam três turmas e cobrem as situações `active`, `inactive` e `transferred`, conforme o enunciado e o DER. Na listagem, os rótulos exibidos são Ativo, Inativo e Transferido.

### Consultas simuladas

A listagem devolve uma cópia do array e a busca por ID devolve o estudante correspondente ou `null`. As consultas têm uma latência simulada de 750 ms para que o carregamento possa ser observado na interface.

### Cartão de estudante

O componente `CartaoEstudante` recebe um estudante por props tipadas. Ele concentra a apresentação de nome, matrícula e situação e usa HTML semântico e um rótulo acessível para identificar cada cartão.

### Página de estudantes

A página concentra a consulta e usa o ID do estudante como chave estável na lista. Ela trata carregamento, erro, lista vazia e sucesso, com mensagens de status e alerta para tecnologias assistivas.

## Escopo atual

A interface cobre a consulta de estudantes fictícios. As observações, autoavaliações, devolutivas e intervenções estão representadas no modelo de domínio. O cadastro de registros, a autenticação e a persistência em banco de dados ficam para etapas futuras.

## Estrutura do repositório

```text
.
├── .gitignore                           # Arquivos locais e gerados ignorados pelo Git
├── .prettierignore                      # Arquivos excluídos da formatação
├── .prettierrc                          # Regras de formatação
├── README.md                            # Visão geral e instruções de execução
├── eslint.config.mjs                    # Regras de análise estática
├── next.config.ts                       # Configuração do Next.js
├── package.json                         # Dependências e comandos npm
├── package-lock.json                    # Versões e integridade das dependências
├── postcss.config.mjs                    # Integração do Tailwind CSS
├── tsconfig.json                        # Configuração TypeScript em modo estrito
├── public/
│   ├── uml.png                          # Diagrama de classes
│   └── der.png                          # Diagrama entidade-relacionamento
└── src/
    ├── app/
    │   ├── globals.css                  # Estilos da aplicação
    │   ├── layout.tsx                   # Layout principal
    │   ├── page.tsx                     # Entrada da aplicação
    │   └── lab/students/page.tsx        # Listagem de estudantes
    ├── components/students/
    │   └── student-card.tsx             # Cartão de estudante
    ├── lib/data/
    │   ├── index.ts                     # Consultas simuladas
    │   └── students.ts                  # Dados fictícios tipados
    └── types/
        └── domain.ts                    # Tipos do domínio
```

## Tecnologias

Next.js 16.4.6 com App Router e Turbopack, React 19.3.1, TypeScript 7.0.2, Tailwind CSS 4.3.5, ESLint e Prettier. O pacote de compatibilidade com a API do TypeScript 6 atende a ferramentas como o ESLint.
