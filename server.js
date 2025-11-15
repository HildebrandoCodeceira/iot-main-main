import express from 'express';
import cors from 'cors';
import usersRouter from './routes/users.js';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/assets', express.static(path.join(process.cwd(), 'frontend', 'assets')));

// Routes
app.use('/users', usersRouter);

// Simple root message
app.get('/', (req, res) => {
  res.send({ message: 'Gerenciamento de Usuários API' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
