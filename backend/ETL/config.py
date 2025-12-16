import os
from dotenv import load_dotenv

REQUIRED = ["ENV", "API_URL", "SMTP_HOST", "SMTP_USER", "SMTP_PASS"]

def load_config():
    env = os.getenv("ENV", "DEV")
    env_file = os.path.join(os.path.dirname(__file__), f".env.{env}")
    load_dotenv(env_file)

    cfg = {k: os.getenv(k) for k in REQUIRED}
    cfg["WHATSAPP_API_URL"] = os.getenv("WHATSAPP_API_URL", "")
    cfg["WHATSAPP_TOKEN"] = os.getenv("WHATSAPP_TOKEN", "")
    cfg["DB_URI"] = os.getenv("DB_URI", "")
    cfg["LOG_DIR"] = os.getenv("LOG_DIR", os.path.join(os.path.dirname(__file__), "logs"))
    cfg["LOG_LEVEL"] = os.getenv("LOG_LEVEL", "INFO")

    missing = [k for k in REQUIRED if not cfg.get(k)]
    if missing:
        raise ValueError(f"Variáveis obrigatórias ausentes: {missing}")
    return cfg



