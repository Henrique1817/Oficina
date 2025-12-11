INSERT INTO managers (email, password_hash, name, active)
VALUES
	('aninha@manager.com', '$2b$10$E7cuPLg8Gu5tmrRuGW8opueIIpHhA.oDsc/QczWlx4HNecSHar48O', 'Ana Manager', TRUE)
ON CONFLICT (email) DO NOTHING;

INSERT INTO mechanics (email, password_hash, name, active)
VALUES
	('joao@mechanic.com', '$2b$10$E7cuPLg8Gu5tmrRuGW8opueIIpHhA.oDsc/QczWlx4HNecSHar48O', 'Joao Mechanic', TRUE)
ON CONFLICT (email) DO NOTHING;