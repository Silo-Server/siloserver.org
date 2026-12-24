---
slug: docs/metadata
keywords: ["wrong poster", "wrong movie", "wrong show", "mismatched", "fix match", "identify", "incorrect title", "artwork", "cover art", "episode thumbnail", "poster keeps changing", "DVD order", "absolute numbering", "renumber episodes"]
questions: ["How do I use my own poster image for a movie?", "Why do my edited titles keep changing back?", "How do I undo my changes to an episode?", "Why are descriptions showing in English instead of my language?", "How do I switch a show to DVD order?", "Why do my sports games show season and episode numbers?"]
title: Fix metadata and choose artwork
description: Correct a match, edit a description, and keep intentional changes.
---

Fix titles, descriptions, and artwork in the web app as a server administrator. These edits change Silo's catalog, not your files. If a title is missing entirely, check the [library scan and paths](/docs/manage-libraries#files-are-missing) instead.

## Correct a wrong match

1. Open the item's details and its actions menu.
2. Select **Match Item**.
3. Check **Title** and **Year**. They start with the title and year in the item's folder and file names, not the current match, which may be the wrong one. Any IMDb, TMDB, or TVDB ID in those names fills its ID field too. Correct what's wrong, add an ID when you know the exact match, or clear **Year** to search all years. If Silo found no title in the names, the fields start with the item's current title and year.
4. If the item is in more than one library and you didn't open it from one of them, choose a **Library**. The search uses that library's metadata settings.
5. Select **Search**, then the right result, and choose **Apply Match**.
6. Reopen the item and check the title, year, artwork, and files. For a series, also check seasons and episodes.

When you choose a different title, Silo removes details from the old match that the new one doesn't have, such as a tagline. Fields you locked by editing them keep your values. For a series, matching a different show also clears your edits to its seasons and episodes, since they described the old show. Applying the match the item already has clears nothing.

Later refreshes keep the match you apply, even if an [NFO file](/docs/local-metadata) beside the media has a `<uniqueid>` for another title.

If one folder holds unrelated titles, fix the [folder layout](/docs/media-folders) first.

## Ignore an unmatched item

