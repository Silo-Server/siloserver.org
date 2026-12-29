---
slug: docs/backup-restore
keywords: ["database dump", "pg_dump", "manual backup", "lost secret key"]
questions: ["I lost my secret key, can I recover my data?", "What should I save before updating?", "How do I copy the database while Silo is running?"]
title: Back up by hand and test a restore
description: Keep the encryption key and files Silo's own backups leave out, dump the database yourself, and test a restore on another host.
---

Silo's [nightly backups](/docs/backups) leave out `SECRET_KEY`, `.env`, your Compose files, and your media, and a backup kept on the server's own disk is lost with that disk. Keep those yourself, along with the backups, somewhere other than the server.

## What to preserve

| Data | Why it matters |
| --- | --- |
| PostgreSQL | Catalog, accounts, profiles, settings, and watch state |
| `SECRET_KEY` | Silo can't start on the database without it, and it can't be recovered |
| `.env`, Compose files, and overrides | Recreates the same paths, ports, and services |
| Exact image version | Restores with the software that matches the backup |
| Local artwork and S3 buckets | Uploaded images, downloaded subtitles, avatars, and cached artwork |
| Plugin files | Installed plugins |
| Original media | Silo's database does not contain your media files |

:::caution[Without the secret key, a backup can't be restored]
Silo encrypts parts of its database with `SECRET_KEY`, including the key that keeps people signed in, and needs the same key every time it starts. Started with any other key, Silo stops with a `loading settings: decrypt setting ...` error. There's no supported way to recover from a lost key: the only way forward is a new, empty database, without your accounts, profiles, watch history, or settings.

Keep a copy of `SECRET_KEY` in a safe place, such as a password manager, apart from your database backups. Anyone with both a dump and the key can read the credentials stored in it.
:::

## Back up a Compose install

Run these from the directory that holds your Compose file.

1. Record [the image tag you're running](/docs/updates#check-which-version-youre-running).

2. Dump the database, then check that the dump can be read:

   ```sh
   BACKUP="silo-$(date +%F).dump"
   docker compose exec -T -u silo silo pg_dump -h /run/postgresql -Fc silo > "$BACKUP"
   docker compose exec -T -u silo silo pg_restore --list < "$BACKUP" > /dev/null && echo "dump OK"
   ```

   Silo can keep running during the dump. With [separate containers](/docs/docker#run-the-services-in-separate-containers), dump from the `postgres` service instead, and replace `silo` with your `POSTGRES_USER` and `POSTGRES_DB` values if you changed them:

   ```sh
   docker compose exec -T postgres pg_dump -U silo -Fc silo > "$BACKUP"
   docker compose exec -T postgres pg_restore --list < "$BACKUP" > /dev/null && echo "dump OK"
   ```

   If `DATABASE_URL` points Silo at a PostgreSQL server of your own, dump that server with its own tools.

3. Copy `.env` and your Compose files, including any overrides, to a restricted location. `.env` contains `SECRET_KEY`.

4. Copy these directories from `SILO_DATA_ROOT` (default `/opt/silo`):

   | Directory | Back up? |
   | --- | --- |
   | `config/silo`, or `artwork`, `plugins`, and `compat` with separate containers | Yes. Uploaded posters and branding cannot be downloaded again. |
   | `catalog-seeds` | Yes, if you put files there |
   | `config/postgres`, or `postgres` | No, use the dump instead |
   | `config/redis`, `config/meilisearch`, `redis`, `meilisearch`, `transcode`, `download-artifacts` | No. These hold temporary, cache, or rebuildable data. Silo prepares downloads again if devices are still waiting for them. |

5. If you use S3 storage, back up the public and private buckets with your provider's tools, at about the same time as the dump.

Do not copy the PostgreSQL directory while the database is running: the copy may not start. If you need a file-level copy, run `docker compose stop silo` first, or `docker compose stop postgres` with separate containers.

### Per-user data on SQLite

Silo keeps per-user data in PostgreSQL, where the dump covers it, unless the `userdb.backend` setting is `sqlite`. The admin pages have no control for this setting. To check it:

```sh
docker compose exec -T -u silo silo psql -h /run/postgresql -d silo -c "SELECT value FROM server_settings WHERE key = 'userdb.backend'"
```

With separate containers, run `docker compose exec -T postgres psql -U silo -d silo -c` with the same query.

If it shows `sqlite`, Silo also writes per-user data to `/var/lib/silo/userdb` inside the container. In the single container that's `config/silo/userdb`, which you already back up. With separate containers, the Compose file does not keep that directory. Mount it from the host and back it up with the dump.

## Test a restore

Restore to a separate host when you can, never over the live server.

1. Copy `.env` with the original `SECRET_KEY` and your Compose files into a new directory, and copy the data directories you backed up.
2. If the live server runs on the same host, edit the copied `.env` before running any Compose command. Set `SILO_DATA_ROOT` to the new data directory, and set `PORT`, `JF_PORT`, and `ABS_PORT`, plus `POSTGRES_PORT`, `REDIS_PORT`, and `MEILISEARCH_PORT` with separate containers, to ports the live server doesn't use. Also set `COMPOSE_PROJECT_NAME` to a new name, such as `silo-restore-test`, so Compose can't mistake the copy for the live server. Run every command from the new directory.
3. Pin the image tag you recorded with the backup in `SILO_OMNIBUS_IMAGE`, or `SILO_IMAGE` with separate containers.
4. Block the test copy's outgoing traffic to your notification services and webhook targets, and make sure it can't write to your production S3 buckets. The restored database holds the live server's credentials for all of these. Until the restore finishes, also keep other devices from reaching the copy's ports: it starts on an empty database with first-run setup open.
5. Start the copy with `docker compose up -d` and wait until `docker compose ps` shows it `healthy`. It creates an empty database. Don't open it in a browser or finish setup.
6. Load the dump, as in [Restore a dump into the container](#restore-a-dump-into-the-container). Silo applies any pending database migrations when it starts again.

With separate containers, replace steps 5 and 6: start only the database with `docker compose up -d postgres`, load the dump into the empty database with `pg_restore`, then start Silo with `docker compose up -d`.

Then sign in as an admin and as a normal account. Check profiles, libraries, artwork, watch progress, and one playback, and restart the copy once to make sure the state survives.

### Restore a dump into the container

These commands replace the container's database with the dump in `silo.dump`. They stop Silo inside the container first, so nothing writes to the database while it loads, and leave PostgreSQL running:

```sh
docker compose exec silo /command/s6-svc -d /run/service/svc-silo
docker compose exec silo /command/s6-svwait -D /run/service/svc-silo
docker compose exec -u silo silo dropdb -h /run/postgresql silo &&
docker compose exec -u silo silo createdb -h /run/postgresql silo &&
docker compose exec -T -u silo silo pg_restore -h /run/postgresql -d silo --no-owner --role=silo --exit-on-error < silo.dump &&
docker compose restart silo
```

The restart starts Silo again on the restored data. `dropdb` deletes the container's database before the dump loads, so if `pg_restore` stops with an error, that database is incomplete and Silo stays stopped. The dump file is unchanged: fix the cause and run the commands again.

### Test a built-in backup

**Complete** on **Admin > Server > Backups** means a backup can be read, not that it restores. To test one of Silo's own backups, restore it into an empty scratch database:

```sh
silo backup verify --from <backup> --scratch <database URL>
```

`<backup>` is the backup's folder, or the bucket address **Admin > Server > Backups** shows. Connect as a PostgreSQL role that isn't a superuser and owns only that database. The command loads the backup and checks it against what the backup recorded, without changing anything else. Running `silo backup` with no arguments lists every option.

### Restore a built-in backup into a separate database

To look at a backup without touching the live server, restore it into a new, empty database and an empty folder or bucket prefix:

```sh
silo backup restore --from <backup> --into <database URL> --blobs-into <folder or s3:// address>
```

`--database-only` skips the files instead. Leave the password out of the database URL, because other accounts on the host can read a running command's arguments. Set `PGPASSWORD` instead.

The restored database keeps the original server's identity, and its nightly backups stay on. The command clears its backup destination, so a server started on it backs up to its own storage. Before you start Silo on it, point `DATABASE_URL` and the artwork storage at the new database and folder, not the original server's, or its backups could delete the original server's copies. On the same host as the live server, also give it its own `COMPOSE_PROJECT_NAME`, `SILO_DATA_ROOT`, and ports, as in step 2 of [Test a restore](#test-a-restore).

The command removes the restored database's notification destinations and API keys, and clears and turns off its connections to outside services, unless it prints that it skipped that step because the backup is from an older version of Silo. In that case, block outgoing traffic from the new server before you start it, as in step 4 of [Test a restore](#test-a-restore), then turn those connections off in its admin pages. Start Silo on it only after the command succeeds. If it fails, empty that database and the folder or bucket prefix, then run the command again.

## Before an update

A database migration can't be undone by switching back to the old image. Silo [backs up the database](/docs/updates#the-backup-before-an-update) before it migrates, but that backup stays wherever your backups are kept and holds only the database. Take your own backup before every update and follow the [update guide](/docs/updates).
