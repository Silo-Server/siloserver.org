---
slug: docs/timeline-previews
keywords: ["trickplay", "preview thumbnails", "scrubbing", "scrub bar", "seek bar thumbnails", "bif files", "preview storage size"]
questions: ["How do I see thumbnails when scrubbing through a video?", "Why don't I see a picture when I drag the progress bar?", "How do I turn on preview images for skipping ahead?", "Why are seek previews taking so long to finish?", "Can Silo use trickplay files I already have?"]
beta: true
title: Timeline previews (Beta)
description: Preview a position while seeking, in the web app and on Apple, Android, and Roku devices.
---

:::caution[Beta]
This feature is in Beta and may change or be removed in a future release.
:::

Silo can show a still frame while you move through the playback timeline, so
you can see where you'll land before you let go. The server makes these
previews for the libraries an administrator turns them on for.

## Turn on seek previews

1. Edit the library under **Admin > Libraries**.
2. In its advanced settings, turn on **Generate seek previews** and save.
3. Let background generation run. Silo processes files at low priority, so a
   large library takes a while. The library's row on **Admin > Libraries**
   shows a badge such as **Previews 84%** while it works, and
   **Previews ready** when it's done.

If another tool already made previews for a video, Silo uses those instead of
making its own. They have to sit beside the video and share its file name, such
as `Movie Name (2024).trickplay` or `Movie Name (2024).bif` for
`Movie Name (2024).mkv`. A `.trickplay` folder usually doesn't record the time
between its images, so set the other tool to the same interval as Silo's
[**Seek preview interval**](#change-the-size-and-spacing-of-previews).
Otherwise the images can show the wrong moment.

To stop Silo making previews for videos without them, leave **Generate seek
previews** on and turn off **Generate missing previews with FFmpeg**, which
appears below it in the library's settings. Previews Silo already made stay.

Silo stores the previews in [artwork storage](/docs/s3-storage#choose-artwork-storage).
Turning **Generate seek previews** off deletes the library's previews. Until a file has
previews, each app falls back as described below.

## Change the size and spacing of previews

These settings are in **Admin > Playback > Settings**, under **Preview images**.
Select **Save** after a change. Silo then regenerates the previews it made and
checks imported ones again in the background, which can take a long time on a
large library. In a library with **Generate missing previews with FFmpeg**
turned off, the previews Silo already made stay as they are.

- **Seek preview interval** is the time between previews, 10 seconds by default.
  A longer interval makes fewer images and uses less storage.
- **Preview image width** sets the width of the images Silo makes, chapter images
  included. It's 300 pixels by default. A smaller width uses less
  storage.

## Make previews faster

These settings are in the same place, under **Preview images**.

1. Under **Advanced**, raise **Seek preview workers**, the number of files
   Silo makes previews for at once. The default is 1.
2. If you have a [transcode node](/docs/transcode-nodes), set **Generate seek
   previews on** to **Transcode nodes when available** or **Transcode nodes
   only**. With **Transcode nodes when available**, Silo makes the previews
   itself when no node is free. With **Transcode nodes only**, files wait for
   a node. While no node is enabled and [**Healthy**](/docs/node-status), the
   field sits under **Advanced** and shows **No connected transcode node
   supports seek previews**. The message also appears when the node is older
   than the main server.
3. Under **Advanced**, set **Seek previews per transcode node**, the number of
   files one node makes previews for at once. It appears once step 2 is set,
   takes 1 to 64, and defaults to 1. Nodes get only as many files as **Seek
   preview workers** allows, so set **Seek preview workers** to at least this
   number times your node count. Each file a node makes previews for counts
   toward its **Max Transcodes**, so leave room there for playback.
4. Select **Save**.

## Preview a position

In the web app, hover over or drag the playback timeline. The preview shows
the frame for that position, or the chapter image while the frame loads.

On iPhone or iPad, show the video controls and drag the playback timeline.
The preview bubble shows the target time and, when available, a still frame.
Release the timeline to seek there.

On Apple TV, show the controls and focus the timeline. Press Select to start
choosing a position, move left or right, then press Select again to jump
there. A preview frame can appear above the timeline while you choose.

In the [native Mac app](/docs/native-macos), drag the playback timeline. A
preview card appears while you drag when the player has a frame for that
position.

On an Android phone or tablet, drag the playback timeline. A still frame
appears above the time while you drag.

On Android TV and Roku, show the controls, move to the timeline, and hold left
or right. The frame appears above the timeline while it moves. When the
controls are hidden, holding left or right shows the frame above the seek
speed.

Without server previews, the web app shows the chapter image for that
position, when it has one. The Apple apps cut frames from the video that is
already playing, so a preview far from what the player has loaded may show
only the time. The Android apps show only the time, as they do for downloaded
videos played offline. Roku shows the time with `Previews aren't available for
this title`.

## Chapter images

The web player's **Chapters** menu and timeline show images generated for
each chapter. If they're missing, ask the administrator; chapter navigation
works without them. The chapter menus in the mobile and TV apps don't show these
images.

To pick a file version or edition before playback, see
[Choose a version before playback](/docs/watch-movies-and-series#choose-a-version-before-playback).
