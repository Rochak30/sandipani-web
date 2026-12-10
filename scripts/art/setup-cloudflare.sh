#!/bin/sh
# Saves your Cloudflare Account ID and Workers AI token on this Mac, for
# scripts/art/flux.mjs (free FLUX.1 schnell images). Nothing is sent anywhere,
# and the file sits outside the website, so it can never ship with the site.
# Run:  sh ~/sandipani-web/scripts/art/setup-cloudflare.sh
set -e
dir="$HOME/.config/sandipani"
mkdir -p "$dir"
printf "Cloudflare Account ID: "
read -r account
printf "Workers AI API token (what you type stays hidden): "
stty -echo
read -r token
stty echo
echo
if [ -z "$account" ] || [ -z "$token" ]; then
  echo "Both are needed. Nothing was saved."
  exit 1
fi
umask 077
printf 'CF_ACCOUNT_ID=%s\nCF_AI_TOKEN=%s\n' "$account" "$token" > "$dir/cloudflare.env"
chmod 600 "$dir/cloudflare.env"
echo "Saved to $dir/cloudflare.env (only your Mac account can read it)."
