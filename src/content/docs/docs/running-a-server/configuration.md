---
slug: docs/configuration
keywords: ["env vars", "environment variables", "external database", "connection string", "account lockout", "brute force protection", "throttling", "read-only setting", "locked setting"]
questions: ["Which settings go in the .env file?", "Can I use my own existing Postgres or Redis?", "Why do I get 429 too many requests errors?", "How long am I locked out after wrong passwords?", "Why can't I edit a setting in the admin pages?", "How do I set my server's public address in Compose?"]
title: Server configuration and dependencies
description: Know which settings belong in Docker and which belong in the admin app.
---

The default installation needs only a few environment values. Libraries, providers, accounts, and most day-to-day settings live in the admin web app.

## Environment configuration

Set these in `.env` beside the Compose file:

| Value | What it controls |
| --- | --- |
| `MEDIA_ROOT` | Media directory on the Docker host |
| `MEDIA_CONTAINER_ROOT` | Where that directory appears inside Silo |
| `SILO_DATA_ROOT` | Host directory for Silo's data (see [Docker reference](/docs/docker#data-directories)) |
| `SILO_OMNIBUS_IMAGE` | Server image, such as `ghcr.io/silo-server/silo-server:0.24.0` to [stay on one version](/docs/docker#image-and-tags); `SILO_IMAGE` with [separate containers](/docs/docker#run-the-services-in-separate-containers) |
| `PUID`, `PGID` | The account Silo runs as; it needs read access to your media |
| `POSTGRES_PASSWORD` | Password for the PostgreSQL container with separate containers, or for another Silo server with [node access](/docs/docker#nodes-and-stop-timeouts) |
| `SECRET_KEY` | Key that encrypts stored credentials. Keep a copy: Silo can't start without it. |
| `POSTGRES_TUNE` | Automatic PostgreSQL tuning, `auto` by default |

With separate containers, changing `POSTGRES_PASSWORD` in an existing `.env` does not change the password PostgreSQL already stored. Never change `SECRET_KEY` on an existing server: Silo can't start on its database without the key it was set up with, and a lost key [can't be recovered](/docs/backup-restore#what-to-preserve). Keep `MEDIA_CONTAINER_ROOT` as it is on an existing server: libraries store their folders as Silo sees them inside the container, so changing it after you add libraries points them at folders that no longer exist.

Put `POSTGRES_PASSWORD` in single quotes if it contains `$`, for example `POSTGRES_PASSWORD='pa$word'`. Compose otherwise treats `$word` as a variable and drops it. A single-quoted value can't contain a single quote or end with a backslash. The advanced Compose file also inserts the password into Silo's database URL without encoding it, so characters such as `#`, `%`, `/`, `?`, `\`, `|`, spaces, double quotes, and brackets break the connection. A value from `openssl rand -hex 24`, as in [Install Silo Server](/docs/install), avoids both problems.

`docker compose config` prints the full configuration with passwords and keys filled in. Use `docker compose config --quiet` to check the files without printing them, and never paste the full output into a public report.

## Admin-managed settings

Sign in as an admin and open **Admin** at the bottom of the sidebar. Each settings page sits in the admin sidebar under the topic it configures, such as **Admin > Server > General**. Change one group at a time, save, and follow any restart notice. Some values apply live; others need a restart.

You can also set many of these from the server's environment instead of the admin pages.

## Server settings from the environment

Set these variables on each API server to configure Silo from its environment instead of the admin pages. Silo reads them each time it starts. Proxy and transcode nodes don't read them.

With Compose, add them to `.env` and recreate the container with `docker compose up -d`. The repository's Compose files pass `.env` to the `silo` service with `env_file`. In a Compose file of your own, add `env_file: .env` to the `silo` service or list each variable under `environment`, such as `SILO_PUBLIC_URL: ${SILO_PUBLIC_URL}`.

`.env.example` in the [server repository](https://github.com/Silo-Server/silo-server/blob/main/.env.example) lists them, commented out. To install plugins and connect AI providers the same way, see [Configure Silo from a deployment document](/docs/provision-plugins).

While a variable is set, its field is greyed out on its admin page, and in the setup wizard if the wizard asks for it, with a note such as **Set by SILO_PUBLIC_URL in the server's environment.** To change the setting, change the variable and recreate the container. A blank value counts as unset: it doesn't clear the setting or grey out the field.

Silo checks each value as the admin page would. If one isn't valid, Silo doesn't start and logs an error that names the variable, such as:

```text
invalid SILO_DB_MAX_CONNECTIONS: database.max_connections must be an integer between 1 and 10000
```

Silo saves most of these values in the database, so every API server sharing it uses them. Give every API server the same values: each one saves its own when it starts, so the last one to start wins. If you remove a variable, its last value stays saved, and you can edit it again if it has an admin field.

`SILO_DB_MAX_CONNECTIONS`, `SILO_SCANNER_WORKERS`, and `SILO_MATCHER_WORKERS` apply only to the server that reads them, and Silo never saves them. Use them to size each API server on its own. Removing one returns that server to the value on the admin page.

Each variable sets the setting beside it. Switches take `true` or `false`.

| Variable | Setting |
| --- | --- |
| `SILO_SERVER_NAME` | **Server name** on **Admin > Server > General** |
| `SILO_PUBLIC_URL` | **Silo public URL** on **Admin > Server > General** |
| `SILO_LOCAL_URL` | **Local network address** on **Admin > Server > General** |
| `SILO_LAN_DISCOVERY` | **Show on the local network** on **Admin > Server > General** |
| `SILO_TRUSTED_PROXIES` | **Trusted proxies** on **Admin > Server > General**, as comma-separated CIDR ranges |
| `SILO_DB_MAX_CONNECTIONS` | **Maximum Postgres connections** on **Admin > Server > General**, for this server only |
| `SILO_LOG_LEVEL` | **Log level** on **Admin > Logs > Settings**: `debug`, `info`, `warn`, or `error` |
| `SILO_LOG_FORMAT` | Log format, `text` (the default) or `json`. It has no field in the admin pages. |
| `SILO_SIGNUP_ENABLED` | **Public signups** on **Admin > Sign-in & Security > Sign-in** |
| `SILO_JELLYFIN_ENABLED` | **Allow Jellyfin apps to connect** on **Admin > Integrations > Compatibility** |
| `SILO_JELLYFIN_PUBLIC_URL` | **Address Jellyfin apps should use** on **Admin > Integrations > Compatibility** |
| `SILO_JELLYFIN_SERVER_NAME` | **Name shown to Jellyfin apps**, under **Advanced** in the **Jellyfin** group of **Admin > Integrations > Compatibility** |
| `SILO_AUDIOBOOKSHELF_ENABLED` | **Allow Audiobookshelf apps to connect** on **Admin > Integrations > Compatibility**. See [Audiobookshelf-compatible apps (Beta)](/docs/audiobookshelf#turn-on-the-endpoint). |
| `SILO_SEARCH_PROVIDER`, `SILO_MEILISEARCH_URL`, `SILO_MEILISEARCH_API_KEY` | **Search engine**, **Meilisearch URL**, and **Meilisearch API key** on **Admin > Server > Search**. See [Connect Meilisearch in `.env`](/docs/docker#connect-meilisearch-in-env). |
| `SILO_RECOMMENDATIONS_ENABLED`, `SILO_RECOMMENDATIONS_PROVIDER`, `SILO_RECOMMENDATIONS_MODEL` | **Enable Recommendations**, **Embedding provider**, and **Model** on **Admin > Integrations > Recommendations**. `SILO_RECOMMENDATIONS_PROVIDER` takes a connected provider's id; [declare the provider in your deployment document](/docs/provision-plugins#connect-ai-providers) to choose its id. See [Set up recommendations](/docs/recommendations#configure-the-model). |
| `SILO_SMTP_ENABLED` | **Send email from this server** on **Admin > Integrations > Email** |
| `SILO_SMTP_HOST`, `SILO_SMTP_PORT` | **Mail server address** and **Port** on **Admin > Integrations > Email** |
| `SILO_SMTP_SECURITY` | **Encryption** on **Admin > Integrations > Email**: `starttls`, `tls`, or `none` |
| `SILO_SMTP_USER`, `SILO_SMTP_PASSWORD` | **Username** and **Password** on **Admin > Integrations > Email** |
| `SILO_SMTP_FROM_ADDRESS`, `SILO_SMTP_FROM_NAME` | **From address** and **From name** on **Admin > Integrations > Email** |
| `SILO_TRANSCODE_ENABLED` | **Video transcoding** on **Admin > Playback > Settings** |
| `SILO_HW_ACCEL` | **Hardware acceleration** on **Admin > Playback > Settings**: `auto`, `qsv`, `vaapi`, `nvenc`, `videotoolbox`, or `none` |
| `SILO_HW_DEVICE` | A render device path such as `/dev/dri/renderD128` (or a comma-separated list) for Quick Sync and VA-API, or one CUDA index or GPU UUID for NVENC. For detected render devices, it's **GPU devices** under **Advanced** on **Admin > Playback > Settings**. |
| `SILO_TRANSCODE_DIR` | **Transcode directory** on **Admin > Playback > Settings** |
| `SILO_FFMPEG_PATH` | **FFmpeg path**, under **Advanced** on **Admin > Playback > Settings** |
| `SILO_DOWNLOAD_ARTIFACT_DIR` | **Prepared file directory** on **Admin > Downloads > Settings** |
| `SILO_SCANNER_WORKERS`, `SILO_MATCHER_WORKERS` | **Scanner workers** and **Matcher workers** on **Admin > Libraries > Settings**, for this server only |
| `SILO_TMDB_API_KEY` | Your own TMDB API key, used in place of the one Silo includes. It has no field in the admin pages. |

### Storage from the environment

These variables set the fields on **Admin > Server > Storage**. `SILO_ARTWORK_STORAGE` sets **Backend** to `auto`, `local`, or `s3`, and `SILO_ARTWORK_PATH` sets **Local storage path**. The rest set the fields under **Public storage** and **Private storage**:

| Setting | Public storage | Private storage |
| --- | --- | --- |
| **Endpoint** | `SILO_S3_PUBLIC_ENDPOINT` | `SILO_S3_PRIVATE_ENDPOINT` |
| **Region** | `SILO_S3_PUBLIC_REGION` | `SILO_S3_PRIVATE_REGION` |
| **Bucket** | `SILO_S3_PUBLIC_BUCKET` | `SILO_S3_PRIVATE_BUCKET` |
| **Folder inside the bucket** | `SILO_S3_PUBLIC_KEY_PREFIX` | `SILO_S3_PRIVATE_KEY_PREFIX` |
| **Put the bucket name in the URL path** | `SILO_S3_PUBLIC_PATH_STYLE` | `SILO_S3_PRIVATE_PATH_STYLE` |
| **Access Key** | `SILO_S3_PUBLIC_ACCESS_KEY` | `SILO_S3_PRIVATE_ACCESS_KEY` |
| **Secret Key** | `SILO_S3_PUBLIC_SECRET_KEY` | `SILO_S3_PRIVATE_SECRET_KEY` |
| **How asset links are authorized**: `presigned`, `public`, or `cloudflare_token` | `SILO_S3_PUBLIC_URL_AUTH` | |
| **Address clients download from** | `SILO_S3_PUBLIC_READ_ENDPOINT` | |
| **Token Secret** | `SILO_S3_PUBLIC_TOKEN_SECRET` | |
| **Token query parameter** | `SILO_S3_PUBLIC_TOKEN_PARAM` | |
| **Link lifetime**, in seconds | `SILO_S3_PUBLIC_TOKEN_TTL` | |

[Choose how clients download files](/docs/s3-storage#choose-how-clients-download-files) says which link settings go together.

Silo records where artwork is stored the first time it saves a file, and records a private bucket when it starts. After that, the storage variables must name the recorded location. If they name a different one, Silo doesn't start, and the error names the variables. Set them back to the recorded location, or remove them and move storage as below.

Silo refuses to start a storage transition while any storage variable is set. To move storage:

1. Remove the storage variables from every API server's environment. With Compose, recreate each container with `docker compose up -d`.
2. Run a [storage transition](/docs/s3-storage#change-storage-later).
3. To keep setting storage from the environment, set the variables to the new location and recreate the containers again.

## External PostgreSQL and Redis

To use your own PostgreSQL or Redis with the default Compose file, set `DATABASE_URL`, `REDIS_URL`, or both in `.env`, then recreate the container with `docker compose up -d`. The container doesn't start the bundled service you replace. Percent-encode any reserved characters in a password, because it goes into the URL as written:

```dotenv
DATABASE_URL=postgres://silo:your-password@db.example.com:5432/silo?sslmode=require
REDIS_URL=redis://cache.example.com:6379
```

Use the same `SECRET_KEY` for every Silo server. [Automatic tuning](#postgresql-tuning) stays off for a database of your own unless you set `POSTGRES_TUNE`.

The [advanced Compose file](/docs/docker#run-the-services-in-separate-containers) sets `DATABASE_URL` and `REDIS_URL` for the `silo` service directly and waits for both bundled services to be healthy, so adding different values to `.env` changes nothing there. To use existing servers with it, write a Compose file or override that:

- sets the external `DATABASE_URL` and `REDIS_URL` on the `silo` service
- removes the `depends_on` entries for the bundled services
- leaves out the bundled `postgres` and `redis` services
- keeps the media, plugin, artwork, compatibility, transcode, and catalog seed mounts
- uses the same `SECRET_KEY` for every Silo server

For example, this override replaces both bundled services and turns off automatic tuning. Set `EXTERNAL_DB_PASSWORD` in `.env`, and percent-encode any reserved characters in it:

```yaml
services:
  postgres: !reset null
  redis: !reset null
  silo:
    depends_on: !reset {}
    environment:
      DATABASE_URL: postgres://silo:${EXTERNAL_DB_PASSWORD:?Set EXTERNAL_DB_PASSWORD}@db.example.com:5432/silo?sslmode=require
      REDIS_URL: redis://cache.example.com:6379
      POSTGRES_TUNE: "off"
```

The database needs the pgvector extension; the bundled one is PostgreSQL 18. Check the merged files before starting:

```sh
docker compose -f docker-compose.advanced.yml -f your-override.yml config --quiet
```

PostgreSQL is required. Redis is optional for a single `integrated` or `api` server and required once you add proxy or transcode nodes.

If several Silo installs share one Redis server, give each install its own database number in `REDIS_URL`. The number is the URL's path, such as `1` in `redis://redis.example.com:6379/1`, and a URL without one uses database 0. The main server and every other API server of one install use the same number. Installs on the same number mix their cached data and events, such as settings changes and live log rows.

If you set up Redis in **Admin > Server > General** or the setup wizard instead of with `REDIS_URL`, the **Database number** field below **Connection URL** replaces the number in the URL. It shows the number in use, so give each other API server's `REDIS_URL` that number. Changing it requires a restart and switches Silo to another database without moving existing data.

Start Redis before you set it up in either place. When you save a new **Connection URL** or **Database number**, Silo first connects with the new value. If it can't, Silo refuses the save and stores nothing, so it isn't left with a setting it can't start with. A number your Redis server doesn't have, such as 16 on a Redis with the default 16 databases, is refused too. Check these for each error:

- `Redis refused the connection, ...`: the database number, and the user name and password in the URL.
- `Silo could not connect to Redis with these settings, ...`: that Redis is running, and the host and port in the URL.

If your Redis user is restricted by an ACL, grant it the channel pattern `&silo:*`. On a database number other than 0, Silo adds the number to its channel names, such as `silo:catalog@db1`. Database 0 uses the plain names. A user granted only the plain names (`silo:catalog`, `silo:admin`, `silo:playback`, `silo:logs`, and `silo:events`) is refused with a `NOPERM` error. With `REDIS_URL`, Silo then exits at startup. In the admin settings or the setup wizard, the save is refused with `Redis refused a subscription to Silo's event channels, ...`.

To use [Valkey](https://valkey.io/) in place of Redis, set `REDIS_URL` to your Valkey server with a `redis://` URL. There is no Valkey-specific setting. Silo is tested only against Redis, so Valkey support is provided as-is.

### Redis Sentinel

To connect through [Redis Sentinel](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/), set `REDIS_URL` to a Sentinel URL:

```text
redis://sentinel-1:26379/1?master_name=mymaster&addr=sentinel-2:26379&addr=sentinel-3:26379
```

- `master_name` is the name Sentinel monitors your master under. A URL with this parameter names a Sentinel deployment.
- The host and each `addr` are Sentinel addresses, each with its port.
- The path is the database number, as in a single-server URL.
- A user name and password before the host sign in to Sentinel. The `username` and `password` parameters sign in to the Redis servers. Percent-encode reserved characters in them, and write a plus sign as `%2B`.
- With `rediss://`, every Sentinel and Redis server needs a certificate that's valid for the host name in the URL.

Silo follows a new master after a failover without a restart. The **Connection URL** field in the **Redis** group of **Admin > Server > General** takes the same URL.

### Shared memory for your own PostgreSQL container

Size `/dev/shm` when you create your own PostgreSQL container. The `postgres` service in the advanced Compose file sets `shm_size` from `POSTGRES_SHM_SIZE` (8gb by default), and PostgreSQL inside Silo's container doesn't use `/dev/shm`, but your container starts with Docker's 64 MB default, which can be too small for PostgreSQL's parallel queries. In Compose:

```yaml
services:
  postgres:
    shm_size: 2gb
```

With `docker run`, or in a container manager's extra-arguments field, pass `--shm-size=2g`. The value sets a tmpfs limit; it does not allocate that memory at startup. The bundled service uses 8gb if you want a starting point.

If the limit is too small, some catalog queries fail even though Silo keeps running and the disk has free space:

```text
ERROR: could not resize shared memory segment "/PostgreSQL.1938557030" to 8388608 bytes: No space left on device (SQLSTATE 53100)
```

PostgreSQL installed directly on a host or VM does not use Docker's `shm_size` setting. If shared-memory allocation fails there, check the free space in the host's `/dev/shm` and increase its tmpfs size or free capacity.

## PostgreSQL tuning

With `POSTGRES_TUNE=auto`, Silo tunes the database for its workload with `ALTER SYSTEM` at startup. Some settings only take effect after PostgreSQL restarts. Silo names them in a `postgres restart required to finish applying auto-tuned settings` warning on every start, even after you've restarted, so one restart is enough. Restart PostgreSQL and Silo together during a quiet period, because restarting PostgreSQL alone drops Silo's connections. It's easiest right after the first start, before you add libraries. `docker compose restart silo` restarts both in the single container; with separate containers, run `docker compose restart postgres silo`.

Set `POSTGRES_TUNE=off` before starting Silo if you manage PostgreSQL settings yourself, and for an external database: automatic detection measures the Silo container, not the database host. Turning tuning off leaves settings already written to `postgresql.auto.conf` in place; reset them yourself if needed.

Silo also turns PostgreSQL's JIT compiler off on its own connections, unless the server configuration, `ALTER DATABASE`, `ALTER ROLE`, or `DATABASE_URL` (for example `?jit=on`) already sets `jit`. Silo's queries are short, and compiling them took longer than running them. Automatic tuning sets `jit = off` for the whole server.

These `.env` values adjust automatic tuning:

| Variable | Default | What it sets |
| --- | --- | --- |
| `POSTGRES_TUNE_PROFILE` | `oltp` | Tuning profile. `oltp` is the only one. |
| `POSTGRES_TUNE_MEMORY` | `auto` | Memory to tune for, such as `8GB`. A quarter of it goes to PostgreSQL's `shared_buffers`. With `auto`, Silo caps `shared_buffers` at 512MB and `work_mem` at 16MB. A size you set lifts those caps, so `32GB` gives `shared_buffers` 8GB. |
| `POSTGRES_TUNE_MEMORY_BUDGET_PERCENT` | `50`, or `25` for the bundled PostgreSQL | Share of detected memory given to PostgreSQL |
| `POSTGRES_TUNE_CPUS` | `auto` | CPU count used for worker settings. With `auto`, Silo counts the CPUs its container may use, at most 8. Silo uses a number you set as it is, even above 8. |
| `POSTGRES_TUNE_STORAGE` | `ssd` | `hdd`, `ssd`, `san`, or `nvme` |
| `POSTGRES_TUNE_DB_SIZE` | `auto` | Database size compared with memory: `less_ram`, `mid_ram`, or `greater_ram` |
| `POSTGRES_TUNE_CONNECTIONS` | `100` | PostgreSQL's `max_connections` |
| `POSTGRES_SHM_SIZE` | `8gb` | `/dev/shm` size of the `postgres` container with separate containers |

With `POSTGRES_TUNE_MEMORY=auto`, Silo uses the container's memory limit if it has one, and the host's memory otherwise. By default, Silo tunes PostgreSQL for half of it, leaving the rest for Silo, Redis, plugins, transcodes, and the operating system. The bundled PostgreSQL shares its container with Silo, so Silo tunes it for a quarter. If Silo runs in a container with no memory limit and can only see a figure above 128 GB, it skips tuning and logs `postgres auto-tuning disabled`. Set `POSTGRES_TUNE_MEMORY`, or mount `/proc/meminfo:/host/proc/meminfo:ro` on the `silo` service as the repository's Compose files do.

Each Silo server opens its own pool of up to **Maximum Postgres connections**, set under **Database** in **Admin > Server > General** (`20` by default). Proxy and transcode nodes don't connect to PostgreSQL. Silo raises `POSTGRES_TUNE_CONNECTIONS` to cover its own pool, but it doesn't count other servers. With more than one API server, set it to at least that number times the number of servers, plus a few for admin sessions.

Silo tunes with the same `DATABASE_URL` user it runs with. The bundled database user is a superuser, so tuning works there. On an external database, that user needs superuser rights, or on PostgreSQL 15 and later `ALTER SYSTEM` on each setting Silo tunes plus `EXECUTE` on `pg_reload_conf()`. Either lets anyone holding Silo's database credential change server-wide PostgreSQL settings. If you accept that, set `POSTGRES_TUNE_MEMORY` to the memory PostgreSQL may use on the database host, and `POSTGRES_TUNE_CPUS` to that host's CPU count.

Plan PostgreSQL major-version upgrades separately from Silo updates.

## Server modes

| Mode | Purpose |
| --- | --- |
| `integrated` | Default single-host server |
| `api` | Main server for a custom distributed setup. It can still transcode when node routing falls back to it. |
| `proxy` | Remote streaming node |
| `transcode` | Remote conversion worker |

A proxy or transcode node connects to the main server with the server's address and a key you issue for the node. See [Transcode nodes](/docs/transcode-nodes).

## Rate limiting

Rate limiting is on by default. Control it with **Enable rate limiting** under **Rate limiting** on **Admin > Sign-in & Security > Security**, and set the limits in the same group. Limit changes apply right away. If the server started with rate limiting off, turning it on applies after a restart. A client that goes over a limit gets HTTP `429` with a `Retry-After` delay.

**Per address and account** sets two limits from one set of numbers. Each client address gets the per-second, per-minute and burst values you enter. Everyone signed in to the same account also shares an account allowance four times that size: with the defaults of 120, 6000 and 120, that's 480 requests per second, 24000 per minute and a burst of 480. Raising the address values raises the account allowance with them. An account often uses several networks at once, such as home and a phone on mobile data. Each address is still held to its own limit, so one busy address can use at most a quarter of the account allowance.

The account allowance covers all of the account's household profiles, sessions, devices and API keys. Switching profiles, signing in on another device or creating another key doesn't give the account more requests. An API key's own limit applies as well, and choosing **Elevated** for a key doesn't raise the account allowance. Separate accounts behind the same proxy each get their own account allowance, but they still share the limits for their client address and the whole server.

The limits also cover [Jellyfin-compatible apps](/docs/jellyfin-apps). A sign-in from one of these apps counts against the same sign-in limit as Silo's own apps and web, per client address, so switching apps doesn't reset the count. Browsing and playback in them count against the same per-address, account and server-wide limits, and images and artwork aren't limited.

Some Jellyfin-compatible apps sign in again every few minutes, and a household's devices often share one address. So the sign-in limit doesn't hold back a Jellyfin-compatible sign-in from a device that signed in to the same account with its password from the same address in the last 30 days. The other limits still apply, and wrong passwords from that device still count toward [Failed sign-ins per name](#failed-sign-ins-per-name).

Per-address limits count a public IPv6 address by its /64 network, so every device on one IPv6 home connection shares a limit, as devices behind one IPv4 address do. Unique local and link-local IPv6 addresses, which come only from your local network, each count on their own.

If you run more than one API server, configure Redis, then set **Where counters are kept** to **Shared via Redis** so every server counts against the same limits. With **This server only**, each server keeps its own count. The change applies after a restart.

### Failed sign-ins per name

Silo also counts failed password sign-ins for each username or email address, wherever they come from. After 10 different wrong passwords within 15 minutes, Silo locks the name for 15 minutes. Until the lock ends, every sign-in with that name gets HTTP `429` and a `Retry-After` delay, even with the right password. The web app shows `Too many failed sign-ins for this name. Try again later.` A successful sign-in clears the count.

A repeated wrong password still gets a wrong-password answer but counts only once. Each name gets up to 100 of these uncounted repeats within the 15 minutes, across all its passwords. Later repeats count as new attempts, so an app that retries an old password very often can still lock the name.

The count covers every password sign-in: the web app, the Silo apps, [Jellyfin-compatible](/docs/jellyfin-apps) and [Audiobookshelf-compatible](/docs/audiobookshelf) apps, and connecting an account to an [LDAP directory](/docs/single-sign-on#connect-an-ldap-directory), which counts the directory username. A name without an account is counted and locked the same way, so the lock doesn't show which names exist.

The lock applies even with **Enable rate limiting** off, and the limit settings don't change it. When Redis is set up, every server shares the count, whatever **Where counters are kept** is set to. Without Redis, each server keeps its own count in memory, and a restart clears it.

Silo has no control to end a lock early; it ends after 15 minutes. Someone who knows a name can keep it locked by trying again every 15 minutes, and their failed sign-ins appear in the [audit log](/docs/logging#review-the-audit-log). While a name is locked:

- Devices already signed in to the account keep working.
- A [password reset link](/docs/accounts#forgot-your-password) or an invitation still signs the person in.
- A device that's already signed in can sign in another, such as a TV by [scanning its code](/docs/tv-sign-in#scan-the-tvs-code) or a Jellyfin-compatible app with [Quick Connect](/docs/jellyfin-apps#sign-in-with-quick-connect).

## TCP tuning for remote viewers

Silo tunes its connections so viewers away from home keep their speed on long or lossy links. It's on by default. To change it, set these in `.env`, then recreate the container with `docker compose up -d`. The main server and each node read them only when they start.

| Variable | Default | Values |
| --- | --- | --- |
| `SILO_NET_TCP_CONGESTION` | `bbr` | `bbr` asks the kernel for BBR congestion control. `off` keeps the kernel's own choice. |
| `SILO_NET_TCP_SEND_BUFFER` | `33554432` | A send buffer size in bytes, up to `1073741823`. `off` keeps the kernel's automatic sizing. |

Silo forces the send buffer only when the kernel's send limit is too small for fast remote links and Silo has the [`NET_ADMIN` capability](/docs/docker#net_admin-capability). Otherwise the kernel keeps sizing each connection's buffer itself. A forced buffer is a fixed size: the kernel doubles the value, so each connection can use up to 64 MiB of memory at the default.

Any other value, such as `false` or `0`, turns that setting off. Silo logs a `tuning knob: value adjusted` warning that names the variable.

Whatever these are set to, Silo also caps the unsent data waiting on each connection at 128 KiB, which keeps memory down. This needs no capability and has no setting.

The tuning covers the web app and API port, the Jellyfin and Audiobookshelf ports, and proxy nodes. Transcode nodes serve no viewers and keep their usual settings.

BBR helps most on links that lose packets. On a busy shared connection it doesn't always share well with other downloads. Behind a router with large buffers it can get less than its share. Behind one that limits speed by dropping packets, it can leave little for other downloads. If that's a problem on your connection, set `SILO_NET_TCP_CONGESTION=off`.

Silo can tune only connections that end at Silo. Behind a [reverse proxy](/docs/reverse-proxy), [network access](/docs/tailscale), rootless Docker or Podman, or Docker Desktop, the viewer's connection ends before Silo, so the tuning covers only the last hop to Silo. The viewer's own device can also limit their speed. To see what Silo applied, see [If remote playback is slow](/docs/server-health#if-remote-playback-is-slow).

## Direct connection settings

These set the UDP port for direct connections and how Silo and devices send over them. Direct connections are on unless an administrator turns off **Enable direct connections** in **Admin > Server > Network Access**, and Silo uses these settings only while they're on. Set them in `.env`, then recreate the container with `docker compose up -d`. Silo reads them only when it starts.

| Variable | Default | Values |
| --- | --- | --- |
| `SILO_NET_DIRECT_UDP_PORT` | `8094` | A port from `1` to `65535`. The Compose files publish the same port on the host; see [Direct connection port](/docs/docker#direct-connection-port). |
| `SILO_NET_DIRECT_GSO` | `on` | `on` lets Silo hand the kernel several UDP packets at once, which uses less CPU. `off` sends them one at a time. |
| `SILO_NET_DIRECT_BBR_LOSS` | `both` | Which of BBR congestion control's two adjustments for lost packets to use: `both`, one of them with `no_lower` or `loss_thresh`, or neither with `off`. BBR stays on with `off`. |
| `SILO_NET_DIRECT_RECEIVE_WINDOW` | `128` | The largest receive window, in MiB, that Silo tells devices to use on a stream, from `4` to `128`. It doesn't change download or playback speed. |
| `SILO_NET_DIRECT_ACK_DECIMATION` | `on` | `on` asks devices to send fewer acknowledgments for the data they receive. `off` asks for the standard rate. Silo keeps it off on its own side. |

An invalid `SILO_NET_DIRECT_UDP_PORT` keeps direct connections off. With the Compose files, a value that isn't a port, such as `abc` or `70000`, stops `docker compose up` with `invalid containerPort` before Silo starts. Any other value for `SILO_NET_DIRECT_GSO`, `SILO_NET_DIRECT_BBR_LOSS`, or `SILO_NET_DIRECT_ACK_DECIMATION` turns that setting off. A receive window outside its range uses the nearest limit, and one that isn't a whole number keeps the default. In each case Silo logs a `tuning knob: value adjusted` warning that names the variable.

With direct connections on, open **Host tuning and listeners** under **Direct connections** to see the value Silo uses for each of these and the `SILO_NET_TCP_*` settings.

## Logging

See [Logs and monitoring](/docs/logging).
