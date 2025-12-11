import express from 'express'; // Express framework for building web applications
import cors from 'cors'; // Cors é um middleware para habilitar CORS, permitindo que recursos restritos em uma página da web sejam solicitados a partir de outro domínio fora do domínio ao qual o recurso pertence.
import dotenv from 'dotenv'; // Dotenv é uma biblioteca que carrega variáveis de ambiente de um arquivo .env para process.env
import { Pool } from 'pg'; // pg é um cliente PostgreSQL para Node.js, e Pool é usado para gerenciar múltiplas conexões ao banco de dados
import bcrypt from 'bcryptjs'; // Bcrypt é uma biblioteca para hashing de senhas, ajudando a proteger senhas armazenadas no banco de dados
import jwt from 'jsonwebtoken'; // Jsonwebtoken é uma biblioteca para criar e verificar tokens JWT, usados para autenticação segura em aplicações web

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// String de conexão com o banco de dados PostgreSQL ( Docker )
const pool = new Pool({
  connectionString: process.env.DATABASE_URL ?? 'postgres://oficina:oficina123@localhost:5432/oficina',
});
const JWT_SECRET = process.env.JWT_SECRET ?? 'dev_secret';

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    if (!email || !password) {
      return res.status(400).json({ message: 'Email e senha são obrigatórios' });
    }

    const lower = email.toLowerCase();
    let user: any = null; // Usuário encontrado no banco de dados
    let role: 'manager' | 'mechanic' | null = null;

    // Tenta managers
    {
      const { rows } = await pool.query(
        'SELECT id, email, password_hash, active, name FROM managers WHERE LOWER(email) = $1',
        [lower]
      );
      if (rows[0]) { // Se encontrou um manager com o email fornecido
        user = rows[0];
        role = 'manager';
      }
    }

    // Se não achou, tenta mechanics
    if (!user) {
      const { rows } = await pool.query(
        'SELECT id, email, password_hash, active, name FROM mechanics WHERE LOWER(email) = $1',
        [lower]
      );
      if (rows[0]) {
        user = rows[0];
        role = 'mechanic';
      }
    }

    if (!user || !role) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }
    if (!user.active) {
      return res.status(401).json({ message: 'Usuário inativo' });
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    const token = jwt.sign({ sub: user.id, role }, JWT_SECRET, { expiresIn: '7d' });
    return res.json({ email: user.email, role, token, name: user.name });
  } catch (err) {
    console.error('Erro no /auth/login:', err);
    return res.status(500).json({ message: 'Erro interno' });
  }
});

app.post('/api/auth/resgiter', async (req, res) => {
  // Rota para registro de novos clientes
  
});

// Start HTTP server
const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});





