---
slug: docs/notification-delivery
keywords: ["SMTP", "email not sending", "outgoing mail", "new episode alerts", "new movie alerts", "phone notifications", "notifications not working"]
questions: ["How do I get Silo to send emails?", "Why aren't push notifications working in my browser?", "How do I post new movies to a Discord channel?", "Why didn't anyone get told about new episodes?"]
title: Configure notification delivery
description: Set up email, browser or mobile push, and server-owned announcement channels.
---

Open **Admin > Integrations > Notifications** to choose how your server sends notifications. Each channel under **Delivery channels** has its own switch; select a channel's name to show its setup. People choose what they hear about and their personal channels in [their notification settings](/docs/notification-inbox).

On a new server, **In-app**, **Email**, **Web push**, **Silo Push Relay**, and **Server channels** are already on. **In-app** is each person's [notification inbox](/docs/notification-inbox#read-the-web-inbox). **Discord** and **Personal webhooks** stay off until you turn them on. Email still needs a [mail server](#set-up-email) before it can send anything.

## Set up email

To set up email from the [server's environment](/docs/configuration#server-settings-from-the-environment), set `SILO_SMTP_ENABLED=true`, `SILO_SMTP_HOST`, and `SILO_SMTP_FROM_ADDRESS` together along with any other `SILO_SMTP_*` variables you want. Those fields are then greyed out on **Admin > Integrations > Email**. Fill in any remaining fields your provider needs, save any changes, and send a test email in step 3.

1. Open **Admin > Integrations > Email** and turn on **Send email from this server**. It's off on a new server, and it covers every email Silo sends, including invitations and password resets.
2. Enter the **From address**, **From name**, **Mail server address**, **Port**, **Encryption**, and the sign-in details from your mail provider.
3. Save. Enter a recipient next to **Send test**, send a test email, and look for it in the inbox and spam folder.
4. For notification emails, open **Admin > Integrations > Notifications** and check that the **Email** channel is on. Its card shows **Mail server set up** once steps 1 to 3 are done.
5. Leave **Allow per-episode emails** on to let people choose an email for each episode, or turn it off to send only the daily summary. Set when the summary goes out with **Daily summary hour** under **Advanced** in the channel.
6. Save.

Emails link back to Silo through the **Public URL** in **Admin > Server > General**. Use an address recipients can open, not a Docker-only hostname.

## Browser push

Browser push needs an HTTPS address with a certificate the browser trusts. The beginner setup's `http://SERVER-IP:8090` address can't use it; plain HTTP works only on `localhost` for testing. The address doesn't have to be public: a trusted HTTPS address on your home network works. See the [HTTPS setup guide](/docs/reverse-proxy).

**Web push** is on by default. Each person then subscribes from their browser and allows its notifications. If the browser reports push as unsupported, check the address and certificate first.

## Mobile push

1. Check that the **Silo Push Relay** channel is on, and select its name to read its privacy disclosure.
2. To send to only Apple or only Android devices, open **Advanced** in the channel and turn off **Apple Push (APNs)** or **Android Push (FCM)**.
3. Save. Silo registers with the relay the first time it sends a push. Until then the channel shows **Registers on first send**, and afterwards **Registered**. To register straight away, choose **Register relay** under **Advanced**.
4. Each person allows notifications in the mobile app and in their device settings.

Your server sends the relay a push request with no content, and the relay delivers it through Apple or Google. The app then fetches the notification from your server. The relay never receives titles, message text, names, or your server URL, but it does see your server's IP address and delivery metadata.

If the channel shows **Re-registration required**, choose **Re-register relay** under **Advanced**. Clearing the relay credential stops mobile push until you register again.

## Discord direct messages

1. Turn on the **Discord** channel.
2. Open **Setup guide** in the channel and follow it to create a Discord application. In the redirect URL it shows, replace `<public URL>` with your **Public URL**, exactly as it's set.
3. Enter the **Client ID**, **Client secret**, and **Bot token**, choose **Save** below them, then choose **Test bot token**.
4. Choose **Invite bot to server** and add the bot to your Discord server. The bot can only message people who share a Discord server with it.
5. Save the page to keep the **Discord** channel on.

Each Silo account's primary profile then links a Discord account in **Settings > Notifications**. The linked account receives direct messages covering every profile on that Silo account; the primary profile manages the link and delivery frequency. **Allow per-episode DMs**, in the channel, is on by default. Turn it off to send only the daily summary.

Every Discord message Silo sends, including server channel posts, links only to TMDB, IMDb, or TVDB, never to your server. **Artwork**, under **Advanced** in the **Discord** channel, sets which pictures they all show. The default, **Provider images only**, keeps your server's address out of them. **Provider and server images** can use images from your server when the providers have none, which shows its address to everyone who sees the message.

## Personal webhooks

Turn on **Personal webhooks** only if you want people to add their own Discord or generic webhook destinations. A destination receives details of that person's notifications.

Under **Advanced** in the channel:

- **Webhooks per person** (10 by default) limits how many destinations each person can add.
- **Deliveries per person** (60 per minute by default) limits how many posts about new media each person's webhooks send. Posts over the limit are dropped, but those notifications still reach the inbox.
- **Allow webhooks to private addresses** lets webhooks reach LAN and localhost addresses. It's meant for development, so leave it off.

## Server channels

**Server channels** is on by default. Use **Add server channel** to post new media or request activity to a shared Discord channel or webhook. Enter a name and an HTTPS URL, choose its events, and choose **Create**. Use **Test** to send a sample post.

Server channels post every selected event, whatever each viewer's own preferences, so use them only where the whole audience should see the announcements.

Under **Advanced** in the channel, **Batch window** holds new media for 300 seconds by default, so a season that arrives together posts as one message. Turn on **Mention the requester on Discord**, which is off by default, to tag the person who asked for a title in request posts. Someone who hasn't linked Discord appears by their Silo username instead.

## Missing or delayed notifications

The first library scan adds existing media without notifying anyone about it. After that, Silo waits 30 seconds after a scan records a new episode, then starts notifying people. If it can't start within 72 hours of that scan, for example because the server stopped, Silo skips those notifications.

When Silo matches a file more than 14 days after it was added to a library, for example after you rename it, it doesn't announce the file as new. A request for that title still notifies the requester.

When several episodes of a series arrive together, each person hears only about their next one, on every channel they use. See [Choose what notifies you](/docs/notification-inbox#choose-what-notifies-you). Server channels still announce the new episodes, grouped by series.

When one person is missing notifications, check their notification preferences, channel subscriptions, and device permissions before changing server-wide settings.

Silo deletes read notifications from the inbox 90 days after they're read, and unread ones 180 days after they arrive.
