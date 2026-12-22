---
slug: docs/direct-connections
keywords: ["UDP 8094", "port 8094", "peer to peer", "P2P", "NAT traversal", "CGNAT", "bypass reverse proxy", "hide my home IP"]
questions: ["Why is Silo listening on UDP port 8094?", "Can video skip my reverse proxy?", "Is my phone streaming straight from my server?", "How do I stop Silo sharing my public IP address?", "Do I need to forward a port for the apps?"]
title: Direct connections
description: Let the Silo apps stream video straight from your server without going through your reverse proxy, check that it works, or turn it off.
---

The Silo apps on Apple and Android devices can stream video straight from your server over UDP instead of through your reverse proxy or tunnel. This can keep video playing smoothly over long distances or on connections that lose packets.

Direct connections are on by default, and viewers have nothing to set up. When a device can't connect directly, its video plays through your server's usual address.

Direct connections share your server's public IP address with those apps. If you use a proxy or tunnel to keep it private, read [What direct connections share](#what-direct-connections-share) or [turn them off](#turn-direct-connections-off).

## What uses a direct connection

Movies and episodes that your main server sends to the Silo apps can use a direct connection, including video the server converts. These don't use one:

- Signing in, browsing, artwork, and downloads.
- Audiobooks, [Watch Party](/docs/watch-together), and video sent to another screen with AirPlay or casting.
- Video sent by a [proxy node](/docs/transcode-nodes). To send it from the main server instead, choose the **Central egress** [routing preset](/docs/transcode-nodes#route-playback-to-nodes).
- The web app, the Roku app, and [Jellyfin-compatible apps](/docs/jellyfin-apps).

At home, the apps use your server's [local address](/docs/reverse-proxy#other-addresses-clients-use) when they can, so video doesn't need a direct connection there.

## Let devices connect

1. Give your server an [HTTPS address](/docs/reverse-proxy) with a certificate devices trust, through a reverse proxy or a tunnel, and have people sign in to the app with it. The app sets up each direct connection through that address, so keep the proxy or tunnel running.
2. Publish UDP port `8094` from the container. To use another port, first set it in `.env`, as in [Direct connection port](/docs/docker#direct-connection-port), and use it in the next two steps. If your Compose file doesn't have this line under `ports` in the `silo` service, add it:

   ```yaml
   - "${SILO_NET_DIRECT_UDP_PORT:-8094}:${SILO_NET_DIRECT_UDP_PORT:-8094}/udp"
   ```

   After changing either file, run `docker compose up -d`.
3. Allow UDP port `8094` through the host's firewall, if it has one.
4. On your router, forward UDP port `8094` to the same port on the Silo host. Silo also asks the router to do this by itself, but from Docker's default network the request usually doesn't reach it. If you can't forward ports, skip this step: some devices can still connect directly.

## Check that it works

1. In the web app, open **Admin > Server > Network Access**. Under **Direct connections**, if **Enable direct connections** is off, turn it on and save. Then wait until **Direct connections** at the top of the section shows **On**. For about 90 seconds after Silo starts, it can show **Waiting to become the direct connection host**.
2. On a phone, turn Wi-Fi off and play a video in the Silo app.
3. Back in the web app, look for the phone under **Connected devices**, with its account and address.

**Reachability** shows **On** once a device outside your network has connected directly in the last 7 days. It starts over when Silo restarts, so **Unknown** doesn't mean something is wrong.

To see which way a video is playing, look for **Connection path** in the app's player:

| Device | Where to look |
| --- | --- |
| iPhone and iPad | Player settings, then **Technical details** under **Playback stats** |
| Mac | The info button in the player controls, or `⌘I` |
| Apple TV | **Stats** under **Playback** in the player's panel |
| Android phone and tablet | Player settings, then **Playback stats** under **Advanced** |
| Android TV | **Stats** under **Playback** in the player's panel |

**Direct** is a direct connection, **Local** is your home network, and **Regular** is the usual route, through your server's address or a proxy node.

## If devices don't connect directly

Open **Admin > Server > Network Access** and select **Run check** under **Direct connections**. If **Direct connections** at the top of the section doesn't show **On**, the reason is below it:

- **Could not open the UDP port** means something else is using the port. [Choose another one](/docs/docker#direct-connection-port).
- **More than one API server is running** means new devices can't connect directly. Direct connections work with one API server.

If it shows **On** but **Connection path** in the app shows **Regular**, check that:

- Your router forwards UDP, not TCP, to the Silo host's local address.
- The host's firewall allows the port, and you recreated the container after adding its line to the Compose file.
- The app signed in with your `https://` address.

Two rows under **Network** describe your router. Neither one tests a forward you added yourself:

- **Port mapping** shows **No router found** or **Router does not support port mapping** when Silo couldn't ask your router to forward the port. This is normal with Docker's default network. Forward the port yourself.
- **NAT mapping** shows **Public address varies by destination** when your router or internet provider makes direct connections harder. Forward the port yourself. Behind carrier-grade NAT, where you can't, some devices may never connect directly.

If all of that is right, the app may have chosen the usual route. With [**Automatic speed tests**](/docs/playback#limit-connection-speed-tests) on, the app compares the two on Wi-Fi or a wired network outside your home, unless it's metered. When the direct connection is slow and the usual route is much faster, the app uses the usual route on that network for up to a day. To compare them again, stop playback and select [**Test speed**](/docs/preferences#test-your-connection-speed) in the app's **Settings > Playback**. Speed tests aren't available on mobile data.

When a device can't connect directly, a video can take several seconds longer to start after you open the app or change networks. If none of your devices can connect this way, [turn direct connections off](#turn-direct-connections-off).

## Announce another address or port

Silo finds your server's addresses itself and lists them under **Addresses this server offers devices**. If your router forwards a different outside port, or devices reach the server at an address that isn't listed, add it:

1. In **Admin > Server > Network Access**, open **Advanced** under **Direct connections**.
2. Under **Announced endpoints**, select **Add address**. Enter the IP address or DNS name with the outside port, for example `home.example.com:51820`.
3. Save. The change applies without a restart.

A DNS name must point to your router or server itself. A proxied name or a tunnel, such as Cloudflare's, doesn't work here.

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
