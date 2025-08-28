# Casos de Teste – API todo-list-nodejs

## Instruções iniciais
- Certifique-se que o servidor está rodando: **[Terminal VS Code]** -> `node app.js`.
- Use Postman para executar as requisições.
- Salve prints em `/evidencias/` com o nome indicado.

---

## CT-001 – Criar Tarefa (positivo)
- **ID:** CT-001
- **Objetivo:** Validar criação de tarefa com título válido.
- **Pré-condição:** Servidor ativo.
- **Passos:**
  1. [Postman] Método: **POST**
  2. URL: `http://localhost:3000/tarefas`
  3. Body -> raw -> JSON:
     ```json
     { "titulo": "Estudar QA" }
     ```
  4. Click **Send**
- **Resultado Esperado:**
  - Status `201`
  - JSON retornado com `{ id, titulo, concluida:false }`
- **Evidência:** `/evidencias/CT-001_criar_tarefa.png`

---

## CT-003 – Listar Tarefas (positivo)
- **ID:** CT-003
- **Objetivo:** Validar que `GET /tarefas` lista tarefas existentes.
- **Pré-condição:** CT-001 executado e retornou tarefa.
- **Passos:**
  1. [Postman] Método: **GET**
  2. URL: `http://localhost:3000/tarefas`
  3. Click **Send**
- **Resultado Esperado:**
  - Status `200`
  - Array contendo objeto da tarefa criada
- **Evidência:** `/evidencias/CT-003_listar_tarefas.png`

---

## CT-002 – Deletar Tarefa Existente (positivo)
- **ID:** CT-002
- **Objetivo:** Validar exclusão de tarefa por ID.
- **Pré-condição:** Existe tarefa com `id=1`.
- **Passos:**
  1. [Postman] Método: **DELETE**
  2. URL: `http://localhost:3000/tarefas/1`
  3. Click **Send**
- **Resultado Esperado:**
  - Status `200`
  - JSON `{ "mensagem": "Tarefa removida com sucesso!" }`
- **Evidência:** `/evidencias/CT-002_deletar_tarefa.png`

---

## CT-004 – Listar Após Deletar (positivo)
- **ID:** CT-004
- **Objetivo:** Confirmar que a lista está vazia após exclusão.
- **Pré-condição:** CT-002 executado.
- **Passos:**
  1. [Postman] GET `http://localhost:3000/tarefas`
- **Resultado Esperado:** `[]`
- **Evidência:** `/evidencias/CT-004_listar_apos_delete.png`

---

## CT-005 – Deletar ID Inexistente (negativo)
- **ID:** CT-005
- **Objetivo:** Validar retorno de erro ao tentar excluir ID que não existe.
- **Pré-condição:** Nenhuma tarefa com id 999.
- **Passos:**
  1. [Postman] DELETE `http://localhost:3000/tarefas/999`
- **Resultado Esperado:**
  - Status `404`
  - JSON `{ "erro": "Tarefa não encontrada!" }`
- **Evidência:** `/evidencias/CT-005_delete_inexistente.png`

---

## Observações
- Execute sempre CT-001 antes dos testes que dependem de uma tarefa existente.
- Use o Runner do Postman para rodar a coleção sequencialmente (opcional).
