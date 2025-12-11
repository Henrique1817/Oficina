DROP TABLE IF EXISTS gerente CASCADE;
DROP TABLE IF EXISTS mecanicos CASCADE;

CREATE TABLE IF NOT EXISTS managers (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE UNIQUE INDEX IF NOT EXISTS managers_email_lower_idx
  ON managers (LOWER(email));

CREATE TABLE IF NOT EXISTS mechanics (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE UNIQUE INDEX IF NOT EXISTS mechanics_email_lower_idx
  ON mechanics (LOWER(email));

CREATE TABLE clientes (
  id SERIAL PRIMARY KEY,
  nome TEXT NOT NULL,
  telefone TEXT,
  cpf TEXT UNIQUE,
  cnpj TEXT UNIQUE,
  cidade TEXT,
  estado TEXT
)

CREATE TABLE veiculos (
  id SERIAL PRIMARY KEY,
  cliente_id INTEGER REFERENCES clientes(id) ON DELETE SET NULL,
  placa TEXT UNIQUE NOT NULL,
  marca TEXT NOT NULL,
  modelo TEXT NOT NULL,
  ano INTEGER
);

CREATE TABLE servicos (
  id SERIAL PRIMARY KEY,
  tipo_servico TEXT NOT NULL
)

CREATE TABLE FT_NOTAS (
  id_ft SERIAL PRIMARY KEY,
  id_cliente INTEGER REFERENCES clientes(id) ON DELETE SET NULL,
  id_veiculo INTEGER REFERENCES veiculos(id) ON DELETE SET NULL,
  id_servico INTEGER REFERENCES servicos(id) ON DELETE SET NULL,
  valor_bruto NUMERIC(10,2) NOT NULL,
  valor_liquido NUMERIC(10,2) NOT NULL,
  valor_desconto NUMERIC(10,2) NOT NULL,
  data_emissao DATE NOT NULL,
  status TEXT NOT NULL
)




