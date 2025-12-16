from config import load_config
from logging_setup import setup_logging
from infra.healthcheck import run_health_cheks
from jobs.etl_job import run_etl_job
from notify.email import send_email
from notify.whatsapp import send_error_whatsapp
import sys
import traceback

def main():
    config = load_config()
    logger = setup_logging(config)

    logger.info("Iniciando verificação de saúde dos serviços...")

    ok, report = run_health_cheks(config)
    
    if not ok:
        logger.error("Falha na verificação de saúde dos serviços:\n%s", report)
        try:
            subject = "Alerta de Saúde do ETL - Falha Detectada"
            body = f"A verificação de saúde dos serviços falhou:\n\n{report}"
            send_email(config, subject, body)
            send_error_whatsapp(config, body)
            sys.exit(1)
        except Exception as e:
            logger.exception("Erro ao enviar notificações de falha: %s", e)
        sys.exit(2)

    try:
        run_etl_job(config, logger)
        logger.info("ETL finalizado com sucesso")
    except Exception:
        tb = traceback.format_exc()
        logger.error(f"ETL falhou: {tb}")
        try:
            send_email(config, subject="ETL - Falha na execução", body=tb)
            send_error_whatsapp(config, message="ETL executou com erro. Veja email/logs.")
        except Exception:
            logger.exception("Falha ao notificar erro de execução")
        sys.exit(1)

if __name__ == "__main__":
    main()

    







