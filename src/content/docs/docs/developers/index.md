---
slug: docs/developers
keywords: ["source code", "open source", "GitHub repo", "contribute code", "developer docs"]
questions: ["Where do I start building an integration?", "Where is the source code for Silo?", "Which GitHub repo has the Android app code?"]
title: Build with Silo
description: Start an API integration, build a plugin, or find the code repository for your change.
---

- [Use the API](/docs/api) to open your server's API reference and
  make a first request.
- [Build a plugin](/docs/build-a-plugin) to add a capability to the server.

To connect an existing player instead, see
[Jellyfin apps](/docs/jellyfin-apps) or
[Audiobookshelf-compatible apps (Beta)](/docs/audiobookshelf).

## Repositories

| Change | Repository |
| --- | --- |
| Backend, web app, native API, and compatibility endpoints | [silo-server](https://github.com/Silo-Server/silo-server) |
| Plugin contract and examples | [silo-plugin-sdk](https://github.com/Silo-Server/silo-plugin-sdk) |
| First-party plugin catalog | [silo-plugins](https://github.com/Silo-Server/silo-plugins) |
| Approved community plugin catalog | [Silo-Community/silo-plugins](https://github.com/Silo-Community/silo-plugins) |
| iPhone, iPad, and Apple TV apps | [silo-apple](https://github.com/Silo-Server/silo-apple) |
| Android phone, tablet, and TV apps | [silo-android](https://github.com/Silo-Server/silo-android) |
| Roku app | [silo-roku](https://github.com/Silo-Server/silo-roku) |
| This website and manual | [siloserver.org](https://github.com/Silo-Server/siloserver.org) |

Each repository's README and contribution guide has its build and test
steps. A plugin's code lives in its own repository, separate from the
catalogs. To suggest a change to a guide without building anything, see
[Improve these docs](/docs/improve-the-docs).
