#!/usr/bin/env bash
set -e

# --- CONFIG ---
HOST="74.208.248.17"
USER="liantsoa"
REMOTE_DIR="/var/www/monopoly-mada"
PORT=5005

echo "🏗️  Étape 1 : Build local du projet Nuxt 4..."
npm run build

echo "🚀 Étape 2 : Transfert de l'artéfact (.output) vers le serveur..."
# Note : Le slash après .output/ est CRUCIAL (copie le contenu, pas le dossier lui-même)
rsync -avz --delete .output/ ${USER}@${HOST}:${REMOTE_DIR}/

echo "🔄 Étape 3 : Redémarrage de l'application avec PM2..."
ssh ${USER}@${HOST} "
  cd ${REMOTE_DIR} && \
  PORT=${PORT} NODE_ENV=production pm2 restart monopoly-mada || \
  PORT=${PORT} NODE_ENV=production pm2 start server/index.mjs --name monopoly-mada
"

echo "✅ Déploiement terminé ! Ton jeu est en ligne sur le port ${PORT}."