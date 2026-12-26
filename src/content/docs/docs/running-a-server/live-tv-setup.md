---
slug: docs/live-tv-setup
keywords: ["HDHomeRun", "antenna", "OTA", "DVR", "EPG", "24/7 channel", "pseudo TV", "channel lineup"]
questions: ["How do I add my HDHomeRun?", "How do I make a channel from my own shows?", "How do I add a program guide?", "Why don't my new channels show up?", "How do I hide channels from guests?", "Can Silo record live TV?"]
title: Set up Live TV
description: Make channels from your library, connect a tuner or channel playlist, add a program guide, and set access.
---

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
channels. To see what viewers get, and which apps have it, read
[Live channels and the guide](/docs/live-tv).

Your server needs `build-3872` or later, which includes the current `latest`
image. If **Admin > Live** isn't there, [update Silo](/docs/updates). Read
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

![The editor for a channel named Taking Turns. Its preview shows two shows alternating through the evening, with both shows listed under What plays.](../../../../assets/docs/live-tv/virtual-channel.png)

## Connect a tuner or playlist

1. Open **Admin > Live > Sources** and choose **Add source**.
2. Choose **Tuner** or **M3U playlist**.
3. For a tuner, select one under **Discovered tuners**. If none appears, which
   is common when Silo runs in Docker, choose **Enter tuner address manually**
   and enter it. The tuner must offer the HDHomeRun HTTP interface. Silo's
   tuner support has been tested only with a simulated tuner, not a real one.
4. For a playlist, enter its address. To use a file on the server instead,
   mount its folder in Silo's container, set the `SILO_TV_IMPORT_DIR`
   environment variable to the folder's path there, then choose **File on
   server** and enter the file's path inside it. Leave **Allow private network
   addresses** off unless the playlist or its channels are on your own network.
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

## Add a program guide

A guide fills in what's on for tuner and playlist channels. Virtual channels
build their own guide from your library.

1. Open **Admin > Live > Sources**, choose the **Guides** tab, then **Add guide
   source**.
2. Enter a **Name** and the address of an XMLTV guide, or choose **File on
   server** for a file in `SILO_TV_IMPORT_DIR`. Then choose **Add**.
3. Open your tuner or playlist and check the **Guide** column. Silo matches
   channels by guide ID, then by name.
4. If a channel has no match or the wrong one, edit the channel, choose
   **Select guide channel**, pick the right one, then choose **Save**.

## Create a channel collection

Use a channel collection for a set such as sports or kids. Viewers can filter
the guide by it, and you can use it to grant access.

1. Open **Admin > Live > Channel collections**, choose **New collection**, then
   **Choose channels**.
2. Name it, choose who can see it, and choose **Create collection**.
3. In the collection that opens, choose **Add**. Select channels and choose
   **Add selected**, or open **Source groups** to add whole groups. With **Keep
   in sync**, channels the source adds to a group later are added
   automatically.
4. Choose **Done**, then **Save**.

## Choose who can watch

Everyone can watch at first, except child profiles. A child profile sees only
channels in channel collections you give it:

1. Open the account under **Admin > Users** and choose the **Profiles** tab.
2. Open the menu on the profile's row and choose **Live access**.
3. Select a collection, choose **Add**, then **Save permissions**.

To limit everyone else, first add permissions for the people who should keep
watching, on an access group, an account, or a profile under **Admin > Users**.
Then open **Admin > Live > Settings**, set **Live access** to **Restricted**,
and choose **Save**. Silo shows how many accounts lose access before you
choose **Restrict access**. Anyone watching a tuner or playlist channel they lose access to is
disconnected. Administrators keep access to every channel, but the rules for
child profiles, ratings, and libraries still apply to their profiles.

Rating limits always apply. Virtual channels follow the same rules as your
library. On tuner and playlist channels, Silo checks both the channel's rating
and the program's. If neither has a rating, a profile with a rating limit can
watch only when it's allowed unrated titles or you've given that profile a
collection with the channel in it.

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
people behind them are watching. In the web app, those viewers see that the
live stream limit was reached. If several channels could stop, **Channel to
stop in a tie** in **Admin > Live > Settings** picks one: the channel with the
**Fewest viewers**, the default, or the one that **Started first**.

A reserved stream isn't kept empty while its owner isn't watching. If you
reserve streams for several accounts, they can still fill the source between
them.

An account can play its **Standard live streams** plus any **Reserved live
streams**, up to its **Total streams**. You can also set **Standard live
streams** for a whole
[access group](/docs/manage-access#choose-limits-that-fit-the-task). Virtual
channels don't use a source's streams, so they count only toward **Total
streams**.

To see what's playing, open the **Active streams** tab in **Admin > Live >
Sources**. **Would stop first** marks the channel that would make room, and
**Stop** ends a channel for everyone watching it.

## Set how far viewers can rewind

In **Admin > Live > Settings**, set **Rewind duration (minutes)** from 1 to 60,
then choose **Save**. The default is 30 minutes. To turn rewinding off, turn off
**Enable timeshifting** and save. This applies to tuner and playlist channels.

Rewinding needs disk space. Silo keeps the last part of each channel someone is
watching in its [transcode directory](/docs/docker#data-directories),
`/opt/silo/transcode` by default, and deletes it soon after the last viewer
leaves. Everyone on a channel shares the same copy. Allow up to about 2 GB per
converted channel for 30 minutes, and more for a channel Silo passes on at a
high bitrate.

Silo uses up to 16 GiB for this. If it reaches that, or the disk is nearly full,
viewers can't rewind as far, and Silo may stop the channels that started last.
The **Active streams** tab shows how much is in use.

## Check that your server can convert the channels

A virtual channel plays like any other title in your library. Silo passes on a
tuner or playlist channel's video as it is when apps can play it. Most antenna
channels need converting, which is real work for the server:

- Each channel is converted once, however many people watch it. Five people on
  five channels can mean five conversions.
- Without a GPU, one 1080p channel kept about two CPU cores busy in our tests,
  and more while it started.
- [Hardware acceleration](/docs/playback#choose-and-test-acceleration) takes
  over part of the work. The CPU still reads the incoming video.
- A 4K HEVC channel plays as it is in apps that can play it. For others, Silo
  converts it to 720p, and only while
  [**Allow 4K transcoding**](/docs/playback#allow-4k-and-hevc-output) is on.

If the server can't keep up, Silo lowers a channel to 720p, then stops it if
that isn't enough. To limit conversions, set **Video transcoding streams** for an
[account or group](/docs/manage-access#choose-limits-that-fit-the-task). The
account that starts the channel is the one that's counted. You can also send the
work to a [transcode node](/docs/transcode-nodes), which then holds the rewind
files too.

## What Live TV doesn't do

- Record. Silo never writes to your library. If you use a separate DVR,
  [add its recordings folder](/docs/manage-libraries) as a library.
- Play copy-protected channels, or ATSC 3.0 channels with AC-4 audio.
- Sign in to a TV provider. A playlist source is only a list of channels.
- Let people add tuners, playlists, or guides in the phone and TV apps, or
  through a plugin.
- Show channels in [Jellyfin-compatible apps](/docs/jellyfin-apps).
