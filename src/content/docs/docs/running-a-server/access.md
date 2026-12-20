---
slug: docs/manage-access
keywords: ["permissions", "user groups", "restrict libraries", "hide library", "parental restrictions", "block 4K"]
questions: ["How do I let guests see only some libraries?", "How do I limit how many people stream at once?", "Why did changing someone's group do nothing?", "How do I cap download speed for my users?", "How do I stop guests from playing 4K?", "What can guests watch with transcoding turned off?"]
title: Set access and limits
description: Give people the right libraries and permissions without editing every account separately.
---

Start with an access group for people who should have the same libraries and limits. Change one account only when it needs an exception.

Administrator accounts cannot belong to access groups. Group policies apply only to regular user accounts.

## Create an access group

1. Open **Admin > Users > Access Groups** and choose **New group**.
2. Name the group, for example `Guests`, and create it.
3. Open the group. Under **Libraries & playback**, choose the libraries and playback quality it can use.
4. Review **Downloads**, **Requests**, **Concurrent streams**, and **Profiles**. Under **Permissions**, choose which permissions member accounts may receive.
5. Choose **Save changes**.

Use **Default for new users** only if this should become the starting group for future accounts. Check its library access before making it the default.

A group permission only makes the permission available. Turn on **Marker Editing** or **Metadata Curation** for each account that needs it; both the group and the account must allow the action.

## Assign a person to the group

1. Open **Admin > Users**, open the person, then choose **Access & limits**. The pencil on their row opens this tab directly.
2. Choose **Edit** under **Library access**, select the group in **Access group**, then choose **Save**.
3. Check the limits on the **Playback & streaming** and **Downloads** cards.

An account can override its group. If a group change seems to have no effect, look for values tagged **CUSTOM**.

Each value on **Access & limits** is tagged with where it comes from. **GROUP** means the access group, and **CUSTOM** means a value set on this account. **DEFAULT** means Silo's built-in default: full access for an administrator, and the server's defaults for an account without a group.

### Add or move several members at once

A group's page has a **Members** section listing its accounts. Use it to add several people to the group, or to move some of its members to another group.

To add people to the group:

1. Open **Admin > Users > Access Groups** and open the group.
2. Under **Members**, choose **Add users**. The list shows every regular account outside this group, with its current group or **No group** beside the name. Administrator accounts aren't listed. Search by username or email to find someone.
3. Select the accounts and choose **Add selected**. The button shows how many you've selected, such as **Add 2 selected**.
4. The confirmation calls this a move, such as **Move 2 users to Guests?**. Check it, then choose **Move**.

To move members to another group:

1. Open **Admin > Users > Access Groups** and open the group they're in now.
2. Under **Members**, select the checkbox beside each person to move.
3. Choose the destination in **Move to group...**, then choose **Move selected**. The button shows how many you've selected.
4. Check the confirmation, then choose **Move**.

The confirmation groups the accounts by the group they're leaving, or no group, and shows the old and new value of each inherited setting that changes, such as **Libraries** or **Request limit**. Settings set on a person's own account stay as they are. The new access applies right away, and nobody is signed out. Silo saves the change when you confirm, so you don't need to choose **Save changes**.

Silo changes the accounts one at a time. If some fail, the others keep their new group, and a list under **Members** names each account that failed and why. For example, `This account changed after you confirmed. Check the change and try again.` means someone else changed that account, such as its group, while you were working. Check the account before you try again.

After a failed move, those members stay selected with the same destination, so choose **Move selected** again to retry. After a failed add, they're already selected the next time you open **Add users**.

## Choose limits that fit the task

Stream bitrate limits use **Mbps** in the web forms. Choose **Unlimited**, a preset, or **Custom** and enter a value such as `8` for 8 Mbps. This is a per-stream limit. Values below 1 Mbps trigger a low-quality warning.

The bitrate limit caps the stream's bitrate, not the speed of the network connection. If a file is over the limit, Silo converts it. If it can't, it tries another version that fits, and refuses playback only when neither works.

