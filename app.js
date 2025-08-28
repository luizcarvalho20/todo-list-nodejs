// ============================================
// 📌 Projeto: Lista de Tarefas (To-Do List)
// Linguagem: JavaScript (Node.js + Express)
// Criado por Luiz Carvalho
// ============================================

// Importando o framework Express
const express = require("express");

// Criando uma instância do servidor Express
const app = express();

// Definindo a porta do servidor (pode ser alterada)
const PORT = 3000;

// Configuração para interpretar JSON no corpo das requisições
app.use(express.json());

// Lista de tarefas em memória (não usa banco de dados ainda)
let tarefas = [];

/*
 * ============================================
 * 📍 Rota principal: GET /
 * Retorna uma mensagem de boas-vindas
 * ============================================
 */
app.get("/", (req, res) => {
  res.send("✅ Bem-vindo à sua Lista de Tarefas com Node.js!");
});

/*
 * ============================================
 * 📍 Rota GET /tarefas
 * Retorna todas as tarefas salvas
 * ============================================
 */
app.get("/tarefas", (req, res) => {
  res.json(tarefas);
});

/*
 * ============================================
 * 📍 Rota POST /tarefas
 * Adiciona uma nova tarefa
 * Exemplo de JSON no corpo da requisição:
 * { "titulo": "Estudar Node.js" }
 * ============================================
 */
app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;

  // Validação: precisa ter título
  if (!titulo) {
    return res.status(400).json({ erro: "O campo 'titulo' é obrigatório!" });
  }

  // Cria um objeto tarefa
  const novaTarefa = {
    id: tarefas.length + 1, // ID gerado automaticamente
    titulo,
    concluida: false, // toda tarefa começa não concluída
  };

  // Adiciona na lista de tarefas
  tarefas.push(novaTarefa);

  // Retorna a nova tarefa criada
  res.status(201).json(novaTarefa);
});

/*
 * ============================================
 * 📍 Rota PUT /tarefas/:id
 * Atualiza uma tarefa (por ID)
 * Pode alterar título ou marcar como concluída
 * ============================================
 */
app.put("/tarefas/:id", (req, res) => {
  const { id } = req.params; // pega o ID da URL
  const { titulo, concluida } = req.body; // pega dados do corpo da requisição

  // Procura a tarefa pelo ID
  const tarefa = tarefas.find((t) => t.id === parseInt(id));

  // Se não encontrar, retorna erro
  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada!" });
  }

  // Atualiza apenas os campos enviados
  if (titulo) tarefa.titulo = titulo;
  if (concluida !== undefined) tarefa.concluida = concluida;

  // Retorna a tarefa atualizada
  res.json(tarefa);
});

/*
 * ============================================
 * 📍 Rota DELETE /tarefas/:id
 * Remove uma tarefa pelo ID
 * ============================================
 */
app.delete("/tarefas/:id", (req, res) => {
  const { id } = req.params;

  // Busca a posição da tarefa no array
  const index = tarefas.findIndex((t) => t.id === parseInt(id));

  // Se não encontrar, retorna erro
  if (index === -1) {
    return res.status(404).json({ erro: "Tarefa não encontrada!" });
  }

  // Remove a tarefa da lista
  tarefas.splice(index, 1);

  res.json({ mensagem: "Tarefa removida com sucesso!" });
});

// ============================================
// 🚀 Inicia o servidor
// ============================================
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
