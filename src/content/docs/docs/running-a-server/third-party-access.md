---
slug: docs/third-party-access
keywords: ["Jellyfin client", "Jellyfin emulation", "Jellyfin API", "Jellyfin server address", "Jellyfin app can't connect", "media requests", "Jellyfin Web OOM"]
questions: ["Can I watch Silo through a Jellyfin app?", "Why does the connection info show 127.0.0.1:8096?", "Does Jellyseerr work with Silo?", "Which port do Jellyfin clients connect to?", "Why won't Findroid play or download anything?", "Why does the Jellyfin web player install run out of memory?"]
title: Enable third-party client access
description: Turn on Jellyfin compatibility and give other apps the correct server address.
---

Apps built for Jellyfin can connect to Silo on a separate port, 8096 in the default Docker setup. Jellyfin compatibility is on by default, but until you set an address people can reach, Silo's connection instructions show them `http://127.0.0.1:8096`. Audiobookshelf setup is in the [Beta section](/docs/audiobookshelf), including its profile-PIN warning.

## Jellyfin apps

### Set the address

1. Open **Admin > Integrations > Compatibility**.
2. Check that **Allow Jellyfin apps to connect** is on. Changing this switch needs a server restart.
3. In **Address Jellyfin apps should use**, enter the address people should type into their Jellyfin app, for example `http://192.168.1.20:8096` on your home network or `https://jellyfin.example.com` from outside it.
4. Save.
5. Connect one app with a regular account and try browsing and playback before sharing the address.

`localhost` or `127.0.0.1` on a phone, tablet, or TV refers to that device, not your server. If you changed the Docker port mappings, use your own port. The [Docker guide](/docs/docker) lists the default ports.

The **Jellyfin web player** controls install or remove the Jellyfin web player, which Jellyfin mobile and TV apps expect to find on the server. Save the compatibility settings first, then wait for the install to finish. Silo downloads the player and builds it on the server. The build needs about 4.5 GB of free memory on top of what Silo and the other services already use. It takes a few minutes on a fast server and longer on a slower one, and **Jellyfin web player** shows the installed version when it's done.

If an error above **Jellyfin web player** says `the system ran out of memory during the build`, free that much memory on the server. If Silo's container has a memory limit, raise it to leave that much room too. Then select **Install Web UI** again, or **Update Web UI** if that's the button shown. You can lower the limit after the install finishes, but updating the player later needs the same room.

### Access from outside your network

Give each service its own HTTPS address, for example separate hostnames for Silo and for Jellyfin apps, and point each one at the right port. See the [reverse proxy guide](/docs/reverse-proxy).

Test from outside your home network with the same address you give people. A working Silo web page doesn't mean the Jellyfin port is reachable.

### Accounts and profiles

Give people their Silo credentials and the [Jellyfin sign-in instructions](/docs/jellyfin-apps). Apps that offer Quick Connect sign in with a code the person approves on Silo's `/activate` page, where they choose the profile. Other apps sign in with a combined username and profile, and protected profiles use a combined password and PIN.

Apps differ in which Jellyfin features they use, so note the app and server versions when you report a problem.

### Let apps play without sign-in from the same address

Turn this on if people use Findroid. Findroid opens videos and downloads without signing in, so while this is off it can't play a file as it is or download it. Its player stays at 00:00 and shows no error.

1. Open **Admin > Integrations > Compatibility**.
2. In the **Jellyfin** group, expand **Advanced** and turn on **Allow playback without sign-in from the same IP address**. It's off by default.
3. Save. The change applies without a restart.

With this on, Silo plays a video for an app that didn't sign in when an app that did sign in, at the same network address, asked to play that file in the last two hours. While that play continues, the window stays open. Anyone who shares the address, such as people on the same home network, mobile carrier, or VPN, can then play that file too, so leave it off if nobody needs it.

Jellyfin for Android TV 0.19 and later plays with this off. Silo's own apps, the web app, and Jellyfin apps that sign in for every video don't use it.

Subtitles follow the same two-hour rule even with this setting off, and you can't turn that off. An app that didn't sign in can load a file's subtitles when an app that did sign in at the same address asked to play that file. With the setting off, it still can't play the video. Some Apple TV apps rely on this because they hand subtitles to the Apple TV's own player, which doesn't sign in. Anyone who shares the address can read those subtitles too.

## Seerr

Seerr (formerly Jellyseerr) connects to Silo as a Jellyfin server, but its setup can't finish with a Silo account, because Silo doesn't report any account as a Jellyfin administrator. If your Seerr already connects to Silo, people sign in to it with their Silo accounts, the same way they [sign in to Jellyfin apps with a profile](/docs/jellyfin-apps#sign-in-with-your-profile).

## Legacy Autoscan

An external Autoscan service connects through the Jellyfin port. New setups should use Silo's built-in [Autoscan sources](/docs/autoscan) instead.
