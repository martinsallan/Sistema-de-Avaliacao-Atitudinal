# Sistema de Avaliação Atitudinal

Aplicação web voltada à avaliação formativa no Ensino Básico. O modelo organiza o acompanhamento de cada estudante por turma e reúne observações sobre atitudes, autoavaliações, devolutivas e intervenções pedagógicas.

A página `/students` consulta o Supabase e exibe 15 estudantes fictícios em cartões com nome, matrícula e situação. Cada cartão abre o registro completo do estudante.

[Acessar a aplicação na Vercel](https://avaliacao-atitudinal-tcd.vercel.app)

## Integrantes

- Allan Pinto Martins
- Felipe Pereira Madureira
- Gabriel Lima Castro Forte
- Samuel de Paula Paranhos

## Como executar

O ambiente de referência usa **Node.js 24.19.0** e **npm 11.17.0**. Para executar com o banco local, deixe o Docker em execução. Para usar um banco hospedado, obtenha a URL e a chave publicável do projeto Supabase. A publicação requer acesso à Vercel.

### Banco local

Na raiz do repositório, execute os mesmos comandos em Windows, macOS ou Linux.

```sh
npm ci
npm run setup:local
npm run dev
```


No primeiro uso, o Supabase aplica a migração e carrega `supabase/seed.sql`. O comando cria `.env.local` com a URL e a chave publicável do banco local. Se já houver um `.env.local`, ele é preservado e a aplicação continua usando os valores desse arquivo. A configuração local fica fora do Git e dispensa conta ou chave do Supabase hospedado.

Para recriar o banco local com a migração e os dados fictícios originais, rode o comando abaixo com o Supabase iniciado. Ele apaga as alterações feitas no banco local.

```sh
npm run db:reset
```

No [Supabase Studio](http://localhost:54323), a tabela `public.students` deve conter 15 registros fictícios, sendo 11 ativos, 2 inativos e 2 transferidos.

Após alterar o esquema, rode `npm run types` com o Supabase local em execução para atualizar `src/types/database.types.ts`. O arquivo anterior é preservado se a geração ou a formatação falhar. Use `npx supabase stop` quando terminar de usar o banco local.

### Banco remoto

Depois de `npm ci`, crie `.env.local` a partir de `.env.example` e preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` com os valores do projeto hospedado. Rode `npm run dev` para iniciar o Next.js localmente.

O projeto didático está na organização `Avaliação Atitudinal`, na região de São Paulo. A migração inicial e o seed estão aplicados no projeto de referência `vfdvsegpkhiviikfuzgf`. [Abrir o projeto no painel do Supabase](https://supabase.com/dashboard/project/vfdvsegpkhiviikfuzgf)

Para preparar o projeto didático da equipe, autentique a CLI com `npx supabase login`, vincule o projeto com `npx supabase link --project-ref <referência>` e confira as migrações pendentes com `npx supabase db push --dry-run --remote`. Aplique a migração com `npx supabase db push --remote` e execute o conteúdo de `supabase/seed.sql` no SQL Editor do projeto didático.

### Login com Google

Contas Google institucionais com e-mail verificado `@aluno.ifnmg.edu.br` podem listar, consultar, cadastrar, editar e excluir estudantes. A política do banco também permite acesso às contas cadastradas em `student_operators`.

### Verificações locais

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
```

O comando `npm run typecheck` gera os tipos de rota do Next.js e verifica o projeto com TypeScript 7. O build executa essa verificação antes de compilar. Depois do build, use `npm start` para executar a versão de produção.

### Roteiro de validação

1. Em uma janela anônima, abra a listagem e confira o redirecionamento para o login. Entre com uma conta institucional e verifique o acesso à lista e ao CRUD. Com uma conta de outro domínio que não esteja liberada, confira a mensagem na tela de login.
2. Abra um cartão. Confira a matrícula, a situação, o e-mail, os identificadores e as datas. Use **Voltar para estudantes** para retornar à lista.
3. Abra [um identificador ausente](http://localhost:3000/students/00000000-0000-0000-0000-000000000000). A página personalizada deve exibir **Página não encontrada**.
4. Com o banco local, rode `npx supabase stop` e recarregue a listagem para conferir a mensagem de erro. Rode `npm run setup:local` para reiniciar o banco e use **Tentar novamente**. Para observar o carregamento, abra a lista enquanto a consulta ainda está em andamento.
5. Com `npm run dev:local`, clique em **Cadastrar estudante**, preencha os dados com e-mail e matrícula inéditos e use o ID da turma de um estudante existente. Salve e confira o novo registro na lista e nos detalhes.
6. Nos detalhes, clique em **Editar estudante**, mude o nome ou a situação e salve. Confira a mudança nos detalhes e na lista.
7. Clique em **Excluir estudante**, escolha **Cancelar** e confira se o registro continua acessível. Retorne e confirme a exclusão para verificar a remoção na lista.

### Publicação na Vercel

1. A publicação atual foi feita pelo **Vercel Drop**, com um ZIP dos arquivos versionados do commit `5d4bec3`. O `package.json` fica na raiz do ZIP, e a Vercel detecta o framework Next.js. Para publicar uma nova versão, envie outro ZIP ao projeto existente ou conecte o repositório pelo painel da Vercel.
2. Em **Settings → Environment Variables**, adicione `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` com os valores do Supabase hospedado. Selecione **Production**, **Preview** e **Development**. [Variáveis de ambiente na Vercel](https://vercel.com/docs/environment-variables/managing-environment-variables)
3. Coordene a aplicação da migração de autenticação com a publicação da nova versão, pois a versão anterior fazia consultas anônimas. Abra a URL pública e repita o roteiro com uma conta autorizada. Clique em **Sair** e confirme que a área de estudantes volta a exigir login.

URL pública de produção — [https://avaliacao-atitudinal-tcd.vercel.app](https://avaliacao-atitudinal-tcd.vercel.app).

## Modelo do domínio

### Diagrama de classes

O estudante ocupa o centro do modelo porque o acompanhamento reúne registros individuais ao longo do tempo. Cada observação atitudinal associa o estudante a um professor e a uma dimensão avaliada. O modelo também vincula devolutivas e intervenções ao estudante e registra suas autoavaliações.

![Diagrama de classes do Sistema de Avaliação Atitudinal](public/uml.png)

### Diagrama entidade-relacionamento

O modelo relacional foi desenhado para PostgreSQL e usa UUIDs como chaves primárias. As tabelas de associação permitem que um professor acompanhe várias turmas e que um estudante tenha mais de um responsável, inclusive quando um mesmo responsável acompanha vários estudantes.

![Diagrama entidade-relacionamento do Sistema de Avaliação Atitudinal](public/der.png)

Para este marco, a migração cria `students` com os campos de matrícula e os dados de identificação que o DER atribui a `usuarios`. O campo `classroom_id` mantém o UUID da turma. A chave estrangeira fica para a migração da tabela de turmas. Matrícula e e-mail são únicos. O nome deve ter entre 1 e 150 caracteres após remover os espaços das extremidades. O `CHECK` de status preserva os três valores do domínio.

O banco contém dados fictícios. As políticas de Row Level Security permitem o CRUD para contas institucionais verificadas e para operadores cadastrados.

### Tipos TypeScript

`Estudante` reúne os dados de usuário e de matrícula e usa `turmaId` para representar o vínculo com a turma. Os tipos restringem as situações possíveis do estudante e permitem que o contexto de uma observação seja registrado quando houver informação adicional.

O domínio também exporta `Student` como alias de `Estudante` e define `ActionResult<T>` para representar sucesso com dados ou falha com código, mensagem e mensagens opcionais por campo.

## Dados e interface

### Dados fictícios

Os 15 registros simulam três turmas e cobrem as situações `active`, `inactive` e `transferred`, conforme o enunciado e o DER. Na listagem, os rótulos exibidos são Ativo, Inativo e Transferido.

### Consultas no Supabase

O cliente de servidor lê os cookies da requisição e usa a chave publicável com a sessão autenticada para consultar `public.students`. A listagem ordena os registros pela matrícula. A busca por ID devolve o estudante correspondente ou `null` quando o identificador é inválido ou não existe. As duas consultas convertem os campos do banco para o tipo `Estudante`. O arquivo de dados fictícios documenta a origem do seed.

### Cartão de estudante

O componente `CartaoEstudante` recebe um estudante por props tipadas. Ele concentra a apresentação de nome, matrícula e situação e usa HTML semântico e um rótulo acessível para identificar cada cartão.

### Página de estudantes

A listagem consulta o banco no servidor e usa o ID do estudante como chave estável. O App Router exibe os estados de carregamento e erro. A lista vazia tem uma mensagem própria. O detalhe consulta o estudante pelo ID, exibe os dados em uma lista de descrição e usa a página 404 personalizada quando o registro não existe.

### Design e acessibilidade

A interface usa um tema claro único para manter uma paleta consistente nesta etapa de consulta. O verde destaca a navegação e o estado ativo, o âmbar identifica transferências e os neutros dão suporte ao texto e às superfícies. As situações aparecem com rótulos, além da cor. Links, botões e campos têm um contorno de foco visível para navegação por teclado.

Os tokens de cor, tipografia, espaçamento e raio ficam em `src/app/globals.css`. O utilitário `cn()` combina classes e os componentes `Button` e `TextField` usam variantes tipadas de aparência e tamanho.

Em telas pequenas, a lista e os detalhes usam uma coluna. A partir de `sm` (640 px), o espaçamento e a tipografia ganham mais espaço. Em `md` (768 px), a lista e os detalhes passam a duas colunas. Em `lg` (1024 px), a lista passa a três colunas e as margens laterais aumentam.

## Escopo atual

A interface cobre o CRUD de estudantes e o login com Google via Supabase Auth. As observações, autoavaliações, devolutivas e intervenções estão representadas no modelo de domínio.

## Estrutura do repositório

```text
.
├── .gitignore                           # Arquivos locais e gerados ignorados pelo Git
├── .env.example                         # URL e chave publicável do Supabase
├── .prettierignore                      # Arquivos excluídos da formatação
├── .prettierrc                          # Regras de formatação
├── README.md                            # Visão geral e instruções de execução
├── eslint.config.mjs                    # Regras de análise estática
├── next.config.ts                       # Configuração do Next.js
├── package.json                         # Dependências e comandos npm
├── package-lock.json                    # Versões e integridade das dependências
├── postcss.config.mjs                   # Integração do Tailwind CSS
├── scripts/
│   └── supabase-local.mjs                # Preparação, reset local e geração portátil de tipos
├── tsconfig.json                        # Configuração TypeScript em modo estrito
├── public/
│   ├── uml.png                          # Diagrama de classes
│   └── der.png                          # Diagrama entidade-relacionamento
├── supabase/
│   ├── config.jsonc                     # Configuração local do Supabase
│   ├── migrations/                      # Migração inicial da tabela students
│   └── seed.sql                          # Os mesmos 15 estudantes dos dados fictícios
└── src/
    ├── app/
    │   ├── globals.css                  # Estilos da aplicação
    │   ├── layout.tsx                   # Layout principal
    │   ├── page.tsx                     # Redirecionamento para /students
    │   ├── not-found.tsx                # Página 404 personalizada
    │   ├── lab/students/page.tsx        # Redirecionamento da rota anterior
    │   └── students/
    │       ├── layout.tsx               # Cabeçalho e estrutura compartilhada
    │       ├── page.tsx                 # Listagem de estudantes
    │       ├── actions.ts              # Validação e gravação de estudantes
    │       ├── new/page.tsx             # Cadastro de estudante
    │       ├── loading.tsx              # Estado de carregamento
    │       ├── error.tsx                # Estado de erro e nova tentativa
    │       └── [studentId]/
    │           ├── layout.tsx           # Link de volta para a listagem
    │           ├── page.tsx             # Detalhe do estudante
    │           ├── edit/page.tsx        # Edição de estudante
    │           └── delete/page.tsx      # Confirmação de exclusão
    ├── components/students/
    │   └── student-card.tsx             # Cartão de estudante
    ├── lib/
    │   ├── student-status.ts            # Rótulos exibidos para cada situação
    │   ├── supabase/
    │   │   ├── client.ts                # Cliente para componentes de navegador
    │   │   ├── config.ts                # Configuração pública compartilhada
    │   │   └── server.ts                # Cliente de servidor com cookies
    │   └── data/
    │       ├── index.ts                 # Consultas de leitura e mapeamento dos estudantes
    │       └── students.ts              # Dados fictícios originais usados no seed
    └── types/
        ├── database.types.ts            # Tipos gerados a partir do esquema Supabase
        └── domain.ts                    # Tipos do domínio
```

## Tecnologias

Next.js 16.4.6 com App Router e Turbopack, React 19.3.1, TypeScript 7.0.2, Tailwind CSS 4.3.5, Supabase CLI 3.6.0, ESLint e Prettier. O pacote de compatibilidade com a API do TypeScript 6 atende a ferramentas como o ESLint.
