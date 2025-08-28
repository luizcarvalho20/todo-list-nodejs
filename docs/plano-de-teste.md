# Plano de Teste – API todo-list-nodejs

## 1. Objetivo
Validar as operações básicas da API de Lista de Tarefas (endpoints principais) construída com Node.js e Express, garantindo comportamento esperado para operações de criação, listagem e exclusão.

## 2. Escopo
- Endpoints testados:
  - `POST /tarefas`
  - `GET /tarefas`
  - `DELETE /tarefas/:id`
- Não coberto: persistência em banco de dados (dados em memória), performance, segurança.

## 3. Ambiente de Teste
- SO: Windows 10/11
- Ferramenta: Postman (versão estável)
- Projeto rodando local: executar em [Terminal VS Code] `node app.js`
- URL base: `http://localhost:3000`

## 4. Equipe / Responsáveis
- Testador: Luiz
- Desenvolvedor: (seu nome)

## 5. Critérios de Entrada
- Código do projeto presente na pasta `todo-list-nodejs`.
- Dependências instaladas (`npm install`).
- Servidor em execução (`node app.js`).

## 6. Critérios de Saída / Aceitação
- Todos os casos de teste críticos (CT-001 a CT-005) com resultado esperado PASS.
- Evidências salvas em `/evidencias/` com nomenclatura padronizada.

## 7. Riscos
- Dados em memória zeram ao reiniciar o servidor.
- Porta 3000 em uso por outro app.

## 8. Entregáveis
- Arquivos em `docs/` (plano + casos de teste).
- Prints salvos em `evidencias/`.
- Coleção Postman exportada em `postman/todo-list-nodejs.postman_collection.json`.

## 9. Convenção de evidências
- Nome de arquivo: `CT-<NNN>_<acao>_<dataOpcional>.png`
  - Ex.: `CT-001_criar_tarefa.png`
