# Server

What Zodrac needs from the server. **Nothing is installed until the founder connects a server and approves the installation.**

## What to prepare

| Need | Suggestion |
| --- | --- |
| Computer | A Linux virtual machine with 1 to 2 CPUs, 2 GB of memory and 20 GB of disk. *An estimate, not yet measured* |
| Software | Docker with Compose |
| Address | A domain or subdomain that points at the server |
| HTTPS | A proxy such as Caddy, which gets certificates by itself |
| Backups | A second, private place to keep copies, away from this server |

Never put passwords or private keys in this repository, in an issue, or in a chat message.

## Installation

```sh
git clone https://github.com/ZodracHQ/Zodrac.git && cd Zodrac
cp .env.example .env      # then fill in the three values
docker compose up -d --build
curl http://localhost:3000/health
```

This one command starts the web app, the backend, PostgreSQL and the daily backup. Open the address in `ZODRAC_URL` to use it.

Zodrac listens on the server itself only. The proxy makes it reachable from outside. With Caddy, the whole setting is:

```
zodrac.example.com {
    reverse_proxy 127.0.0.1:3000
}
```

**Create the owner's account straight after starting.** The first account can be made by anyone who reaches the address, and sign-up closes after it. It is safest to create it before the proxy is switched on.

## Update

```sh
docker compose restart backup     # makes a fresh copy first
git pull
docker compose up -d --build
```

## Backups

A copy of the whole database is saved in `backups/` when Zodrac starts and then every day. Copies older than 14 days are removed. **They are not encrypted**, so keep the folder private, and copy it to a second place regularly. A copy on the same disk does not help if the disk fails.

To put a copy back, which replaces everything written since:

```sh
docker compose stop zodrac
docker compose exec -T db sh -c 'dropdb --force -U zodrac zodrac && createdb -U zodrac zodrac'
docker compose exec -T db pg_restore -U zodrac -d zodrac --exit-on-error < backups/NAME.dump
docker compose start zodrac
```
