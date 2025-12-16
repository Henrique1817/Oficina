import os
import logging # me permite configurar o sistema de logging
from logging.handlers import RotatingFileHandler

def setup_logging(config):
    """
    Docstring for setup_logging.
    :param config: Description
    :return: Description
    Esta função configura o sistema de logging para a aplicação ETL. Ela cria um diretório de logs se ele não existir,
    define o nível de logging com base na configuração fornecida, e adiciona handlers para escrever logs em um arquivo rotativo
    e para exibir logs no console.
    """
    
    os.makedirs(config["LOG_DIR"], exist_ok=True) # Cria o diretório de logs se não existir
    logger = logging.getLogger("ETL") # Obtém o logger raiz
    logger.setLevel(config["LOG_LEVEL"]) # Define o nível de logging com base na configuração

    fmt = logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s')

    fh = RotatingFileHandler(os.path.join(config["LOG_DIR"], "etl.log"), maxBytes=2_000_000, backupCount=5, encoding="utf-8")
    fh.setFormatter(fmt)
    ch = logging.StreamHandler() # Adiciona o handler de arquivo ao logger
    ch.setFormatter(fmt)

    if not logger.hasHandlers():
        logger.addHandler(fh)
        logger.addHandler(ch)
    
    return logger


