---
slug: docs/home-sections
keywords: ["homepage", "front page", "carousel", "featured banner", "spotlight", "hubs", "home layout", "rearrange rows", "fulfilled requests"]
questions: ["How do I change the rows on the main page?", "How do I add a trending row for everyone?", "Why is the critically acclaimed row empty?", "Can next episodes get their own row?", "Can Home show everything I tagged in Sonarr or Radarr?"]
title: Curate the home screen
description: Add and arrange the rows everyone sees on Home and library pages.
---

Sections are the rows people browse on Home and above each library's grid. Use **Admin > Libraries > Home Sections** to choose them and their order for everyone.

## Add a row

1. Open **Admin > Libraries > Home Sections** and choose the page: **Home** or a library.
2. Choose **Add row**.
3. Pick a kind of row from the tabs, or search for one, for example `trending` or `Christmas`. Under **Collections & smart rows**, **A collection** shows a collection and **Smart row** builds a row from rules.
4. Check the preview, then change the **Row name** if you want. **More options** sets the **Number of titles** and whether the row is the **Hero banner**. A hero banner also has **Show in the apps**, which is on by default.
5. Choose **Add row**. New rows go to the bottom of the page.

The rows Silo starts with, such as **Continue Watching** or **Recently Added in Movies**, show their names in each viewer's [app language](/docs/preferences#change-the-app-language) until you rename them. A row you add shows its **Row name** as you saved it.

On a library page, **Add to these library pages** also adds the row to other libraries' pages in the same step. The add button then counts the pages, for example **Add to 3 pages**. Each page gets its own copy, so you can change or remove it there later. For a row that's already on a page, open its action menu and choose **Add to other libraries…**.

To show a collection as a row, you can also start from the collection: see **Rows that show it** in [Create server collections](/docs/manage-collections#create-a-collection).

**Trending worldwide** shows what's trending on TMDB, but only titles already in your libraries. Use **Period** to choose **Today** or **This week**, and **Show** to choose **Both**, **Movies**, or **TV shows**. **Both** is the default. A **Movies** or **TV shows** row picks from the same trending list as a **Both** row, so it can show fewer titles than a [TMDB chart](/docs/manage-collections#follow-a-list-with-a-synced-list) synced list set to movies or TV shows.

Two rows show requested titles once they're available:

- **Your requests**, under **Keep watching**, shows each profile its own [requests](/docs/manage-requests), so one row covers every profile. A profile sees the row once one of its requests is available.
- **Recently requested**, under **What's new**, shows the newest titles anyone on your server requested, but not who requested them.

A season request counts once every requested season is available. Neither row shows a title the viewer's library access or profile restrictions hide. While requests are off, **Add row** doesn't offer them and existing ones are hidden.

### Build a row from a Sonarr or Radarr tag

Silo reads the tags in a title's [NFO file](/docs/local-metadata) as its keywords, so a smart row can follow a Sonarr or Radarr tag. In Sonarr or Radarr, open **Settings > Metadata**, choose **Kodi (XBMC) / Emby**, turn on **Enable** (it's off by default), check **Series Metadata** in Sonarr or **Movie Metadata** in Radarr, and choose **Save**. They write each title's NFO file, with its tags, the next time they scan it; **Refresh & Scan** on a title's page does it now. Silo reads NFO files unless **Local metadata (NFO + artwork)** is off for the library. To show the titles with one tag:

1. In **Add row**, choose **Smart row** under **Collections & smart rows**.
2. Choose **Add rule**, pick **Keyword** and **is**, and type the tag, for example `4k-remux`. Case doesn't matter, but the tag has to match the whole keyword.
3. Check the preview, then choose **Add row**.

