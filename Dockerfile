FROM caddy:2-alpine

COPY Caddyfile /etc/caddy/Caddyfile
COPY index.html styles.css app.js favicon.svg /srv/
COPY public/fonts/PowerGrotesk-Light.woff2 /srv/fonts/PowerGrotesk-Light.woff2
COPY public/fonts/Kalam-Regular.ttf public/fonts/Kalam-OFL.txt /srv/fonts/

EXPOSE 8080
