import express from 'express';
import fs from 'fs';
import path from 'path';

const router = express.Router();
const dataFile = path.join(process.cwd(), 'backend', 'data', 'users.json');

// Helpers
const readData = () => {
  try {
    const raw = fs.readFileSync(dataFile, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
};

const writeData = (data) => {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), 'utf-8');
};

// GET /users
router.get('/', (req, res) => {
  const users = readData();
  res.json(users);
});

// POST /users
router.post('/', (req, res) => {
  const users = readData();
  const { nome, email, funcao, status } = req.body;
  const id = Date.now();
  const newUser = { id, nome, email, funcao, status };
  users.push(newUser);
  writeData(users);
  res.status(201).json(newUser);
});

// PUT /users/:id
router.put('/:id', (req, res) => {
  const users = readData();
  const id = Number(req.params.id);
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ message: 'Usuário não encontrado' });
  users[index] = { ...users[index], ...req.body };
  writeData(users);
  res.json(users[index]);
});

// DELETE /users/:id
router.delete('/:id', (req, res) => {
  const users = readData();
  const id = Number(req.params.id);
  const filtered = users.filter(u => u.id !== id);
  writeData(filtered);
  res.json({ message: 'Usuário removido com sucesso' });
});

export default router;