When a title's NFO lists tags, those replace the keywords from its metadata provider; titles without NFO tags match on the provider's keywords. A tag you add later shows once Sonarr or Radarr rewrites the NFO and Silo applies the change, as in [When changes don't appear](/docs/local-metadata#when-changes-dont-appear). A [smart collection](/docs/manage-collections#create-a-collection) takes the same rule.

## Change the order or turn a row off

Drag a row to move it. Changes save right away. The switch on each row turns it on or off for everyone, and a row that's off keeps its settings.

A row's action menu has **Edit row…**, **Use as hero banner**, **Move to top**, **Move to bottom**, and **Delete row…**. The web app shows the hero banner as a banner at the top of Home and of a library's **Recommended** tab. On Home, the [native Mac app](/docs/native-macos) does too, and the other apps show it as a regular row.

To show the hero banner only in the web app, choose **Edit row…**, open **More options**, turn off **Show in the apps** under **Hero banner**, then choose **Save**. The apps then don't get the row at all, and the rows list tags it **Hero banner · Web only**, or **Web-only hero** on a phone. Library pages have the same switch for their hero row.

When the row stops being the hero banner, **Show in the apps** turns back on and the apps show it as a regular row again. That happens when you choose **Stop using as hero banner**, turn **Hero banner** off in **Edit row…**, use another row as the hero banner, or add a [starter pack](/docs/manage-collections#add-a-starter-pack) with **Also use the pack's hero banners** on.

To change several rows at once, open **More** and choose **Select rows**. You can then turn them on or off, or delete them together.

## Restore the default rows

Open **More** and choose **Restore defaults…** to put back the rows Silo starts with on that page. Rows that show a collection are removed, but the collections stay. Turn on **Also reset every profile's Home**, or the same switch for a library page, to also clear what each profile hid, renamed, moved, or added there.

## Set Next Up for every profile

Below the rows, **Next Up defaults for every profile** sets two Home preferences for each profile that hasn't chosen its own:

- **Next up episodes**: **With Continue Watching** keeps the next episode of each show someone is watching in **Continue Watching**. **Separate row** gives those episodes their own **Next Up** row.
- **Show new episodes first** moves a show someone has caught up on to the front of **Continue Watching** and **Next Up** when a new episode or season arrives.

Each control saves as soon as you change it. The defaults apply on Home and library pages, and **Show new episodes first** also orders **Next Up** in [Jellyfin-compatible apps](/docs/jellyfin-apps). Until you change them, profiles get **With Continue Watching** with **Show new episodes first** off.

## What profiles can change

Profiles can still hide, rename, or reorder these rows, and add their own, in [**Settings > Home Screen**](/docs/home-and-calendar#change-your-home-rows). They can also choose their own **Next up episodes** and **Show new episodes first**, and Silo uses those instead of the defaults above. If a change shows for one profile but not another, that profile has changed the row, its page's order, or one of those settings itself.

To fix one profile's rows yourself, open **Admin > Users**, select the person, choose **Preferences** and then the profile, and use its **Home sections** card, as in [Fix a profile's home screen](/docs/help-a-user#fix-a-profiles-home-screen). The card covers Home only, not library pages. **Reset to default** asks you to confirm, then puts that profile's Home back to the order and visibility set here and removes rows the profile added. Other profiles keep their changes.

Profiles can also [change their rows in the apps](/docs/home-and-calendar#change-your-home-rows): Home and library pages in the Apple apps, and Home only in the Android apps.

## A row is missing or empty

Check that the row is on the page you're looking at and that its switch is on. Then check the collection or rules it uses, and the viewer's library access and profile restrictions.

Rows that pick titles by rating, such as **Critically Acclaimed**, show only titles that enough people have rated on TMDB. Silo gets those vote counts from the TMDB plugin, version 1.2.25 or later, when a title's metadata refreshes, so these rows can be short or empty until then. To fill in every count at once, choose [**Rescan Metadata**](/docs/manage-libraries#scan-or-refresh) from each library's **⋯** menu in **Admin > Libraries**, then **Refresh All Metadata**. When nothing matches a row, its preview in **Add row** or **Edit row** says what it looks for.

Recommendation rows show results from the [recommendation jobs](/docs/recommendations).
