# Server

What Zodrac needs from the server. **Nothing is installed until the founder connects a server and approves the installation.**

## What to prepare

| Need | Suggestion |
| --- | --- |
| Computer | A Linux virtual machine with 1 to 2 CPUs, 2 GB of memory and 20 GB of disk. *An estimate, not yet measured* |
| Software | Docker with Compose |
| Address | A domain or subdomain that points at the server |
| HTTPS | A proxy such as Caddy, which gets certificates by itself |
| Backups | A second place to keep copies, away from this server |

Never put passwords or private keys in this repository, in an issue, or in a chat message.

## Installation

```sh
git clone https://github.com/ZodracHQ/Zodrac.git && cd Zodrac
cp .env.example .env      # then fill it in
docker compose up -d --build
curl http://localhost:3000/health
```

Zodrac listens on the server itself only. The proxy makes it reachable from outside. With Caddy, the whole setting is:

```
zodrac.example.com {
    reverse_proxy 127.0.0.1:3000
}
```

**Create the owner's account straight after starting.** The first account can be made by anyone who reaches the address, and sign-up closes after it. It is safest to create it before the proxy is switched on.

## Before real daily use

Step 2 adds automatic encrypted backups. Until then, make a copy by hand before every update:

```sh
docker compose exec -T db pg_dump -U zodrac -Fc zodrac > zodrac-$(date +%F).dump
```

This file is not encrypted, so keep it somewhere private.
