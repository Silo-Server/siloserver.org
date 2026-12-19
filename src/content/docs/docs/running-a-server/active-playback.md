---
slug: docs/active-playback
keywords: ["who is watching", "now playing", "kick someone off", "stop someone's stream", "end a stream", "live sessions", "playback errors", "buffering report", "which device buffers"]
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

To see whose playback failed or kept stalling after it's over, open **Admin > Insights** in the web app, choose the **Problems** tab, and pick a time range. A session shows once it has ended, in the range that holds its start. The cards at the top count:

- **Problems**: failed starts and heavy buffering together.
- **Failed starts**: sessions that never showed a picture because the player reported an error or the server ended them, plus starts the server refused because something went wrong on its side.
- **Heavy buffering**: sessions that played for at least 30 seconds and stalled for at least 10 seconds in total, and for at least a tenth of the time.
- **Ended before picture**: sessions that stopped before a picture with no error reported. These aren't counted as problems.
- **Not supported**: starts refused because the app or file can't play that way, such as **HLS not supported by client**, with the apps each reason affected. These aren't counted as problems either.

Only sessions from apps that send playback reports can count as failed starts or heavy buffering, and Jellyfin players don't send them. The line under the cards says how many sessions sent no reports and the date reports start from. Silo records reports from the update that added this tab.

To see where problems cluster, choose **Group by** and pick **Client**, **Platform**, **Device**, **Play method**, or **Conversion reason**. Select a row's name to filter the tab to it. The **All methods** and **All reasons** menus at the top filter the same way.

**Recent problems** lists the newest sessions with what went wrong, such as a player error or how long playback stalled. Select a row to open that session's details.

**Refused starts** lists starts the server turned down, with the reason, its kind, how many times it happened, and who tried. A **Policy** refusal comes from a limit or setting you chose, such as **Stream limit reached**, and isn't counted as a problem. Refused starts are kept for 90 days.

## Send a command

Open the **⋯** menu on the session's card or row. **Stop** and **Terminate** are always there. When **Remote control** in the session's details shows **Available**, the menu also has **Message…** and either **Pause** or **Resume**, depending on whether the stream is playing.

If the player doesn't respond to **Pause**, **Resume**, or **Stop** within a few seconds, Silo ends the session. Don't use them to test whether a player is reachable.

A message never ends the session, so send one to check instead. Choose **Message…**, type a short message, and select **Send Message**. It shows on the viewer's screen for a few seconds. If the player doesn't confirm it, the web app warns that it may show up late or not at all.

**Stop** ends the current playback. **Terminate** also revokes that playback session and tries to stop the player. A disconnected player may stop only when it next contacts the server.

To find out whether a command worked, watch the session or ask the viewer. A pause or resume shows on the session right away. The playback position moves only when the player reports its progress, about every 10 seconds.

These actions don't sign the account out. See [account management](/docs/manage-accounts) to change access.
