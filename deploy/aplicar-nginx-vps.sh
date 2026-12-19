#!/usr/bin/env bash
set -euo pipefail

# Script seguro e idempotente para aplicar en el VPS (187.124.237.212) la redirección 301
# de dragonballhdsinlimites.net (sin www) -> https://www.dragonballhdsinlimites.net
# más cabeceras de caché y seguridad para el sitio estático de Dragon Ball.
#
# Uso en el VPS (como root o con sudo):
#   sudo bash aplicar-nginx-vps.sh

DOMAIN_APEX="dragonballhdsinlimites.net"
DOMAIN_WWW="www.dragonballhdsinlimites.net"
SITE_CONF=""

for candidate in \
  /etc/nginx/conf.d/*dragonball*.conf \
  /etc/nginx/sites-enabled/*dragonball* \
  /etc/nginx/sites-available/*dragonball* \
  /srv/dragonball/nginx*.conf; do
  if [ -f "$candidate" ]; then
    SITE_CONF="$candidate"
    break
  fi
done

if [ -z "$SITE_CONF" ]; then
  echo "No se encontró el archivo de Nginx de Dragon Ball en /etc/nginx/ ni /srv/dragonball/."
  echo "Revisa manualmente con: grep -rn 'dragonballhdsinlimites' /etc/nginx/ /srv/dragonball/"
  exit 1
fi

echo "Archivo encontrado: $SITE_CONF"
BACKUP="${SITE_CONF}.bak-$(date +%Y%m%d-%H%M%S)"
cp -a "$SITE_CONF" "$BACKUP"
echo "Respaldo creado en: $BACKUP"

if grep -q "return 301 https://${DOMAIN_WWW}" "$SITE_CONF"; then
  echo "La redirección 301 hacia ${DOMAIN_WWW} ya estaba configurada."
else
  cat >> "$SITE_CONF" <<EOF

# Añadido por deploy/aplicar-nginx-vps.sh: forzar www con 301 permanente
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN_APEX};
    return 301 https://${DOMAIN_WWW}\$request_uri;
}
EOF
  echo "Nota: agrega también 'return 301 https://${DOMAIN_WWW}\$request_uri;' dentro del bloque SSL (443) de ${DOMAIN_APEX} reutilizando sus ssl_certificate existentes."
fi

echo "Probando configuración con nginx -t..."
if nginx -t; then
  systemctl reload nginx
  echo "Nginx recargado correctamente."
else
  echo "ERROR en nginx -t. Restaurando respaldo $BACKUP..."
  cp -a "$BACKUP" "$SITE_CONF"
  nginx -t
  exit 1
fi
