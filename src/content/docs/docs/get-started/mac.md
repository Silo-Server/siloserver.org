---
slug: docs/mac
keywords: ["Mac mini", "MacBook", "iMac", "M1", "M4", "Docker for Mac", "media engine", "LaunchAgent", "Sequoia", "Apple silicon transcoding"]
questions: ["Can I host my media server on a Mac mini?", "Can my Mac convert video for a Linux server?", "Why does Silo in Docker on my Mac convert on the CPU?", "Do I need Homebrew for a Mac transcode node?", "What does mounts denied for /opt/silo mean?"]
title: Run Silo Server on a Mac
description: Run Silo Server in Docker Desktop on a Mac, or add an Apple Silicon Mac as a transcode node for hardware video conversion.
---

Run Silo Server on a Mac in Docker Desktop, with the install guide's Compose file and a few Mac values. To convert video with the Mac's own hardware, add a transcode node that runs on the Mac outside Docker. If Silo already runs on another machine, [add the Mac](#add-a-mac) as a transcode node for it.

## Install the server

Follow [Install Silo Server](/docs/install) with these changes:

- In [step 1](/docs/install#1-install-docker-and-docker-compose), install [Docker Desktop](https://docs.docker.com/desktop/setup/install/mac-install/) instead of Docker Engine. It includes Docker Compose.
- In [step 3](/docs/install#3-fill-in-env), generate `SECRET_KEY` and set `TZ` as the guide says, and use these Mac values for the other four lines of `.env`:

  ```dotenv
  MEDIA_ROOT=/Volumes/Media
  SILO_DATA_ROOT=/Users/you/silo-data
  PUID=501
  PGID=20
  ```

  `MEDIA_ROOT` is your media folder; an external drive appears under `/Volumes`. Put `SILO_DATA_ROOT` in your home folder, with your account name in place of `you`. Docker Desktop shares your home folder by default but not the guide's `/opt/silo`: with that path, Silo doesn't start and Docker reports `mounts denied: The path /opt/silo/config is not shared from the host and is not known to Docker.` Set `PUID` and `PGID` to what `id -u` and `id -g` print, usually 501 and 20.
- In [step 4](/docs/install#4-start-silo), if your media is on an external drive, macOS asks whether Terminal, or whichever app you run `docker compose` from, can access files on a removable volume. Allow it. Until you do, the container hangs while it starts.

## Convert video with the Mac's hardware

This needs an Apple Silicon Mac running macOS 15 or later and a macOS account that stays signed in. Run a transcode node on the Mac itself, outside Docker, to convert video with VideoToolbox, the Mac's video hardware. Docker on a Mac runs Linux in a virtual machine that can't use VideoToolbox, so Silo in Docker converts video on the CPU.

On a Mac without a display, such as a Mac mini, turn on automatic login and keep the Mac from sleeping, for example with **Prevent automatic sleeping when the display is off** in **System Settings > Energy**. The node keeps the Mac awake while it converts video, but a Mac that sleeps while idle is offline to Silo until it wakes.

### Add a Mac

1. In the web app, open **Admin > Playback > Nodes** and select **Add a Mac** under **Transcode Nodes**. If **Add a Mac** doesn't appear, [update Silo](/docs/updates) to a current official server image.
2. Enter a **Name** (it starts as `Mac`).
3. Under **How the server and the Mac reach each other**, choose **Local network** (also for Docker Desktop on the same Mac), **Tailscale**, or **Custom addresses**. For **Tailscale**, the Mac and the server's machine must be on the same tailnet, with Tailscale running on that machine itself, not only in the [Tailscale plugin](/docs/tailscale).
4. Check that **Address the Mac uses for this server** is an address the Mac can reach, such as `http://localhost:8090` for Docker Desktop on the same Mac or `http://192.168.1.10:8090` for a server on another machine, and change it if not. With **Custom addresses**, also enter **Address the server uses for the Mac**, such as `http://mac-mini.example:8100`. If another program on the Mac uses port `8100`, the node listens on another port and the server can't reach it there.
5. Select **Create pairing**. If it's disabled with `Couldn’t load this server’s addresses, so a pairing can’t be created yet.`, wait until the server is ready and select **Retry** first.
6. Finish setup on the Mac from either tab. Each pairing is for one Mac and expires after an hour; select **Cancel pairing** if you want to stop before it finishes.
   - On the **Silo Node app** tab (the default), select **Download Silo Node**, or download it on the Mac from [GitHub Releases](https://github.com/Silo-Server/silo-node-mac/releases/latest). Open the `.dmg`, drag **Silo Node** to **Applications**, and open it. Select **Copy** in Silo, select **Paste** in Silo Node, then select the button naming your server, such as **Add This Mac to 192.168.1.10**, and confirm with **Install and Run**. Silo Node installs only node software signed by Silo, so for a server built from source or a fork, use the **Terminal** tab.
   - On the **Terminal** tab, copy the command with **Copy**, open Terminal on the Mac, paste it, and press Return. Don't run it with `sudo`: the installer refuses to run as root. The command downloads the node binary from your server, verifies its checksum, and installs it.
7. When the dialog shows your node is ready (for example, **Mac is ready and converts video with VideoToolbox.**), select **Done**.

The installer downloads Silo FFmpeg beside the node, so you don't need Homebrew. If that download fails, for example because the Mac can't reach GitHub, the installer uses Homebrew's `ffmpeg-full` instead if it's installed. Without it, setup stops; try again once the Mac can reach GitHub, or after `brew install ffmpeg-full`. The installer sets up the node for your macOS account so it starts each time you log in, and writes its log to `~/Library/Logs/Silo/node.log`.

Silo checks that it can reach the Mac and that VideoToolbox passes, then enables the node with **Hardware Acceleration** set to **VideoToolbox**. If a check fails, for example because the Mac's firewall blocks incoming connections, **Add a Mac** explains why and the Mac keeps retrying until the pairing expires. If the Mac already runs a working Silo node, the installer stops instead of overwriting it and tells you to remove that node first.

The Silo Node menu bar app shows active conversions, the node's CPU and memory use, and shared folder status. Its menu lets you **Open Nodes in Silo**, **Show Node Log**, **Restart Node**, **Remove Node from This Mac…**, or turn on **Open at Login**. **Quit Silo Node** closes only the menu bar item; the node keeps running and starts at login either way.

Paired Mac nodes start with **Source access** set to **Through the API servers**, so the node reads your media through the server and needs no access to your library folder. If the Mac mounts your media directly, such as an SMB share under `/Volumes`, edit the node to switch **Source access** to **Library mount on the node** and map the folders as in [Choose a node's source access](/docs/transcode-nodes#choose-a-nodes-source-access).

### Set up the node by hand

To add the node without a pairing, for example from a script:

1. Open **Admin > Playback > Nodes** and select **Add Transcode**.
2. Enter a **Name**, such as `Mac`.
3. Enter `http://host.docker.internal:8100` as the **URL** if Silo runs in Docker Desktop on the same Mac, or the Mac's address and port `8100` if the server runs on another machine.
4. Set **Source access** to **Through the API servers** (or keep **Library mount on the node** and map the folders) and select **Save**.
5. Select **Issue key**, copy the **Node key** with the button beside it, and select **I saved the key**. The key isn't shown again, and the installer doesn't use **Server address for the node** or **Node settings** from this dialog. If you selected **Not now**, select **Issue key** under the node's address.
6. While Silo is running, copy the node program out of the server's container and install it on the Mac, without `sudo`. With Silo in Docker Desktop on the same Mac, run these from the folder with your Compose file:

   ```sh
   docker compose cp silo:/usr/share/silo/nodes/silo-darwin-arm64 ./silo
   ./silo node install --server http://localhost:8090
   ```

   For a server on another machine, run the `docker compose cp` command there, copy `./silo` to the Mac, for example with `scp`, and run the install command on the Mac with the server's address, such as `--server http://192.168.1.10:8090`. Use the `PORT` from your `.env` if you changed it. When the installer asks for the node key, paste it and press Return; the key doesn't appear as you paste it.

If Silo isn't ready yet, for example while it starts after an update, the installer stops without changing anything; run it again once Silo is up. If another program already uses port `8100`, choose a free port with `--port`, such as `--port 8101`, and change the node's **URL** to match.

If the node isn't ready within a minute, the installer restores the previous node, or removes the new one on a first install, and prints the end of the log. Check the key, the `--server` address, and that the Mac's clock is within 30 seconds of the server's.

A manually added node inherits **Hardware acceleration** from **Admin > Playback > Settings**. With **Auto** (the default), the node finds VideoToolbox by itself. If you've set it to another option for your other machines, select the pencil icon in the Mac node's header, set **Hardware Acceleration** to **VideoToolbox**, and select **Save**. New conversions use it within a minute; to update **Acceleration** right away, wait until the node is idle and select the re-probe button just before the pencil.

### Check the node

In **Admin > Playback > Nodes**, check that the node shows **Healthy**. Its **Acceleration** block shows **VIDEOTOOLBOX** in green once FFmpeg's hardware check passes; hold the pointer over it to see the result. Silo checks nodes every 30 seconds; use the refresh button in the node's header to check it now. Its **Load** block shows **No resource sample**, because nodes report CPU and memory to Silo only on Linux. The Silo Node menu bar app still shows CPU and memory on the Mac itself.

The default [**Routing preset**](/docs/transcode-nodes#route-playback-to-nodes), **Silo Defaults**, sends conversions to the node and uses the server only when the node can't take a stream. To test it, play a video in the web app, select **Playback settings** in the player, and under **Streaming quality**, choose an option below the video's own resolution. While it plays, the **Transcodes** count in the node's **Capacity** block goes up.

## Update the node

After you [update Silo](/docs/updates), update the Mac node so it matches the server's build:

- If Silo runs in Docker Desktop on the same Mac, copy the node binary out of the container and run the installer with no options from the folder with your Compose file:

  ```sh
  docker compose cp silo:/usr/share/silo/nodes/silo-darwin-arm64 ./silo
  ./silo node install
  ```

- If Silo runs on another machine, run `docker compose cp silo:/usr/share/silo/nodes/silo-darwin-arm64 ./silo` on the server, copy `./silo` to the Mac (for example with `scp`), and run `./silo node install` from that folder. You can also remove the node from the Mac and from **Admin > Playback > Nodes** and pair it again with **Add a Mac**, though re-pairing creates a new node entry and resets custom settings such as **Source access** and **Library folders on this node**.

Running `./silo node install` keeps the node's server address, key, port, and any other variables in `node.env`, downloads the matching Silo FFmpeg release if it changed, and replaces the running node. If the node is converting video, it waits for those streams to finish first, for up to 10 minutes by default.

## Remove the node

In the Silo Node menu bar app, select **Remove Node from This Mac…** and confirm with **Remove**. Or run this in Terminal:

```sh
"$HOME/Library/Application Support/Silo/node/silo" node uninstall
```

Both stop the node and remove its files from the Mac while keeping `~/Library/Logs/Silo/node.log`. Then select the trash button in the node's header in **Admin > Playback > Nodes** and confirm with **Delete**, so the node isn't left listed as **Unhealthy**.
