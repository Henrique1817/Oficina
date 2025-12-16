import os
import requests

def send_error_whatsapp(cfg, message):
    phone = os.getenv("ALERT_WPP_TO", "")
    api = cfg.get("WHATSAPP_API_URL", "")
    token = cfg.get("WHATSAPP_TOKEN", "")
    if not (phone and api and token):
        return
    try:
        # Exemplo: POST genérico
        r = requests.post(api, json={"to": phone, "message": message}, headers={"Authorization": f"Bearer {token}"}, timeout=5)
        r.raise_for_status()
    except Exception:
        # Silencia falha de alerta para não quebrar o ETL
        pass





    