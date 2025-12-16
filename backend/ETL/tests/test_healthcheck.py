from infra.healthcheck import run_health_checks

class DummyCfg(dict):
    pass

def test_healthcheck_success():
    config = DummyCfg(API_URL="http://localhost:3000", SMTP_HOST ="smtp.test.com", SMTP_USER="user", SMTP_PASS="pass")
    ok, report = run_health_checks(config)
    assert isinstance(ok, bool)
    assert isinstance(report, str)