Ignore a movie or series that no metadata provider lists, such as a home video or a disc extra, so Silo stops trying to match it. The item stays in its library and still plays, with the title and artwork it already has. A movie with no poster still gets [a frame from its video](/docs/local-metadata#if-a-movie-has-no-poster) as one.

1. Open **Admin > Libraries**, select the **Catalog Health** tab, then **Unmatched Items**.
2. Select **Ignore** on the item's row. Only movies and series have it. The item leaves the list, and the message that confirms it offers **Undo**.

While an item is ignored, scans don't retry it or count it as unmatched, and it drops out of **Metadata Matcher**. **Quick Refresh** finishes without changing it, and refreshing a season or episode of an ignored series fails.

To see ignored items, switch the menu beside the search from **Awaiting a match** to **Ignored**. **Restore** puts an item back on the list, and Silo tries to match it again. **Match** works in both views, and a successful match ends the ignore.

An **Override** saved in [**Ambiguous Roots**](/docs/manage-libraries#resolve-ambiguous-roots) for an ignored item's folder waits until you restore the item. To identify the item straight away, use **Match**.

Renaming or moving an ignored item's file brings it back to **Unmatched Items** as a new item. So does a new version of an ignored movie added beside it.

## Change a series' episode order

Use this when a series is numbered in an order you don't want, for example aired order when your files follow the DVD release. Watch history stays with each episode, and Silo never renames or moves your files.

1. On the series' page, open its actions menu and choose **Manage**, then **Episode Order**.
2. In the window that opens, select the **Episode order** menu and choose **TVDB** or **TMDB** under **Source**. To undo a custom order later, choose **Library default** there.
3. Under **Order**, choose the one you want, such as DVD or absolute. The list shows what the provider has for that series.
4. Under **Season layout**, choose **Provider seasons** to keep them as they are, **One season** to number regular episodes from 1 with specials separate, or **Arrange myself** to build the seasons by hand.
5. Check **File naming**. It tells Silo which order the numbers in your file names follow, and the preview shows how many files it can place.
6. Choose **Apply order**, or **Save seasons** if you chose **Arrange myself**.

If Silo says the provider's plugin offers only its default order, update the [plugin](/docs/plugins#update-or-turn-off-a-plugin).

To choose TVDB or TMDB for episode order across a whole library, select **Edit** on its row in **Admin > Libraries**, open **Metadata**, set **Episode order**, and save. Silo then refreshes the library's shows and renumbers their episodes. A series with its own order keeps it.

## Change a description or title

1. On the movie's or series' page, choose **Edit Metadata** from its actions menu. It opens on the **Details** tab.
2. Change the fields you need.
3. Select **Save Changes** in the bar that appears at the bottom (**Save** on a narrow screen).

On a season or episode page, **Edit Metadata** opens its series' editor on the **Seasons & episodes** tab at that season. From an episode page, the episode's own editor opens on top.

**Edit Metadata** in a poster's menu, such as in a library grid, opens a simpler editor without these tabs. Its images are under **Images**.

Editing a lockable field locks it, so refreshes and library scans leave it alone. The field shows **locked**, and the top of the editor counts the title's locks, such as **Locked fields: 1**. To let providers update a field again, select **locked** beside it and save.

Seasons and episodes lock the same way. On the **Seasons & episodes** tab, pick a season, then choose **Edit season**, or **Edit episode** on an episode's row. On a season, the title, overview, and air date lock; an episode also locks its runtime. Season and episode numbers don't lock.

To undo all your edits at once, select **Reset to Provider** at the bottom of the **Details** tab, or of a season's or episode's own editor, and confirm with **Reset & Refresh**. This clears every lock on that movie, series, season, or episode, image locks included, and replaces your edits and chosen images with provider data. A season or episode keeps its images while **Lock all artwork** is on for its series. Resetting a series leaves its seasons' and episodes' own locks, so reset each of those on its own.

## Add custom tags

Custom tags are your own labels on a movie or series, such as `scary` or `holiday`. A profile can [hide every title with a tag you choose](/docs/profiles#hide-titles-with-tags). Server administrators and accounts with **Metadata Curation** can add them in the web app.

1. On the movie's or series' page, choose **Edit Metadata** from its actions menu.
2. Open **Tags & Genres**.
3. In **Custom tags**, type a tag and press Enter. Silo saves tags in lowercase, so `Scary` and `scary` are one tag. As you type, Silo suggests tags already on other titles.
4. Select **Save Changes** in the bar that appears at the bottom (**Save** on a narrow screen).

No metadata provider sets custom tags, so **Quick Refresh**, **Reset to Provider**, and **Match Item** leave them as they are. Seasons and episodes have no **Custom tags** field: a profile that hides a series' tag also hides its seasons and episodes.

## Choose a fallback language

When a metadata provider has no title or description in a library's **Metadata Language**, Silo uses English by default before the title's original language. For example, when an anime has no Spanish text, a Spanish library shows the series and its episodes with English titles and descriptions.

To use another language for every library, open **Admin > Libraries > Settings** and choose it in **Fallback metadata language** under **General**. Choose **Original language** to show the original language instead.

While the fallback is on, Silo picks posters in this order: the library's language, the fallback language, English, a poster without text, then any other language.

New items use the setting right away. Items already in a library change when you refresh them: choose **Refresh Metadata** from an item's actions menu and then **Quick Refresh**, or choose **Rescan Metadata** from the library's **⋯** menu in **Admin > Libraries** and then **Refresh All Metadata**.

## Translate a description

This needs a text model and **Translate descriptions** turned on in [AI Services](/docs/ai-services).

1. In **Edit Metadata**, find **Translate with AI**.
2. Choose the target **Language** and select **Translate**.
3. Wait for the result and read the translation. For a series, the job also translates season and episode overviews.

Descriptions a provider or a person already wrote in that language are kept. Turn on **Re-translate AI text** to refresh earlier AI translations as well. A provider's own translation can later replace the AI text.

### Translate library descriptions

1. In **Admin > Libraries**, select **Edit** on the library's row and open **Metadata**.
2. Under **Translate library descriptions**, choose the **Language** and select **Translate**.
3. Wait for the job to finish. Silo works through one title at a time, so a large library takes a while. Select **Stop** to cancel it.

The job translates overviews and taglines, with season and episode overviews, that are missing in that language. Descriptions that already exist in that language are kept. If a title can't be translated, Silo skips it, and if several fail in a row, the job stops. Run it again to pick up whatever is still missing. The panel appears only for a library that has been saved.

You don't have to translate a library ahead of time. To translate while people browse, use **Description translation for viewers** in [AI Services](/docs/ai-services). It translates descriptions, not the app's interface.

## Choose artwork

1. In **Edit Metadata** on a movie or series, open the **Artwork** tab.
2. In the artwork list, select the image to change: **Poster**, **Backdrop**, or **Logo**, or for a series, a season's poster or backdrop under **Season posters** and **Season backdrops**. On a narrow screen, the artwork list runs across the top.
3. Select a new image, then choose **Apply Poster**, **Apply Backdrop**, or **Apply Logo** in the bar at the bottom. The image changes right away. **Discard** drops your choice.

Choosing an image locks that image alone, so refreshes keep it while providers can still update the title's other images. The lock icon on each image in the artwork list shows whether it's locked. Select it to unlock the image and let the next refresh replace it, or to lock an image you didn't choose. A season's image lock counts on that season, shown on the **Seasons & episodes** tab, not in the series' **Locked fields**.

**Lock all artwork**, next to the artwork list, locks every image on the title at once, and on a series, every season's and episode's image too. While it's on, the icons on single images can't be changed. **Unlock all artwork** turns it off, and images you locked one by one stay locked.

Only administrators can choose or upload images. An account with [**Metadata curation**](/docs/manage-access#create-an-access-group) can see the current artwork and lock or unlock it, including with **Lock all artwork**.

A badge on each image names where it comes from, such as **TMDB**. A movie or series also offers the artwork stored beside its files, marked **LOCAL** and listed first, so a title with no provider match can still use its own [artwork](/docs/local-metadata#add-artwork). When the images come from more than one source, buttons such as **All**, **LOCAL**, and **TMDB** appear above the images. Select one to show only that source's images.

To use your own image, select the poster, backdrop, or logo in the artwork list and choose **Upload** above the images. Pick a JPEG, PNG, or WebP file of up to 10 MiB. The upload takes effect immediately and locks that image, as choosing one does. It then appears among the images marked **LOCAL** and **Current**. Silo doesn't keep an upload after you apply another image in its place, so to go back to it, upload the file again. Silo stores uploads in its artwork storage, not in your media folders. Uploading works whether or not **Save provider artwork to storage** is on.

If images don't appear, check [artwork storage](/docs/s3-storage).

### Choose an episode still

1. In **Edit Metadata** on the series, open **Seasons & episodes** and pick the season.
2. Choose **Change still** on the episode's row.
3. Under **Stills**, select a still and choose **Apply Still**, or choose **Upload** to use your own image. The still changes right away, and **Cancel** doesn't undo it.

Each episode metadata provider offers only the one still it has for the episode, so to use any other image, upload it. Choosing or uploading a still locks it. After you've opened an episode's editor, a lock icon appears on its still in the episode list. Select it to unlock the still. While **Lock all artwork** is on for the series, the icon can't be changed.

### Season backdrops

A season's backdrop comes from a metadata provider that has backdrops for seasons, or from one you apply. The season page shows it in place of the series backdrop, and so do the Continue Watching and Next Up cards for the season's episodes.

While a season's backdrop isn't locked, a **Quick Refresh** of the series or of that season, or a new match from **Match Item**, replaces it with the provider's. When no provider has one, Silo removes it and the season shows the series backdrop. A refresh that only fills in missing details leaves a stored season backdrop alone, and so does a refresh where a season provider fails.

### Remove a season backdrop

1. In **Edit Metadata** on the series, open the **Artwork** tab and find the season's backdrop: the row with the season's name and **Backdrop**.
2. If you see **Unlock all artwork**, choose it first, and lock any other image you want to keep, since the refresh can replace every image that isn't locked on its own. Then, if the row's lock icon shows locked, select it to unlock the backdrop.
3. Select **Refresh metadata**, the circular arrow at the top of the editor.

Afterward the season shows its provider's backdrop if there is one, or the series backdrop. If a season provider fails or doesn't list that season, the old backdrop stays. If that backdrop came from a wrong match, [correct the match](#correct-a-wrong-match). Edits you've locked on the series stay.

## Refresh metadata

Choose **Refresh Metadata** from the item's actions menu:

- **Quick Refresh** keeps the item and updates it from providers. Use it for ordinary updates.
- **Complete Refresh** clears the match and rebuilds the item from disk, which can give it a new ID or type. Use it only to repair an item.

Provider order and language belong to **Admin > Libraries**. For metadata stored beside your own files, use [NFO sidecars](/docs/local-metadata).

## Sports libraries from Sportarr

The **Sportarr Metadata** plugin lists each league as a series and its games and events as episodes. To set it up:

1. [Install the plugin](/docs/plugins#install-from-the-catalog) from the **Catalog** tab in **Admin > Integrations > Plugins**.
2. In **Admin > Libraries**, select **Edit** on the sports library's row and open **Metadata**.
3. Under **Provider Priority**, check `sportarr` for series, seasons, and episodes, then select **Save Changes**.

Sportarr numbers a league's games like a TV season, so a game's code reads like `S2026E296`. With version 1.0.6 or later of the plugin, the web, Apple, and Android apps show the game's date in its place, such as Nov 20, 2026: on Home and Continue Watching cards, in the season's episode list, on the episode page, in the player, and when you pick a game in Watch Party.

Games still sort and play next by number, and a game with no date keeps its number. Each game is dated by its day in Sportarr's broadcast time zone, the date Sportarr also puts in file names, so an evening game in the Americas isn't dated a day late.

Only series the plugin matched show dates. A series that takes its details from [NFO files](/docs/local-metadata) without the plugin keeps its season and episode numbers. If a league matched another provider, [correct its match](#correct-a-wrong-match) and choose the result marked `sportarr`.

### After the Sportarr plugin updates

Once the plugin is at 1.0.6 or later, whether it [updated itself](/docs/plugins#update-or-turn-off-a-plugin) or you updated it, refresh the library. This replaces dates stored before the update, which can be a day late, and switches its episodes to dates.

1. In **Admin > Libraries**, open the ⋯ menu on the library's row and choose **Rescan Metadata**.
2. Choose **Refresh All Metadata**. A large library can take hours.

An **Air Date** you locked in **Edit Metadata** keeps your value, and so does a date from an NFO file while **Local metadata (NFO + artwork)** is on for the library.

## Cast and crew details

Silo fills in bios, photos, and birth dates for cast and crew from metadata providers in the background. It starts with people it has never looked up, newest first, so the cast of a title you just added appears soon. Opening a person's page looks them up right away if their details are missing.

Silo looks each person up again after 90 days, even if the provider had no bio for them. If no provider knows a person, Silo stops looking them up in the background after three tries. Opening their page still looks them up.

To change how fast the background lookups go, open **Admin > Libraries > Settings**, open **Advanced** under **Scanning**, and set **Person lookups per minute**. The default is 120. Lower it if a provider limits how often Silo can ask; raise it if your library is large and you want details sooner. The limit applies to each Silo server, so with several `api` servers each one looks up that many. Opening a person's page doesn't count toward it. The change applies without a restart.

If a provider says Silo is asking too often, Silo pauses background lookups for up to 15 minutes and then carries on by itself.
