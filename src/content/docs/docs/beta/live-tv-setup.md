---
slug: docs/live-tv-setup
keywords: ["HDHomeRun", "antenna", "OTA", "DVR", "EPG", "24/7 channel", "pseudo TV", "channel lineup"]
questions: ["How do I add my HDHomeRun?", "How do I make a channel from my own shows?", "How do I add a program guide?", "Why don't my new channels show up?", "How do I hide channels from guests?", "Can Silo record live TV?"]
beta: true
title: Set up Live TV (Beta)
description: Make channels from your library, connect a tuner or channel playlist, add a program guide, and set access.
---

:::caution[Beta]
This feature is in Beta and may change or be removed in a future release.
:::

Live TV is off until you turn it on. Silo comes with no channels and no guide
data, so you choose what goes in. Connect only sources you have the right to
use. You can add channels in three ways:

- [Virtual channels](#make-a-channel-from-your-library) play movies and
  episodes from your library on a schedule.
- [A tuner](#connect-a-tuner-or-playlist), such as an HDHomeRun, brings in
  antenna or cable channels.
- [A playlist](#connect-a-tuner-or-playlist) brings in the channels listed in
  an M3U playlist file or address you provide.

All setup is in the web app. The other apps only show the guide and play
channels. To see what viewers get and which apps have Live, read
[Live channels and the guide (Beta)](/docs/live-tv).

Live TV needs server image `build-3872` or later, and the `latest` image
includes it. If **Admin > Live** isn't there, [update Silo](/docs/updates). Read
[What Live TV doesn't do](#what-live-tv-doesnt-do) before you buy a tuner.

## Turn on Live TV

1. Open **Admin > Live > Settings**.
2. Turn on **Enable Live**.
3. To use a tuner or playlist, also turn on **Enable live sources**.
4. Choose **Save**.

Then add a channel, so viewers have something to watch.

## Make a channel from your library

1. Open **Admin > Live > Channels**, choose **Add channels**, then **Build
   from library**.
2. Pick a starting point, or choose **Start blank**.
3. Enter a name, and keep or change the suggested channel number.
4. Under **What plays**, add shows or library collections, or choose **Add
   rule** to fill the channel from rules instead.
5. Under **How it plays**, choose the order. **Shuffle shows, episodes in
   order** lets shows take turns while each one keeps its episode order.
6. Check **Preview**, which shows the schedule as you change it.
7. Choose **Create channel**.

Silo schedules the channel up to 14 days ahead. A profile sees only the
programs its library access and rating limits allow, so the same channel can
show gaps to some viewers.

![The editor for a channel named Taking Turns. Its preview shows two shows alternating across the schedule, with both shows listed under What plays.](../../../../assets/docs/live-tv/virtual-channel.png)

## Connect a tuner or playlist

1. Open **Admin > Live > Sources** and choose **Add source**.
2. Choose **Tuner** or **M3U playlist**.
3. For a tuner, select one under **Discovered tuners**. If none appears
   (common when Silo runs in Docker), choose **Enter tuner address manually**
   and enter its address. The tuner must support the HDHomeRun HTTP interface.
   Silo's tuner support has been tested only with a simulated tuner, not a
   real one.
4. For a playlist, enter its address, or [use a file on the
   server](#use-a-playlist-or-guide-file-on-the-server). Leave **Allow private
   network addresses** off unless the playlist or its channels are on your own
   network.
5. For a playlist, set **Concurrent streams** to the number of channels your
   provider lets you play at once, from 1 to 16. For a tuner, Silo reads that
   limit from the device.
6. Enter or check the **Name**, then choose **Add**. The channels start loading.
7. Add a program guide, or choose **Skip for now**.
8. On the source's page, enable the channels you want. New channels start
   disabled, so the guide stays empty until you enable at least one.

To enable channels the source adds later automatically, open the source, set
**New channels** under **Source settings** to **Add enabled**, then choose
**Save**.

People watching the same channel share one stream, so ten viewers of one
channel use one tuner.

If you run more than one API server, set `SILO_PEER_URL` on each one to its own
address, such as `http://silo-1:8080`, that the others can reach directly. Live
channels need the servers to talk to each other, so a shared load balancer
address won't work. Use HTTPS unless they share a private network.

### Use a playlist or guide file on the server

1. Mount the file's folder read-only in Silo's container.
2. In `.env`, set `SILO_TV_IMPORT_DIR` to the folder's path inside the
   container, then run `docker compose up -d`.
3. When you add the source, choose **File on server** and enter the file's path
   inside that folder, such as `channels.m3u` or `guide.xml`.

## Add a program guide

A guide fills in what's on for tuner and playlist channels. Virtual channels
build their own guide from your library.

1. Open **Admin > Live > Sources**, choose the **Guides** tab, then **Add guide
   source**.
2. Enter a **Name** and the address of an XMLTV guide, or [use a file on the
   server](#use-a-playlist-or-guide-file-on-the-server). If the address is on
   your own network, turn on **Allow private network addresses**. Then choose
   **Add**.
3. Open your tuner or playlist and check the **Guide** column. Silo matches
   channels by guide ID, then by name.
4. If a channel has no match or the wrong one, edit the channel and choose
   **Select guide channel**. Make sure **Guide source** is set to the right
   guide, type a name in **Search guide channels**, pick the right one, then
   choose **Save**. The listings appear in about five minutes.

## Create a channel collection

Use a channel collection for a set such as sports or kids. Viewers can filter
the guide by it, and you can use it to grant access.

1. Open **Admin > Live > Channel collections**, choose **New collection**, then
   **Choose channels**.
2. Name it, choose who can see it, and choose **Create collection**.
3. In the collection that opens, choose **Add**, select channels, and choose
   **Add selected**.
4. To add whole groups instead, open **Source groups**. If you have more than
   one source, choose one first. Select the groups and choose **Keep in sync**
   or **Add once**. Then choose the button that counts them, such as **Add 2
   groups**. With **Keep in sync**, channels in that group that you enable later
   are added automatically.
5. Choose **Done**, then **Save**.

## Choose who can watch

Everyone can watch at first, except child profiles. A child profile sees only
channels in channel collections you give it:

1. Open the account under **Admin > Users** and choose the **Profiles** tab.
2. Open the menu on the profile's row and choose **Live access**.
3. Select a collection, choose **Add**, then **Save permissions**.

To limit everyone else, first allow the people who should keep watching:

1. For a group, open it under **Admin > Users > Access Groups**. For one
   account, open it under **Admin > Users** and choose **Access & limits**. Then
   find **Live** on the page. For one profile, open **Live access** as above.
2. Choose what to allow, choose **Add**, then **Save permissions**.
3. Open **Admin > Live > Settings**, set **Live access** to **Restricted**, and
   choose **Save**. Silo shows how many accounts lose access before you choose
   **Restrict access**.

Anyone watching a tuner or playlist channel they lose access to is
disconnected. Administrators keep access to every channel, but child profile
rules, rating limits, and library access still apply to their profiles.

Rating limits always apply. Virtual channels follow the same rules as your
library. On tuner and playlist channels, Silo checks both the channel's rating
and the program's. If neither has a rating, a profile with a rating limit can
watch only when it's allowed unrated titles or you've given that profile a
collection with the channel in it. Because program guides don't include advisory
ages, a profile that hides titles without one can watch tuner and playlist
channels only through a collection you give it.

## Decide who goes first when a source is full

A device with two tuners can play two channels at once, and a playlist follows
its **Concurrent streams** limit. By default, the next person has to wait.

To let some people go first, open their account under **Admin > Users**, choose
the **Access & limits** tab, and choose **Edit** on **Playback & streaming**:

- **Reserved live streams** go before everyone's standard live streams.
- **Live stream priority** decides between two streams of the same kind
  (standard or reserved). The higher number goes first.

Choose **Save** when you're done.

![The stream limits on an account: 5 total streams, unlimited standard live streams, 1 reserved live stream, and a live stream priority of 80.](../../../../assets/docs/live-tv/live-stream-limits.png)

When someone who goes first needs a stream, Silo stops a channel that only
people behind them are watching, starting with the lowest-ranked one. A channel
ranks as high as its highest-ranked viewer. If channels tie for last place,
**Channel to stop in a tie** in **Admin > Live > Settings** picks the one with
the **Fewest viewers** (the default) or the one that **Started first**. In the
web app, the viewers who are stopped see that the live stream limit was
reached; in the Apple apps, they see that the channel stopped.

A reserved stream isn't held open while its owner isn't watching, so other
viewers can use the source in the meantime. If you reserve streams for several
accounts, they can still fill the source between them.

An account can play its **Standard live streams** plus any **Reserved live
streams**, up to its **Total streams**. You can also set **Standard live
streams** for a whole
[access group](/docs/manage-access#choose-limits-that-fit-the-task). Virtual
channels don't use a tuner or playlist stream. They count toward **Total
streams** and transcoding limits, like anything else in your library.

To see what's playing, open the **Active streams** tab in **Admin > Live >
Sources**. **Would stop first** marks the channel that would make room, and
**Stop** ends a channel for everyone watching it.

## Video conversion and server load

A virtual channel plays like any other title in your library. For tuner and
playlist channels, Silo can pass on many H.264 and HEVC channels without
converting the video. Most antenna channels need converting, which is heavy work
for the server:

- People watching the same converted channel share one conversion. Five people
  on five channels can mean five conversions.
- Without a GPU, one 1080p channel kept about two CPU cores busy in our tests,
  and more while it started.
- [Hardware acceleration](/docs/playback#choose-and-test-acceleration) lets a
  GPU encode the outgoing video, while the CPU still decodes the incoming
  stream.
- For apps that can't play a 4K HEVC channel as it is, Silo converts it to
  720p. That needs [**Allow 4K transcoding**](/docs/playback#allow-4k-and-hevc-output)
  turned on, plus a GPU or at least four CPU cores. Converting an HDR one also
  needs **Software HDR tone mapping** turned on.

If the server can't keep up, Silo can lower a channel to 720p, and may stop the
newest channels if that isn't enough. You can also send conversion work to a
[transcode node](/docs/transcode-nodes).

To limit conversions for a group, open it and find **Concurrent streams**. With
**Allow video transcoding** on, set **Video transcoding streams**, then choose
**Save changes**. For one account, open its **Access & limits** tab, choose
**Edit** on **Playback & streaming**, set **Video transcoding** to **Custom**,
choose **Up to**, enter the limit, then choose **Save**. A conversion counts against the account that starts
it while that session lasts, not the others who share it.

## Set how far viewers can rewind

In **Admin > Live > Settings**, set **Rewind duration (minutes)** from 1 to 60,
then choose **Save**. The default is 30 minutes. To turn rewinding off, turn
off **Enable timeshifting** and save. This applies only to tuner and playlist
channels, not virtual channels.

Rewinding needs disk space. For each channel someone is watching, Silo keeps
recent video in its [transcode directory](/docs/docker#data-directories)
(`/opt/silo/transcode` by default) and deletes those files soon after the last
viewer leaves. Everyone watching shares the same files, but an HEVC channel can
have two sets when some devices need it converted. Allow up to about 2 GB per
converted channel for 30 minutes, and more for a high-bitrate channel that Silo
passes on without converting.

Silo uses up to 16 GiB for rewind files on the server, and up to another 16 GiB
on each transcode node that handles channels. When space runs short, either at
that limit or when the disk is nearly full, viewers get a shorter rewind window
first, and then Silo may stop the channels that started last. The **Active
streams** tab in **Admin > Live > Sources** shows how much is in use.

## What Live TV doesn't do

- Record. Silo never writes to your library. If you use a separate DVR,
  [add its recordings folder](/docs/manage-libraries) as a library.
- Play copy-protected channels, or ATSC 3.0 channels with AC-4 audio.
- Sign in to a TV provider. A playlist source is only a list of channels.
- Let people add tuners, playlists, or guides outside the web app, or through a
  plugin.
- Show channels in [Jellyfin-compatible apps](/docs/jellyfin-apps).
