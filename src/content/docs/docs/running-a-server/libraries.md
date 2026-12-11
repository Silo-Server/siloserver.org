---
slug: docs/manage-libraries
keywords: ["TV shows", "add media", "empty library", "no media found", "rescan", "VIDEO_TS", "BDMV", "movie shows as episode", "scan queue", "movies disappeared", "drive unplugged"]
questions: ["How do I add my movies folder?", "Why is my library empty after scanning?", "Can I put movies and shows in one library?", "Can Silo play ISO files or DVD folders?", "How do I stop a scan that's running?", "Will Silo delete my movies if a drive disconnects?"]
title: Add and manage libraries
description: Choose a library type, add media folders, and check their scans.
---

A library is a set of media folders with its own metadata settings. Manage libraries in the web app as a server administrator.

**Admin > Libraries** has three tabs:

- **Libraries** lists your libraries, with each one's status, last scan, and actions.
- **Scan Activity** shows the scans and metadata refreshes that are running or queued.
- **Catalog Health** lists items and folders that need your attention, such as **Unmatched Items** and **Ambiguous Roots**.

On a narrow screen, each library is a card. Its scan button reads **Scan Library**, and **Edit** is in its **⋯** menu.

## Add a library

1. [Prepare your folders](/docs/media-folders). In Docker, find the path inside the container, for example `/mnt/media/movies`.
2. Open **Admin > Libraries** and select **Add Library**.
3. Enter a name and choose **Movies**, **Series**, or **Mixed**. Add the folder under **Folders**. You can add more than one folder for the same type.
4. Review **Metadata Language** and **Provider Priority**. Where providers have no text in that language, Silo uses the [fallback language](/docs/metadata#choose-a-fallback-language). [Local metadata](/docs/local-metadata) is on by default and always comes first. TMDB and TVDB are installed by default. Keep the providers you want checked, most preferred first. To add another provider, [install its plugin](/docs/plugins).
5. Select **Create Library**. Silo starts the first scan on its own, and the library's status shows it while it runs.

When the scan finishes, open the library and play one title.

## Choose a library type

Use **Movies** for films, **Series** for episodic video, or **Mixed** to scan
both in one library. Silo decides whether each item in a Mixed library is a
movie or an episode from its folders and filename, so separate libraries give
more predictable results.

In a Mixed library, put every episode in a `Season 01` or `Specials` folder.
Silo checks each file in this order:

1. A file inside a season folder is an episode.
2. A file in a folder with a TMDB or IMDb ID, such as
   `Movie Name (2024) {tmdb-12345}`, is a movie. A TVDB ID alone doesn't count.
3. A file with a season and episode code, such as `S01E02` or `1x02`, is an
   episode.
4. Any other file is a movie.

So a file named only by air date, or only `E03`, outside a season folder is a
movie in a Mixed library. A [season pack folder](/docs/media-folders#series)
such as `Show.Name.S01.COMPLETE` needs a show folder around it.

| Client | Mixed video libraries |
| --- | --- |
| Web | Creates and browses Mixed libraries |
| Android phone and tablet | Classifies Mixed as a Video library |
| iPhone, iPad, and Apple TV | Mixed libraries are included under Movies and Series |

Audiobook, ebook, and comic libraries are Beta. See the
[audiobook library setup](/docs/audiobook-libraries) and
[ebook and comic setup](/docs/ebooks). For **Podcasts** and **Music**, see
[Podcasts and music](/docs/podcasts-and-music).

## Files are missing

Make sure the host disk or network mount is available before scanning again. A folder that exists but is empty often means a disconnected drive. Silo pauses cleanup for a folder it can't open or that's completely empty, but when only some files go missing, their titles can be deleted within 24 hours. See [How long Silo keeps missing titles](#how-long-silo-keeps-missing-titles).

To check that Silo can reach every folder in a library, choose **Verify Mounts** from the library's **⋯** menu. The result appears under it in the menu.

For Docker, compare `MEDIA_ROOT` with the library's folders. Select the library's path or folder count to open them. If the host's `/srv/media/movies` is mounted at `/mnt/media/movies`, enter `/mnt/media/movies` in Silo. Silo also needs read permission on the files and permission to open their parent folders.

Silo adds only the [video file types](/docs/media-folders#file-types) it supports. Remux DVD and Blu-ray folders and `.iso` images into a single file first.

If files are found but identified incorrectly, rename them using the [naming guide](/docs/media-folders) or use [Match Item](/docs/metadata#correct-a-wrong-match).

### How long Silo keeps missing titles

When a scan can't find a title's last file, the title drops out of browsing and search at once. Silo keeps a missing movie, show, or audiobook for 24 hours from that scan. If a scan finds the file again in that time, the title returns as it was, with its watch progress, metadata edits, artwork, and collections. After 24 hours, a scan deletes the title if its file is still missing, and a file that returns later is matched as a new title. Ebooks and comics are deleted as soon as a scan misses their files.

The web app has no control for the 24 hours. To change it, send `PUT /api/v2/admin/settings/scanner.file_removal_grace` through the [admin API](/docs/api) with `If-Match: *` and a body such as `{"value": "72h"}` or `{"value": "7d"}`, then restart Silo. `0` deletes missing titles at once.

Silo deletes no titles from a library folder that looks like lost storage: one it can't open or that doesn't respond, or one that's completely empty while Silo still has titles from it. The same goes for a library where a scan finds no media files at all. Files a scan can't read, for example because of a permission error, aren't treated as missing either, and the row shows **Partial scan**.

When Silo pauses cleanup, the library's row in **Admin > Libraries** shows a warning. **Empty root guarded** means a scan found no media files in the whole library, and comes with **Scan found 0 media files for this library. Cleanup was paused to avoid accidental deletion.** **Root unreachable** means a folder can't be opened, or one of several folders is empty. Reconnect the storage and scan again.

If you emptied the folder on purpose, choose **Confirm Cleanup** from the library's **⋯** menu, select **Confirm**, then scan the library. That scan removes the titles from folders that came up empty. Titles in a folder Silo can't reach are still kept.

Silo can't tell lost storage from deleted files when only part of a library folder is gone. If one drive behind a pooled or merged folder fails, or a mount inside a library folder drops and leaves an empty folder behind, Silo treats those files as deleted, and the removal times above apply. A mount that is itself one of the library's folders is protected like any other.

## Resolve ambiguous roots

Set the type and title of a folder Silo can't classify on its own under **Ambiguous Roots**. Silo lists a folder there when its names don't settle what it holds, for example episode files that don't name their show, or a folder and file that name different titles, as in `On Fire (2024)/Soul on Fire (2025) [WEBDL-1080p].mkv`. For a title conflict like that one, you can instead add a [provider ID](/docs/media-folders#provider-ids) to the folder name.

1. Open **Admin > Libraries**, select the **Catalog Health** tab, then **Ambiguous Roots**.
2. Choose the library. Each folder is listed under **Root** with the **Type** Silo guessed, its **Confidence**, and the number of **Files**. To find a folder, filter by path, title, or sample file.
3. Select **Override** beside the folder. If its files already belong to several items, saving an override requires splitting them first: select **Resolve** to open the item, then choose **Split Versions** from the item's **More** menu (⋮). In **Split Versions**, the title search uses the library of the files you select. If they're in more than one library, choose a **Library** first.
4. Set **Type** to **Movie** or **Series**. Fill in **Title** and **Year**, or a **TMDB ID**, **IMDb ID**, or **TVDB ID** if you know it. **Note** is for your own record of why.
5. Select **Save Override**, then [scan](#scan-or-refresh) the library. Saving doesn't scan; the folder changes at the next scan, and later scans keep the override.

**Remove Override** in the same dialog returns the folder to automatic detection.

## Scan or refresh

**Scan** finds new and changed files in the library folders. **Rescan Metadata** asks metadata providers again about items already in the library. Scan for a new file or an edited [NFO file](/docs/local-metadata); refresh for an updated description or poster from an online provider.

After the first scan, Silo watches library folders on local disks and scans a new or changed file within seconds, so you rarely need **Scan**. For a library on a network share, set up an [autoscan source](/docs/autoscan#autoscan-sources) after a normal scan succeeds. [Keep libraries up to date](/docs/autoscan) covers both.

To refresh, choose **Rescan Metadata** from the library's **⋯** menu, then one of:

- **Refresh Missing Metadata** for matched items that are missing an overview or artwork, failed a refresh, or were never refreshed.
- **Refresh All Metadata** to fetch every item again, except items you've [ignored](/docs/metadata#ignore-an-unmatched-item). A large library can take hours. Locked fields and artwork stay as they are.

While a scan or refresh runs, a bar above the list shows it, for example **1 running**. To stop every running and queued scan in the library, select **Stop** on its row. To stop a refresh, choose **Stop Metadata Refresh** from its **⋯** menu. To see everything that's running or queued, select **View queue**, or the status on the library's row, to open **Scan Activity**.

## Hide or remove a library

To hide a library from browsing and skip its scans, for example while a media disk is offline, select **Edit** on its row, turn off **Enabled**, and select **Save Changes**.

To remove a library from Silo, choose its delete item from the **⋯** menu, such as **Delete Movies**, then confirm with **Delete**. This can't be undone. [Back up](/docs/backup-restore) first if you might want it back. Deleting and recreating a library doesn't fix a failed scan.
