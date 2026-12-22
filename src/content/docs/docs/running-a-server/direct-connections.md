---
slug: docs/direct-connections
keywords: ["UDP 8094", "port 8094", "peer to peer", "P2P", "NAT traversal", "bypass reverse proxy", "hide my home IP"]
questions: ["Why is Silo listening on UDP port 8094?", "Can video skip my reverse proxy?", "Is my phone streaming straight from my server?", "How do I stop Silo sharing my public IP address?", "Do I need to forward a port for the apps?"]
title: Direct connections
description: Let the Silo apps stream video straight from your server without going through your reverse proxy, check that it works, or turn it off.
---

The Silo apps on Apple and Android devices can stream video straight from your server over UDP instead of through your reverse proxy or tunnel. Away from home, this can keep video playing smoothly on a connection that is long or loses packets.

Direct connections are on by default, and viewers have nothing to set up. When a device can't connect directly, its video plays through your server's usual address.

## What uses a direct connection

Movies and episodes that your main server sends to the Silo apps can use a direct connection, including video the server converts. These don't use one:

- Signing in, browsing, artwork, and downloads.
- Audiobooks, [Watch Party](/docs/watch-together), and video sent to another screen with AirPlay or casting.
- Video sent by a [proxy node](/docs/transcode-nodes). To send it from the main server instead, choose the **Central egress** [routing preset](/docs/transcode-nodes#route-playback-to-nodes).
- The web app, the Roku app, and [Jellyfin-compatible apps](/docs/jellyfin-apps).

At home, the apps use your server's [local address](/docs/reverse-proxy#other-addresses-clients-use) when they can, so video doesn't need a direct connection there.

## Let devices connect

1. Give your server an [HTTPS address](/docs/reverse-proxy) with a certificate devices trust, and have people sign in to the app with it. The app sets up each direct connection through that address, so keep your reverse proxy running.
2. Publish UDP port `8094` from the container. If your Compose file doesn't have this line under `ports` in the `silo` service, add it and run `docker compose up -d`:

   ```yaml
   - "${SILO_NET_DIRECT_UDP_PORT:-8094}:${SILO_NET_DIRECT_UDP_PORT:-8094}/udp"
   ```

   To use another port, see [Direct connection port](/docs/docker#direct-connection-port).
3. Allow UDP port `8094` through the host's firewall, if it has one.
4. On your router, forward UDP port `8094` to the same port on the Silo host. Silo also asks the router to do this by itself, and devices can sometimes connect without it, but a forward you add yourself is the most reliable.

## Check that it works

Play a video in the app on a phone with Wi-Fi off, then open **Admin > Server > Network Access** in the web app. Under **Direct connections**:

- **Direct connections** shows **On** when the server is ready for devices.
- **Connected devices** lists the phone, with its account and address.
- **Reachability** shows **On** once a device outside your network has connected directly in the last 7 days. It starts over when Silo restarts, so **Unknown** doesn't mean something is wrong.

To see which way a video is playing, look for **Connection path** in the app's player:

| Device | Where to look |
| --- | --- |
| iPhone and iPad | Player settings, then **Technical details** under **Playback stats** |
| Mac | **Playback Info** in the player controls |
| Apple TV | **Stats** under **Playback** in the player's panel |
| Android phone and tablet | Player settings, then **Playback stats** under **Advanced** |
| Android TV | **Stats** under **Playback** in the player's panel |

**Direct** is a direct connection, **Local** is your home network, and **Regular** is the usual route, through your server's address or a proxy node.

## If devices don't connect directly

Select **Run check** under **Direct connections**, then look for these:

- **Waiting to become the direct connection host** is normal for about 90 seconds after Silo starts. Video uses the usual address until then.
- **Could not open the UDP port** means something else is using the port. [Choose another one](/docs/docker#direct-connection-port).
- **More than one API server is running** means new devices can't connect directly. Direct connections work with one API server.
- **No router found** or **Router does not support port mapping**, beside **Port mapping**, means Silo couldn't ask your router to forward the port. Forward it yourself.
- **Public address varies by destination**, beside **NAT mapping**, means your router or internet provider makes direct connections harder. Forward the port yourself. Behind carrier-grade NAT, where you can't, some devices may never connect directly.

If the server looks ready but **Connection path** still shows **Regular**, the app may have chosen it. On Wi-Fi or a wired network outside your home, unless it's metered, the app compares the two with a short speed test. When the direct connection is slow and the usual route is much faster, the app uses the usual route on that network for up to a day. To compare them again, stop playback and select [**Test speed**](/docs/preferences#test-your-connection-speed) in the app's **Settings > Playback**. Speed tests aren't available on mobile data.

When a device can't connect directly, the first video after opening the app can take a few seconds longer to start. If none of your devices can connect this way, [turn direct connections off](#turn-direct-connections-off).

## Announce another address or port

Silo finds your server's addresses itself and lists them under **Addresses this server offers devices**. If your router forwards a different outside port, or devices reach the server at an address that isn't listed, add it:

1. In **Admin > Server > Network Access**, open **Advanced** under **Direct connections**.
2. Under **Announced endpoints**, select **Add address**. Enter the IP address or DNS name with the outside port, for example `home.example.com:51820`.
3. Save. The change applies without a restart.

A DNS name must point to your router or server itself. A name that goes through a CDN or tunnel, such as Cloudflare's, doesn't work here.

## What direct connections share

Video is encrypted, and it goes only between the device and your server, never through a relay. To make that possible:

- Apple and Android apps signed in to your server get its public and local IP addresses, even if a reverse proxy or tunnel normally hides them.
- Silo and the apps ask [public STUN servers](/docs/privacy#services-the-server-contacts) for their own public addresses. To use others, change **STUN servers** under **Advanced**.
- Silo asks your router to forward the port using UPnP, NAT-PMP, or PCP. To stop only this, turn off **Port mapping** under **Advanced**.

## Turn direct connections off

If you don't want to share your server's address, turn direct connections off:

1. Open **Admin > Server > Network Access**.
2. Under **Direct connections**, turn off **Enable direct connections**.
3. Save.

The change applies without a restart and stays off after updates. Video then plays through your server's usual address. Remove the port forward if you added one to your router.
