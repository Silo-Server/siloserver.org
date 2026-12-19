---
slug: docs/listen-to-audiobooks
keywords: ["audio book", "listen to a book", "audiobook player", "play faster", "fall asleep", "continue listening", "listen without internet"]
questions: ["How do I listen to an audiobook on my phone?", "Can I set a sleep timer while listening to a book?", "Why can't I see audiobooks on my iPhone?", "Can I download audiobooks to listen offline?"]
beta: true
title: Audiobooks (Beta)
description: Start a book, choose chapters, and adjust speed or a sleep timer.
---

:::caution[Beta]
This feature is in Beta and may change or be removed in a future release.
:::

| Client | Listening |
| --- | --- |
| Web | Library, book details, persistent audio player, chapters, speed, and sleep timer |
| iPhone and iPad | Audiobook library toggle, book details, and full audio player |
| Apple TV | Book details, playback, and chapters |
| Android phone and tablet | Audio libraries, dedicated player, and download controls |
| Android TV | Audiobook library tab and dedicated player; no offline library |
| Roku | No audiobook support |
| Mac | Web player |

Open an audiobook library and select a book. The detail page shows the
author and narrator, which helps when a library has more than one recording.

## In the web app

1. Select the book's play button, or **Resume** if you have started it.
2. Use the audio player to pause or seek. Opening other Silo pages keeps
   the player available while you browse.
3. Select a chapter on the book's detail page to start at that point.
4. Open the player's speed or sleep controls when you want to change the
   listening pace or stop after a chosen interval.

The resume point belongs to the active profile. Switching profiles stops
the web audiobook player. Keep the browser page open while listening.
Whether audio keeps playing in the background depends on the browser and
device.

## On iPhone and iPad

If the library is missing, open **Settings > Library & Data** and turn on
**Show Audiobooks**. Your profile also needs access to an audiobook library.
The display choice starts off and is saved for that device, server, and profile.

Open the book and select its play or resume control. Tap the mini-player to
open the full player. Choose **Playback Speed**, **Sleep**, or **Chapters**
there. The sleep menu offers 15, 30, or 60 minutes; choose **Off** to cancel
the timer. You can also choose a chapter from the book's detail page.

## On Android phones and tablets

Open the book and start playback. In the full player, tap the speed value
to change it, **Sleep** to set a timer, or the chapter control to choose a
chapter. The speed sheet also offers a default-speed choice.

## On a TV

On Apple TV, open a book from a library or home row and select its main
play/resume control.
**Chapters** opens a chapter picker; **Start Over** restarts the book.

On Android TV, start the book, then use the player's speed, **Sleep**, or
**Chapters** control with the remote and choose an option in the panel that
opens.

## Resume on another device

Pause on the first device and let it reach the server, then open the same
book with the same profile on the other device. If both devices play at
once, each can overwrite the other's progress.

On an Android phone or tablet, listening to a downloaded book counts even
when you're offline: your place reaches the server the next time the device
can connect.

For a dedicated listening app, see [Audiobookshelf-compatible apps](/docs/audiobookshelf).
Administrators can [set up an audiobook library](/docs/audiobook-libraries).

## Downloads

| Client | Offline audiobook access |
| --- | --- |
| Android phone and tablet | Open the book's detail page and select **Download**. A downloadable audio file and download permission are required. |
| iPhone and iPad | Use an [Audiobookshelf-compatible app](/docs/audiobookshelf) that supports offline listening. Silo's audiobook detail page has no download action. |
| Apple TV and Android TV | Stream from the server; there is no offline audiobook library. |
| Web | No offline audiobook library. |

On an Android phone or tablet, wait for **Downloaded**, then open the book
from **Downloads**. To test it before you travel, turn off Wi-Fi and mobile
data and play a later chapter.

Offline, the book picks up where you last listened on that device. Once the
device can reach your server again, it sends your place, so **Continue
Listening** and your other devices resume from there. This works for a book
stored as one file. For a book split into several files, a downloaded part
plays offline, but your place in the book isn't saved.
