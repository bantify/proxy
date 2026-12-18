function FindProxyForURL(url, host) {

    host = host.toLowerCase();

    if (
        host == "grafana-djezzy.dbss.otalgerie.com" ||
        host == "prometheus-djezzy.dbss.otalgerie.com" ||
        host == "vault-ui-djezzy.dbss.otalgerie.com" ||
        host == "keycloak-djezzy.dbss.otalgerie.com" ||
        host == "kafka-ui-djezzy.dbss.otalgerie.com" ||
        host == "auth-djezzy.dbss.otalgerie.com"
    ) {
        return "SOCKS5 127.0.0.1:9090";
    }

    return "DIRECT";
}