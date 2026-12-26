---
slug: docs/live-tv
keywords: ["TV guide", "what's on", "channel surfing", "zap", "EPG", "rewind live"]
questions: ["How do I see what's on right now?", "Why don't I see Live in the menu?", "Can I pause or rewind a channel?", "How do I hide a collection from my guide?", "Can I record a show?"]
title: Live channels and the guide
description: Browse the channel guide, tune in, and pause or rewind a channel.
---

**Live** shows the channels the person who runs your server has set up. Some
play movies and episodes from your library on a schedule. Others come from a
TV tuner or a channel playlist. If you run the server, start with
[Set up Live TV](/docs/live-tv-setup).

| App | Where to find Live |
| --- | --- |
| Web | **Live** in the sidebar |
| iPhone, iPad, and Apple TV | The **Live** tab, from version 1.3.0 |
| Mac | **Live** in the sidebar, from version 1.3.0. It has only the channels that play your library. |

Version 1.3.0 of the Apple apps is in the
[TestFlight beta](/docs/choose-an-app#testflight-beta), not on the App Store
yet. The Android and Roku apps don't have Live yet.

If your app has Live but it doesn't show, Live is turned off on the server or
your profile has no channels.

## Find something to watch

- **On Now** shows what each channel is playing.
- **Full Guide** in the web app, or **Guide** in the Apple apps, shows what's
  coming up.

![The Full Guide in the web app. Channels are listed down the side, programs run across by time, and a panel shows details of the selected program.](../../../../assets/docs/live-tv/web-guide.png)

In the web app, select a program that's on now, then **Watch** to open the
channel. Use **Search channels or shows** to find a channel by name or number,
or a show that's on in the next 24 hours.

To change the guide's time zone, select the time zone shown next to the date
and choose **Use this device's time zone** or another one.

On Apple TV, move through the guide with the remote and select a program that's
on now to watch it. While you watch with the controls hidden, press Up or Down
to change channels. Press Back to return to the guide while the channel keeps
playing in the corner.

![The Guide on Apple TV, with the selected program's details above the list of channels.](../../../../assets/docs/live-tv/apple-tv-guide.png)

## Filter and hide channels

In the web app:

- Select the star beside a channel to add it to **Favorites**, then choose
  **Favorites** above the guide to show only those channels.
- Choose **Collections and groups** to show one set of channels, such as
  sports. It's called **Collections** when there are no groups.
- Choose **Manage collections** and turn a collection off to hide its channels
  from your guide. Your favorite channels stay, and so do channels that are
  also in a collection you still show.

In the Apple apps, open a program's details to add its channel to
**Favorites**. Use the filter at the top, which starts on **All**, to show your
favorites or one set of channels.

## Pause, rewind, and return to live

On a channel from a tuner or playlist, you can pause and rewind for up to 30
minutes, unless your server uses a different limit. Select **Go to live** to
catch up. Child profiles and profiles with a rating limit, an advisory-age limit,
or hidden tags can't rewind these channels.

Channels that play your library run on a schedule for everyone, so you join a
movie or episode partway through. You can pause and rewind within that movie
or episode. To watch it on its own, select it in the guide and choose **Open
in library**.

Silo doesn't record live TV.

## If a channel doesn't play

- **No stream is free** means a stream limit was reached, or the server can't
  convert another channel right now. The text below it says which. If the
  tuner or playlist is full, pick a channel someone is already watching, since
  people on the same channel share one stream.
- **The live stream limit was reached** means someone who goes before you needed
  the stream. Try again later. The Apple apps say **The channel stopped**
  instead.
- **This channel cannot be played** means Silo can't play the channel's format,
  or converting video is turned off for you. Tell the person who runs your
  server.

If a channel keeps stopping to load, open **Settings > Playback** in the web,
iPhone, iPad, or Apple TV app and set **Live TV buffer** to **5 seconds extra**
or **10 seconds extra**. Channels then take longer to open.
