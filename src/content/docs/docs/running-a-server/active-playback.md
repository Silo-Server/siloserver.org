---
slug: docs/active-playback
keywords: ["who is watching", "now playing", "kick someone off", "stop someone's stream", "end a stream", "live sessions", "failed playback report", "buffering report", "which device buffers"]
questions: ["How can I see what people are watching right now?", "How do I stop a stream someone else is playing?", "Can I send a message to someone's screen?", "How do I tell if a stream is transcoding?", "Whose playback failed or buffered last week?"]
title: Monitor and control active playback
description: Inspect a stream, find playback that failed or buffered, send a supported playback command, or end a session.
---

Open **Admin > Insights** in the web app. It opens on the **Activity** tab, which lists current playback with the user, media, client, and serving node. Filter it to the person or device you are helping.

Choose **Cards** or **Table** at the top of the tab to change how streams are shown. The web app remembers your choice in that browser. Until you choose, the tab opens as cards when eight or fewer streams are playing, and as a table when more are.

## Inspect a stream

1. Open the session's details with the arrow on its card or row. In **Cards**, the details open in a side panel. In **Table**, the row expands.
2. Compare the source and delivered video, audio, and container information.
3. Check whether playback is direct or being transcoded. For buffering during conversion, continue with [playback configuration](/docs/playback).

When reporting a problem, note the app and device as well as the title: two devices can play the same file in different ways.

## Find failed starts and heavy buffering

To see whose playback failed or kept stalling, open **Admin > Insights** in the web app, choose the **Problems** tab, and pick a time range. A session appears once it has ended, counted by when it started. The cards at the top count:

- **Problems**: the **Failed starts** and **Heavy buffering** cards added together.
- **Failed starts**: sessions that ended without a picture after a player error or after the server stopped them, plus starts the server refused because of a fault of its own, such as **Transcode failed to start**.
- **Heavy buffering**: sessions that played for at least 30 seconds and spent at least 10 seconds, and at least a tenth of their time, stalled.
- **Ended before picture**: sessions that stopped before a picture with no error reported.
- **Not supported**: starts refused because the app or file can't play that way, such as **HLS not supported by client**, with the apps each reason came from.

**Ended before picture** and **Not supported** aren't counted in **Problems**.

Only sessions from apps that send playback reports can count as failed starts or heavy buffering, and Jellyfin players don't send them. The line under the cards says how many sessions sent no reports and the date reports start from. Sessions from before your server updated to a version with this tab have no reports, so they never count.

To see where problems cluster, choose **Group by** and pick **Client**, **Platform**, **Device**, **Play method**, or **Conversion reason**. Select a row's name to filter the whole tab to it. A client, platform, or device filter shows at the top with an **×** to clear it. A play method or conversion reason filter sets the **All methods** or **All reasons** menu there, which you can also choose from directly.

**Recent problems** lists the newest sessions that failed to start, buffered heavily, or ended before a picture, with what went wrong, such as a player error or how long playback stalled. Select a row to open that session's details.

**Refused starts** lists starts the server turned down, with the reason, its kind, how many times it happened, and who tried. **Fault** refusals count as failed starts. **Not supported** and **Policy** refusals don't. A **Policy** refusal comes from a limit or setting you chose, such as **Stream limit reached**. Refused starts are kept for 90 days.

## Send a command

Open the **⋯** menu on the session's card or row. **Stop** and **Terminate** are always there. When **Remote control** in the session's details shows **Available**, the menu also has **Message…** and either **Pause** or **Resume**, depending on whether the stream is playing.

If the player doesn't respond to **Pause**, **Resume**, or **Stop** within a few seconds, Silo ends the session. Don't use them to test whether a player is reachable.

A message never ends the session, so send one to check instead. Choose **Message…**, type a short message, and select **Send Message**. It shows on the viewer's screen for a few seconds. If the player doesn't confirm it, the web app warns that it may show up late or not at all.

**Stop** ends the current playback. **Terminate** also revokes that playback session and tries to stop the player. A disconnected player may stop only when it next contacts the server.

To find out whether a command worked, watch the session or ask the viewer. A pause or resume shows on the session right away. The playback position moves only when the player reports its progress, about every 10 seconds.

These actions don't sign the account out. See [account management](/docs/manage-accounts) to change access.
