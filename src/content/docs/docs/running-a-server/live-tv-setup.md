---
slug: docs/live-tv-setup
keywords: ["HDHomeRun", "antenna", "OTA", "DVR", "EPG", "24/7 channel", "pseudo TV", "channel lineup"]
questions: ["How do I add my HDHomeRun?", "How do I make a channel from my own shows?", "How do I add a program guide?", "Why don't my new channels show up?", "How do I hide channels from guests?", "Can Silo record live TV?"]
title: Set up Live TV
description: Make channels from your library, connect a tuner or channel playlist, add a program guide, and set access.
---

Live TV is off until you turn it on. Silo comes with no channels and no guide
data, so you choose what goes in. There are three kinds of channel:

- [Virtual channels](#make-a-channel-from-your-library) play movies and
  episodes from your library on a schedule.
- [A tuner](#connect-a-tuner-or-playlist), such as an HDHomeRun, brings in
  antenna or cable channels.
- [A playlist](#connect-a-tuner-or-playlist) brings in the channels listed in
  an M3U file or address you provide.

All setup is in the web app. To see what viewers get, read
[Live channels and the guide](/docs/live-tv).

## Turn on Live TV

1. Open **Admin > Live > Settings**.
2. Turn on **Enable Live**.
3. To use a tuner or playlist, also turn on **Enable live sources**.

**Live** appears for viewers once a channel they can watch is enabled.

## Make a channel from your library

1. Open **Admin > Live > Channels**, choose **Add channels**, then **Build
   from library**.
2. Enter a name and a channel number.
3. Under **What plays**, add shows or library collections. To play everything
   that matches instead, choose **Add rule**.
4. Under **How it plays**, choose the order. **Shuffle shows, episodes in
   order** lets shows take turns while each one keeps its episode order.
5. Check **Preview**, which shows the schedule as you change it.
6. Choose **Create channel**.

Silo schedules the channel up to 14 days ahead. A profile sees only the
programs its library access and rating limits allow, so the same channel can
show gaps to some viewers.

## Connect a tuner or playlist

Silo needs a tuner with the HDHomeRun HTTP interface, on a network the server
can reach.

1. Open **Admin > Live > Sources** and choose **Add source**.
2. Choose **Tuner** or **M3U playlist**.
3. For a tuner, select one under **Discovered tuners**. If none appears, which
   is common when Silo runs in Docker, enter the tuner's address.
4. For a playlist, enter its address, or choose **File on server** for a file
   in the folder set by `SILO_TV_IMPORT_DIR`. Turn on **Allow private network
   addresses** only when the playlist or its channels are on your own network.
5. For a playlist, set **Concurrent streams** to the number of channels your
   provider lets you play at once. Silo reads a tuner's limit from the tuner.
6. Choose **Add**, then enable the channels you want and turn the source on.

New channels start disabled, so an empty guide often means no channel is
enabled yet. To let new ones in on their own, open the source and change **New
channels** under **Source settings**.

People watching the same channel share one stream, so ten viewers of one
channel use one tuner. Antenna channels often need converting before apps can
play them, which works best with
[hardware acceleration](/docs/playback#choose-and-test-acceleration).

Silo can't play copy-protected channels, or ATSC 3.0 channels with AC-4 audio.

## Add a program guide

A guide fills in what's on for tuner and playlist channels. Virtual channels
don't need one.

1. Open **Admin > Live > Sources**, choose the **Guides** tab, then **Add guide
   source**.
2. Enter the address of an XMLTV guide, or choose **File on server**.
3. Open your tuner or playlist and check the **Guide** column. Silo matches
   channels by guide ID, then by name.
4. If a channel has no match or the wrong one, edit the channel and choose
   **Select guide channel**.

## Group channels

Use a channel collection for a set such as sports or kids. Viewers can filter
the guide by it, and you can use it to give access.

1. Open **Admin > Live > Channel collections** and choose **New collection**.
2. Name it, and choose who can see it.
3. Open the collection, choose **Add**, and pick single channels or whole
   source groups. With **Keep in sync**, channels the source adds to a group
   later join by themselves.
4. Save the collection.

## Choose who can watch

Everyone can watch at first, except child profiles. A child profile sees only
channels in collections you give it: open the account under **Admin > Users**,
choose the **Profiles** tab, and open the profile's **Live access**.

To limit everyone else, set **Live access** to **Restricted** in **Admin > Live
> Settings**. Then add permissions on an access group, an account, or a
profile. Administrators keep access to every channel.

Rating limits always apply. A tuner or playlist channel without a rating stays
hidden from a profile with a rating limit unless its guide lists a program that
profile may watch. Set a rating on the channel to show it.

## Decide who goes first when a source is full

A tuner with two tuners can play two channels at once. By default, the next
person has to wait. To let some people go first, open their account's **Access
& limits** tab and choose **Edit** on **Playback & streaming**:

- **Reserved live streams** go before everyone's standard ones.
- **Live stream priority** decides between two streams of the same kind. The
  higher number goes first.

When someone with a higher rank needs the connection, the lowest-ranked channel
stops and its viewers see that the live stream limit was reached.

**Standard live streams** limits how many live channels an account can play at
once. Set it on the account or on its
[access group](/docs/manage-access#choose-limits-that-fit-the-task).

## Set rewind and storage

Viewers can rewind a tuner or playlist channel by 30 minutes. In **Admin > Live
> Settings**, change **Timeshift window (seconds)**, up to `3600`, or enter `0`
to turn rewinding off. **Temporary storage (GiB)** limits the disk space this
uses.

Silo doesn't record live TV, because it never writes to your library. If you use
a separate DVR, [add its recordings folder](/docs/manage-libraries) as a library.