**Maximum playback quality** sets the highest resolution a person can play. **Standard** hides 4K and higher versions (an account shows this as **1080p**), **4K** allows 4K and lower, and **Any** allows every resolution. Set it for a group in its **Libraries & playback** section.

To give one account its own limit, open its **Access & limits** tab, choose **Edit** on **Playback & streaming**, and set **Max quality** to **Custom** with the limit you want. Then choose **Save**. The account's limit replaces the group's, even when it allows more. A profile can also set **Maximum playback quality** under **Access** in the [profile editor](/docs/profiles#in-the-web-app). It takes effect only when it's lower than the account's limit.

When every version of a movie is above the limit, the Silo apps leave the movie out of that person's library pages, search, Home and **For You** rows, server collections, and smart personal collections. Jellyfin-compatible apps leave it out of library browsing, search, and Latest.

Silo checks every library the person can use, so a movie in your 4K library stays listed when another of their libraries holds a 1080p copy, and that copy plays. If you've turned off **Show versions from all libraries** in **Admin > Settings > Library & Metadata**, they need to open the movie from the library that holds that copy.

The movie stays in their favorites, watchlist, watch history, and personal manual and synced-list collections, including ones shared with them. Opening it from there, or from a link, shows no version to play. It appears again once a version within the limit is added to a library they can use, though Home rows that hid it show it only after they next refresh.

When every version of an episode is above the limit, the Silo apps leave the episode out of that person's season lists, Next Up, Continue Watching, and Recently Added. It appears once a version within the limit is added to a library they can use, and Next Up waits for it rather than skipping to a later episode. Jellyfin-compatible apps leave it out of season lists and Next Up. If you keep 4K and 1080p copies in separate libraries that everyone can use, limit accounts that shouldn't stream 4K to **Standard** on their group or **1080p** on the account. A new episode then shows up for them when its 1080p copy arrives.

**Max streams** limits simultaneous playback. **Max transcodes** limits how many streams can re-encode video at once.

If you run more than one API server, each one counts **Max streams** and **Max transcodes** on its own, so with two servers an account limited to 1 stream can play 2 at once. Setting [rate limiting](/docs/configuration#rate-limiting) counters to **Shared via Redis** doesn't change this.

To turn off video transcoding for the whole server, use **Video transcoding** on [**Admin > Playback > Settings**](/docs/playback#choose-and-test-acceleration). For a group, turn off **Allow video transcoding** under **Concurrent streams**. For one account, open its **Access & limits** tab, choose **Edit** on **Playback & streaming**, and set **Video transcoding** to **Custom**, then **Off**. Then choose **Save**.

With video transcoding off, the Silo apps play another version of the title when a device can't play a file's video. That version must play without video transcoding, be within the person's quality limit, and be in a library they can use. If no version fits, the title doesn't play. If the viewer picks a file in [**Version**](/docs/watch-movies-and-series#choose-a-version-before-playback), Silo plays only that file, so it has to play without video transcoding.

When an account has audio transcoding off as well as video, the same goes for audio: a device that can't play a file's audio plays another version whose video and audio it can play as it is. If Silo knows the language of the selected audio track, the other version must have audio in that language. For a group, turn off **Allow audio transcoding** under **Concurrent streams**. For one account, set **Audio-only transcoding** to **Custom**, then **Not allowed**, on the same card and choose **Save**.

**Max profiles** sets how many household profiles each member account can have. A new group starts at 5, and you can set any whole number from 1 up. Accounts without a group, and administrator accounts, can have 5 unless you give them their own limit. To give one account its own limit, open its **Access & limits** tab, choose **Edit** on **Sign-in & role**, and set **Profiles allowed** to **Custom**. **Default** uses the group's limit again. Lowering a limit doesn't remove profiles: an account over the new limit keeps them but can't add another until it has fewer than the limit.

Download permission and permission to create transcoded downloads are separate controls. Request access is also separate from the request quota and approval rules in [Requests](/docs/manage-requests).

**Marker Editing** and **Metadata Curation** let a trusted user correct media in the libraries they can access, without making them a server administrator.

## Limit downloads

Set download limits in **Admin > Downloads > Settings**. They apply to downloads from the Silo web and mobile apps and from [Jellyfin-compatible apps](/docs/jellyfin-apps). Download counts apply only to downloads saved in the mobile apps.

1. Turn on **Allow downloads**.
2. Set **Server bandwidth** in Mbps to cap all downloads combined.
3. Expand **Advanced**. Under **Per user**, set **Per-user bandwidth** in Mbps. Each account gets this much, shared by all of its downloads and profiles. When both bandwidth limits are set, the lower one wins.
4. In the same place, set **Downloads at once per user**, **Downloads per period**, and **Period length**.
5. Save. New limits apply within about 30 seconds. With Redis, bandwidth changes also reach downloads that are already limited within about 5 seconds. Without Redis, they reach those downloads when a later download request makes the server reload its settings, at most every 30 seconds. A download that started with both bandwidth limits off keeps running without a limit.

If you run more than one API server, download counts are shared across all of them. With [Redis](/docs/configuration#external-postgresql-and-redis), so are the bandwidth limits: an account limited to 2 Mbps gets at most 2 Mbps in total, whichever servers and [proxy nodes](/docs/transcode-nodes) its downloads use. If a proxy node can't get its share from the main server, it applies the limits on its own until it can, so until then the total can go over the limit. Without Redis, each server applies the bandwidth limits on its own, and proxy nodes don't deliver downloads while either limit is set. The API server sends them itself, so the limit holds however many proxy nodes you run.

If Redis stops responding for more than 10 seconds, limited downloads from an API server stop instead of running without a limit. The Silo mobile apps retry on their own and usually continue from where they stopped. If a download still shows as failed once Redis is back, follow the [steps for your device](/docs/downloads#watch-and-manage-downloads). In a web browser or a Jellyfin-compatible app, start the download again.

**Downloads at once per user** counts the downloads Silo is still [preparing a copy](/docs/download-storage) for, which it does when someone picks a smaller quality or a file their device can't play. A download at original quality doesn't count, and neither does one whose copy is ready or one an app is already transferring. To limit how fast downloads run, set the bandwidth limits.

**Downloads per period** counts the downloads an account added within the last **Period length**, such as `24h`. Failed or cancelled downloads don't count, and removing a download frees its place.

## Check household restrictions

Account access determines which libraries the household can use. The primary
profile can use all of them, and **Restrict libraries** can narrow that for the
other profiles. Profile restrictions cannot grant access to libraries the
account cannot use.

The household's primary profile can configure **Maximum content rating**,
**Maximum advisory age**, **Restrict libraries**, and
[**Hide titles with tags**](/docs/profiles#hide-titles-with-tags) in the web
profile editor.
See [Set parental controls](/docs/profiles#set-parental-controls) for the steps.
When both rating limits are set, titles must pass both.

**Titles with no age rating**, in **Admin > Libraries > Settings**
under **Maturity limits**, decides whether profiles with a content-rating limit see
titles that have no rating or are marked Not Rated (`NR`). **Hide from profiles
with a ceiling** is the default; **Show to every profile** lets them through.
A rating Silo can't read stays hidden from those profiles either way.

Missing advisory ages are handled per profile instead: the profile's **Hide
titles without an advisory age** switch applies when **Maximum advisory age**
is set.

A profile's rating and advisory-age limits don't apply to the titles in a
server collection the primary profile has
[allowed for it](/docs/profiles#allow-a-server-collection-above-a-profiles-limit).
The profile's library limits and
[hidden tags](/docs/profiles#hide-titles-with-tags) still apply.

Check the active profile when testing access. Use a regular household account
and its restricted profile: administrator accounts have broader authority.
