from tenacity import retry, stop_after_attempt, wait_exponential, retry_if_exception_type
import time


class TransientError(Exception):
    pass

@retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, max=10), retry=retry_if_exception_type(TransientError))
def run_etl_job(cfg, logger):
    logger.info("Iniciando ETL: extrair")
    # Exemplo de extração
    data = [{"id": 1, "valor": 10}, {"id": 2, "valor": 20}]
    if not data:
        raise ValueError("Sem dados para processar")

    logger.info("Transformar dados")
    transformed = [{"id": d["id"], "valor_normalizado": d["valor"] / 10} for d in data]

    # Simular erro transitório na primeira vez
    if time.time() % 2 < 1:
        raise TransientError("Falha transitória simulada")

    logger.info("Carregar dados")
    # Aqui você escreveria no DB/arquivo/serviço de destino
    # Exemplo: apenas loga quantidade
    logger.info(f"Registros carregados: {len(transformed)}")








