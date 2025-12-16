import smtplib # Biblioteca para enviar e-mails usando o protocolo SMTP
import socket # Biblioteca para operações de rede e manipulação de sockets
import requests # Biblioteca para fazer requisições HTTP

def check_api_health(api_url, timeout=5):
    """
    Verifica a saúde da API fazendo uma requisição GET para o endpoint de saúde.
    :param api_url: URL base da API
    :param timeout: Tempo máximo de espera pela resposta
    :return: True se a API estiver saudável, False caso contrário
    """
    try:
        resonse = requests.head(api_url, timeout=timeout)
        return resonse.status_code < 500, f"Status Code: {resonse.status_code}"
    except Exception as e:
        return False, f"Api erro: {e}"
    
def check_smtp_health(smtp_host, timeout=5):
    """
    Verifica a saúde do servidor SMTP tentando estabelecer uma conexão.
    :param smtp_host: Endereço do servidor SMTP
    :param timeout: Tempo máximo de espera pela resposta
    :return: True se o servidor SMTP estiver saudável, False caso contrário
    """
    try:
        with smtplib.SMTP(smtp_host, timeout=timeout) as server:
            server.ehlo() # Envia o comando EHLO para o servidor SMTP, EHLO é uma extensão do comando HELO
        return True, "SMTP server está saudável"
    except Exception as e:
        return False, f"SMTP erro: {e}"
def check_port_health(host, port, timeout=5):
    """
    Verifica se uma porta específica em um host está aberta.
    :param host: Endereço do host
    :param port: Porta a ser verificada
    :param timeout: Tempo máximo de espera pela resposta
    :return: True se a porta estiver aberta, False caso contrário
    """
    try:
        with socket.create_connection((host, port), timeout=timeout):
            return True, f"Porta {port} em {host} está aberta"
    except Exception as e:
        return False, f"Porta {port} em {host} erro: {e}"
    
def check_whatsapp_health(whats_api_url, token):
    """
    Verifica a saúde da API do WhatsApp fazendo uma requisição GET para o endpoint de saúde.
    :param whats_api_url: URL base da API do WhatsApp
    :param timeout: Tempo máximo de espera pela resposta
    :return: True se a API do WhatsApp estiver saudável, False caso contrário
    """
    headers = {"Authorization": f"Bearer {token}"}
    try: 
        response = requests.get(f"{whats_api_url}/v1/status", headers=headers, timeout=5)
        return response.status_code == 200, f"Status Code: {response.status_code}"
    except Exception as e:
        return False, f"WhatsApp API erro: {e}"

def run_health_cheks(cfg):
    checks = []
    ok_api, msg_api = check_api_health(cfg["API_URL"])
    checks.append(("API", ok_api, msg_api))

    ok_smtp, msg_smtp = check_smtp_health(cfg["SMTP_HOST"])
    checks.append(("SMTP", ok_smtp, msg_smtp))

    ok_wpp, msg_wpp = check_whatsapp_health(cfg["WHATS_API_URL"], cfg["WHATS_API_TOKEN"])
    checks.append(("WhatsApp", ok_wpp, msg_wpp))

    all_ok = all(ok for _, ok, _ in checks)
    report = "\n".join([f"{name} Health: {'OK' if ok else 'FAIL'} - {msg}" for name, ok, msg in checks])
    return all_ok, report



