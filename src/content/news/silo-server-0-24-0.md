---
title: "Silo server v0.24.0 and versioned releases"
description: "Silo server now publishes versioned releases starting with v0.24.0, with image tags that let you choose how often your server updates."
date: 2026-12-30
category: Release
---

Silo is a self-hosted media server for movies and series. On December 29, we published `v0.24.0`, our first versioned release. Until then, every change on `main` went straight to `latest` (more than 2,100 since November 1, 2026) with no release notes. The server could report only a build number and commit, so an admin, a bug report, or a Compose file couldn't name a version. Now you can update on your own schedule, name the version you run, and read what changed before pulling a new image.

## How releases work

Every Sunday at 15:00 UTC, we publish the next minor version, such as `0.25.0`, skipping weeks with nothing merged. On other days, a patch release such as `0.24.1` goes out when enough has landed and none of it looks risky. Each release comes from the newest `main` build that passed its automated tests.

Before 1.0, a minor release can include breaking changes. Weekly releases publish automatically on the [releases page](https://github.com/Silo-Server/silo-server/releases), and maintainers sometimes add upgrade guidance to the notes afterwards, so pin a version if you want time to check first. After 1.0.0, the schedule changes while the tags keep the same meaning.

To see what your server is running, check **Build** at the bottom of the admin sidebar. Releases show the build number and version (`4023 · 0.24.0`), while other builds show the start of the commit (`4023 · 582e6713`). See [Check which version you're running](/docs/updates#check-which-version-youre-running) to read the exact tag from Docker.

## Choosing an image tag

Silo doesn't update itself. Even on `latest`, you move to a new release only when you pull the image and recreate the container.

| Tag | What you get |
| --- | --- |
| `latest` | The newest release |
| `0.24.0` | That release only; never moves |
| `0.24` | The newest release in the 0.24 line, such as `0.24.1` once it's out |
| `dev` | Every build from `main` that passed its automated tests, as `latest` used to be |

Stay on `latest` if you want releases without changing anything. Otherwise, set `SILO_OMNIBUS_IMAGE` in `.env` beside your Compose file.

To keep getting every change as it lands:

```dotenv
SILO_OMNIBUS_IMAGE=ghcr.io/silo-server/silo-server:dev
```

To pin one release and upgrade only when you decide:

```dotenv
SILO_OMNIBUS_IMAGE=ghcr.io/silo-server/silo-server:0.24.0
```

Setups running PostgreSQL and Redis in separate containers use `SILO_IMAGE` on the main server instead. [Proxy and transcode nodes](/docs/transcode-nodes#maintain-a-node) in Docker always use `SILO_OMNIBUS_IMAGE` in their own `.env`, set to the same image as the main server, even when the main server uses `SILO_IMAGE`. For a Mac node, see [Update the node](/docs/mac#update-the-node). With `docker run`, change the image tag at the end of the command instead of using `.env`. See [Image and tags](/docs/docker#image-and-tags) for the full tag list.

## Switching between releases and dev

Back up before moving from a release to `dev`. Moving forward is straightforward, but going back isn't always safe: until a release includes your `dev` build, `latest` is older than what you're running. If you start an older image on a database a newer build has changed, Silo starts without a warning, and parts of the server can then fail. Follow [Switch between releases and dev builds](/docs/updates#switch-between-releases-and-dev-builds) to return safely; if you can't wait for a release that includes your build, restoring that backup is the only way back.

## Before you upgrade

Take a [backup](/docs/backup-restore) with the database, your configuration, `SECRET_KEY`, and Silo's data directories (artwork, plugins, uploaded posters), verify it restores, and record the image tag you're running. Silo has no supported in-place database downgrade, so going back means restoring that backup with the earlier image, losing changes made since.

Even if you kept `latest` up to date (you already have most of these changes), read the [v0.24.0 release notes](https://github.com/Silo-Server/silo-server/releases/tag/v0.24.0) before upgrading, especially if:

- You run proxy or transcode nodes: they need a specific upgrade order, and proxies need a node key.
- You use scripts or integrations: main API `/api/v1` routes are retired in favor of `/api/v2`. `GET /api/v1/health` and `GET /api/v1/ready` still work, so existing health checks don't need changing.
- Your server must stay behind a proxy: Silo Direct connections and port mapping (still being tested) now start enabled on new servers and servers with no saved choice; explicit off choices stay off.
- You paused notification processing: that switch is gone, so notifications can start sending again.
- You use a SQLite user store (most servers use PostgreSQL): Silo can skip its pre-upgrade copy, so back up that file yourself.
- You haven't updated in a while.

The [update guide](/docs/updates) has the full [pre-update checklist](/docs/updates#before-you-update) and Compose commands.

## What's in v0.24.0

Most of what's in `v0.24.0` had already reached `latest`. For newcomers or anyone catching up, the release includes:

- Movies, series, and mixed libraries with TMDB metadata, local NFO and artwork support, and customizable Home rows.
- Hardware transcoding with HDR tone mapping, transcode nodes on extra machines, skip markers, and offline downloads on Apple and Android phones and tablets (off by default).
- Multiple profiles per login with separate progress and watchlists, nightly backups locally or to encrypted S3, watch-history import from Plex, Jellyfin, or Emby, and a Jellyfin-compatible API.

A few newer features are in the release but still being tested, so expect bugs: Watch Party on the web, Silo Direct connections for compatible native apps (on by default), Silo Live for scheduled library channels, tuners, and playlists (off by default, with no DVR), and separate audiobook, ebook, and manga libraries with an Audiobookshelf-compatible API.

See the [v0.24.0 release notes](https://github.com/Silo-Server/silo-server/releases/tag/v0.24.0) for the full list. New to Silo? Start with [Install Silo Server](/docs/install), and report any problems on [GitHub issues](https://github.com/Silo-Server/silo-server/issues). Thank you to everyone who has contributed code, reported issues, or shared ideas to get Silo this far.
