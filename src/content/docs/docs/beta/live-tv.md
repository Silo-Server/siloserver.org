---
slug: docs/live-tv
keywords: ["TV guide", "what's on", "channel surfing", "zap", "EPG", "rewind live"]
questions: ["How do I see what's on right now?", "Why don't I see Live in the menu?", "Can I pause or rewind a channel?", "How do I hide a collection from my guide?", "Can I record a show?"]
beta: true
title: Live channels and the guide (Beta)
description: Browse the channel guide, tune in, and pause or rewind a channel.
---

:::caution[Beta]
This feature is in Beta and may change or be removed in a future release.
:::

**Live** shows the channels the person who runs your server has set up. Some
play movies and episodes from your library on a schedule. Others come from a
TV tuner or a channel playlist. If you run the server, start with
[Set up Live TV (Beta)](/docs/live-tv-setup).

| App | Where to find Live |
| --- | --- |
| Web | **Live** in the sidebar |
| iPhone, iPad, and Apple TV | The **Live** tab, version 1.3.0 or later |
| Mac | **Live** in the sidebar, version 1.3.0 or later. Shows only channels that play your library; use the web app for tuner and playlist channels. |

Version 1.3.0 of the Apple apps comes to the
[TestFlight beta](/docs/choose-an-app#testflight-beta) first. The App Store
version doesn't have Live yet, and neither do the Android and Roku apps.

If **Live** doesn't appear in a supported app, it's turned off on the server or
your profile has no channels.

## Find something to watch

- **On Now** shows what each channel is playing.
- **Full Guide** in the web app, or **Guide** in the Apple apps, shows what's
  coming up.

![The Full Guide in the web app. Channels are listed down the side, programs run across by time, and a panel shows details of the selected program.](../../../../assets/docs/live-tv/web-guide.png)

In the web app, select a program that's on now, then **Watch** to open the
channel. Use **Search channels or shows** to find a channel by name or number,
or a show that's on in the next 24 hours.

To change the guide's time zone in the web app, select the time zone shown next
to the date and choose **Use this device's time zone** or another one.

On iPhone, iPad, and Apple TV, select a program that's on now in the guide to
watch it. If its details open instead, choose **Watch channel**. To open the
details of any program, touch and hold it, or hold Select on the Apple TV
remote, and choose **Program details**.

While you watch on Apple TV with the controls hidden, press Up or Down to change
channels. Press Back to return to the guide while the channel keeps playing in
the corner.

![The Guide on Apple TV, with the selected program's details above the channel grid.](../../../../assets/docs/live-tv/apple-tv-guide.png)

## Filter and hide channels

In the web app:

- Select the star beside a channel to add it to **Favorites**, then choose
  **Favorites** above the guide to show only those channels.
- Choose **Collections and groups** to show one set of channels, such as
  sports. It's called **Collections** when there are no groups.
- Choose **Manage collections** and turn a collection off to hide its channels
  from your guide. Your favorite channels stay, and so do channels that are
  also in a collection you still show.

In the Apple apps, open a [program's details](#find-something-to-watch) and
add its channel to your favorites. Use the filter at the top, which starts on
**All**, to show your favorites or one set of channels.

## Pause, rewind, and return to live

On a channel from a tuner or playlist, you can pause and rewind for up to 30
minutes, unless your server uses a different limit. Select **Go to live** to
catch up. Child profiles and profiles with a rating limit, an advisory-age limit,
or hidden tags can't rewind these channels.

Channels that play your library run on a schedule for everyone, so you join a
movie or episode partway through. You can pause and rewind within that movie
or episode. To watch it on its own, open its details in the guide and choose
**Open in library**.

Silo doesn't record live TV.

## If a channel doesn't play

- **No stream is free** means a stream limit was reached, or the server can't
  convert another channel right now. The text below it may say which. If the
  tuner or playlist is full, pick a channel someone is already watching, since
  people on the same channel share one stream.
- **The channel stopped** shows the reason below it. In the web app, **The live
  stream limit was reached** means someone who goes before you needed the
  stream, so try again later. The Apple apps show **It was stopped** for this
  and for other reasons.
- **This channel cannot be played** means the server can't play or convert the
  channel, or its settings don't allow it. Tell the person who runs your server.

If a channel keeps stopping to load, open **Settings > Playback** in the web,
iPhone, iPad, or Apple TV app and set **Live TV buffer** to **5 seconds extra**
or **10 seconds extra**. Channels then take longer to open.
