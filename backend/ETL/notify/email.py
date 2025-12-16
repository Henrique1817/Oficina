import smtplib
import os
from email.message import EmailMessage

def send_email(config, subject, body):
    """
    Envia um email usando o servidor SMTP configurado.
    :param config: Configuração contendo detalhes do SMTP
    :param subject: Assunto do email
    :param body: Corpo do email
    :return: None
    """

    to = "henrimi4710@gmail.com"

    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = config["SMTP_USER"]
    msg["To"] = to
    msg.set_content(body)

    with smtplib.SMTP(config["SMTP_HOST"], 587, timeout=10) as server:
        server.ehlo()

        try: 
            server.starttls()
        except Exception as e:
            print(f"Erro ao iniciar TLS: {e}")
            return
        server.login(config["SMTP_USER"], config["SMTP_PASSWORD"])
        server.send_message(msg)



