---
slug: docs/watch-together
keywords: ["Watch Together", "SyncPlay", "group watch", "movie night", "watch with friends", "long distance", "synced playback", "co-watching"]
questions: ["How do I watch a movie with friends at the same time?", "How do I join a room with a code?", "Why can't I find Watch Party on my iPhone?", "Does Watch Party work on Android?", "How do I stop the next episode from starting in a party?", "How can my guests skip ahead?"]
beta: true
title: Watch Party (Beta)
description: Watch a movie or episode together with other people on your Silo server.
---

:::caution[Beta]
This feature is in Beta and may change or be removed in a future release.
:::

Watch Party lets people on the same Silo server pick a movie or episode and
watch it together. Everyone's playback stays in step, and the host controls
play, pause, and seeking by default.

| App | Watch Party |
| --- | --- |
| Web | In the sidebar |
| Roku | In the profile menu (Roku OS 16.0 or later) |
| iPhone, iPad, Mac, and Apple TV | Turn it on in Settings first |
| Android phone, tablet, and TV | Turn it on in Settings first |

People can join from any of these apps, so one party can include web, Apple,
Android, and Roku viewers. If you use a [Jellyfin-compatible app](/docs/jellyfin-apps),
open one of the Silo apps above to join. Silo doesn't support Jellyfin's
SyncPlay.

## Turn it on in the apps

Watch Party is off in the Apple and Android apps until you turn it on. The
switch is for this device only.

- On iPhone or iPad, open **Settings** and turn on **Watch Party** under
  **Extra Features**.
- On a Mac, open **Settings > General** and turn on **Watch Party** under
  **Extra Features**.
- On Apple TV, open **Settings > Server** and turn on **Watch Party** under
  **Extra Features**.
- On an Android phone, tablet, or TV, open **Settings** and turn on **Watch
  Party** under **Experimental**.

**Watch Party** then appears in your profile menu, and a title's **More**
menu gets a **Watch Party** option. The apps show it only when your server
supports Watch Party.

## Start a party

In the web app:

1. Open **Watch Party** in the sidebar.
2. Choose **Host picks** to choose the title yourself, or **Everyone votes**
   to let everyone suggest titles and vote.
3. Select **Create Watch Party**.

In the apps, open **Watch Party** from your profile menu, then choose **Start
a party** to pick the title yourself or **Start a party and let everyone
vote**.

To start with a title already picked, open its page first. In the web app,
open the **More actions** menu and select **Start a Watch Party**. For a
series, you can change the episode. Under **Playback controls**, choose
**Host only** or **Everyone can play, pause, seek and skip intros**. Keep
**Profile default** to use your last choice. Select **Create party &
copy invite**. In the apps, choose **Watch Party** from the title's **More**
menu.

## Invite people

Share the room code, or the invite link if you're the host. In the web app,
select **Invite link** at the top of the room. In the apps, select the code
at the top of the party to see the code and a QR code, which opens the invite
on a phone. On iPhone, iPad, and Android phones, **Share invitation** sends
the invite.

People you invite need a profile on the same server. Each person watches with
their own profile, so profile restrictions still apply: an invite doesn't let
someone watch a title their profile can't open.

## Join a party

- In the web app, open **Watch Party**, enter the code, and select **Join
  Watch Party**. An invite link opens the party after you sign in and choose
  a profile.
- On a Mac, open your profile at the bottom of the sidebar. Select **Watch
  Party**, enter the code or paste the invite link, then select **Join party**.
- On iPhone, iPad, Apple TV, or an Android phone or tablet, open **Watch
  Party**, enter the code or paste the invite link, and select **Join
  party**.
- On Android TV and Roku, open **Watch Party**, select **Join with a code**,
  and enter the code.

On iPhone or iPad, an invite link opens in the browser first. Select **Open in
the Silo app** to join from the app.

To get back into a party you left, open **Watch Party** again and select
**Rejoin**. Each device remembers your recent party for a day.

## Choose what to watch

Open the title picker in the party lobby. Select a movie or a series. For
a series, you can select the suggested episode or browse the seasons to
choose another one.

- **Continue Together** shows what you watched with others in a party.
  If you finished an episode, look here for the next one.
- **Continue Watching** shows your own picks. Other people in the room
  see their own list.
- On either row, choose **Hide for me** on a title to take it off that
  list. This keeps your progress and leaves everyone else's list alone.
  Choose **Undo** to bring it back.

With **Host picks**, guests can suggest titles. Once the host has picked
one, guests can select **I’m ready**. The host selects **Start for everyone**.
If Silo saved a position for the party, the host can choose **Resume at …**
or **Start from beginning**. This also works when you pick an unfinished
title from **Continue Together**.

With **Everyone votes**, select a suggestion to vote for it. The host
can start any suggestion, including the one with the most votes.

## During the party

To let guests play, pause, seek and skip an intro or recap for everyone,
open the party options. If guests can already play and pause, use the
same steps to let them seek too.

- On the web, turn on **Playback controls**.
- On Apple TV, Android TV and Roku, choose **Everyone**.
- On phones, tablets and Mac, choose **Everyone can play, pause, seek and skip intros**.

Silo remembers your choice for the next party you host, even on another device.

A brief notice shows who joined, left, paused, resumed or jumped to another
point. Everyone watches at normal speed. If someone's video stops to buffer,
the party waits briefly. If they're still loading, they catch up when they
can play. Silo keeps your chosen quality. The web, Apple and Android apps
can offer to lower it if your connection can't keep up.

To take a break, the host can choose **Stop for everyone** on the web or
**Return everyone to lobby** in the apps. When you're ready, resume at the
time shown or choose **Start from beginning**.

## When an episode ends

With **Host picks**, the next episode plays automatically by default if
everyone can watch it and their apps can load it ahead of time. A countdown
starts at 10 seconds while the players load the episode. The host can
choose **Play now** to end the countdown early. If someone is still loading
at zero, playback can wait a few more seconds.

Choose **Cancel** to keep the next episode selected in the lobby. You'll
also see it there if an app can't load episodes ahead of time or the host's
player isn't ready in time.

To wait between episodes in a **Host picks** party, open the party options.

- On Apple TV or Android TV, select **After an episode** until it reads
  **Wait for host**.
- In the other apps, turn off **Play next episode automatically**.

This choice follows your profile and leaves solo playback settings alone.

With **Everyone votes**, the next episode goes on the ballot if everyone can
play it. After a movie or the last available episode, the party returns to
the lobby to choose what to watch.

## Leave or end a party

Guests can leave at any time with **Leave** in the web app or **Leave party**
in the apps. When the host leaves, the party waits two minutes for them to
come back, then ends.

The host can end the party for everyone with **End room** in the web app,
**End party for everyone** on Roku, or **End party** in the Apple and Android
apps. An ended party can't be rejoined, so start a new one and send a new
invite.

If you join from a second device with the same profile, the party moves to
that device and the first one leaves.

If a party won't open, make sure you're signed in to the right server and
profile.
