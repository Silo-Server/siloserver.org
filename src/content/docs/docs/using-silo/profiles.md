---
slug: docs/profiles
keywords: ["kids profile", "child profile", "parental controls", "PIN lock", "family members", "rating exception", "profile icon", "profile photo", "block a specific movie"]
questions: ["How do I stop my kids watching R-rated movies?", "What do I do if I forgot my profile PIN?", "How do I make the app ask who's watching every time?", "Why can't I add a new profile?", "Can my kid watch one collection above their age limit?", "How do I hide one show from my kid's profile?"]
title: Profiles, PINs, and shared devices
description: Set parental controls, protect profiles with PINs, and choose how a shared device opens Silo.
---

Each profile keeps its own watch progress, lists, and preferences. The account
password signs the household in; a four-digit PIN locks one profile. Library
access set by the server administrator applies to every profile.

The **primary profile** is the first profile on the account. Only the primary
profile can add, edit, and delete profiles, set parental controls, and change
the account password. That applies to a server administrator's account too:
its other profiles, including a kids profile, can't manage profiles. If the
primary profile has a PIN, Silo asks for it before you manage profiles. The
primary profile can't be deleted.

A server administrator can also manage an account's profiles, including their
PINs, on the account's **Profiles** tab in **Admin > Users**.

## Switch profiles

On **Who's watching?**, choose your profile and enter its PIN if asked. To
change profiles later, open the profile menu (your profile picture) and choose
**Switch Profile**. On a shared device, look at the profile picture before you
change settings or start playing something.

After five wrong PINs within five minutes, Silo locks that profile for five
minutes on every device, including Jellyfin apps that sign in with the PIN.
Until the lock ends, even the right PIN is refused. The web app says
`Too many incorrect PINs.` and how many minutes are left.

## Add or edit a profile

### In the web app

On **Who's watching?**, select **Add profile** or **Manage profiles**. If the
primary profile has a PIN, enter it.

- **Add profile** opens the **New profile** form without switching profiles.
  When you save, the new profile appears on **Who's watching?**.
- **Manage profiles** switches to the primary profile and opens
  **Settings > Profiles**.

**Settings > Profiles** lists every profile with **Use** (switch to it),
**Edit**, and **Delete**. You can also open it from the primary profile's
settings. You can't delete the primary profile or the profile you're using.

1. Select **New profile**, or **Edit** on an existing profile. If you came
   from **Add profile**, the form is already open.
2. Enter a **Name**.
3. To add a PIN, enter four digits in **PIN (optional)**. On a profile that
   already has a PIN, the field is **New PIN**: type a new PIN to replace it,
   or select **Remove PIN** to clear it (**Keep existing PIN** undoes that).
4. For a child, turn on **Kids profile** and set the limits described in
   [Set parental controls](#set-parental-controls).
5. Select **Save profile**.

### On iPhone, iPad, Apple TV, and Roku

1. On **Who's watching?**, select **Add** (then **Add a profile** on Roku). If
   the primary profile has a PIN, enter it.
2. On **New Profile**, enter a name and, if you want one, a PIN under
   **PIN (optional)**.
3. For a child, turn on **Child Profile**. Choose a **Maximum content rating**
   and, if you like, turn on **Restrict libraries** and pick the libraries.
   In the Apple apps, **Child Profile** also turns off **Allow requests**;
   turn it back on if the child should be able to request titles.
4. Select **Create Profile**.

The Apple and Roku apps can't edit or delete a profile or change its PIN
afterwards. Use the web app for that.

### On Android phones, tablets, and TVs

1. On **Who's watching?**, select **Manage**, or **Add profile** to go
   straight to a new profile. If the primary profile has a PIN, enter it.
2. Select **Add profile**, or select a profile to open **Edit Profile**. While
   you manage profiles, each one shows a pencil.
3. On a phone or tablet, turn on **Require PIN** and enter a 4-digit PIN; turn
   it off to remove the PIN. On Android TV, fill in **PIN (optional)** or
   select **Remove**.
4. Choose a **Maximum rating**: the profile can watch titles at that rating
   and below, or any rating with **Any**. Under **Libraries**, keep **All
   libraries** or select **Choose libraries** and check at least one library
   the profile can browse. The primary profile must keep **All libraries**.
   For a child, turn
   on **Child Profile** first: it fills in PG and **Choose libraries** for the
   limits you haven't set yet, and turns off **Allow requests** unless you've
   changed that switch. Turning it off clears both limits and turns
   **Allow requests** back on.
5. Turn off **Allow requests** to keep the profile out of
   [requests](/docs/requests), or turn it on to let it request titles.
6. Select **Create Profile** or **Save Changes**.

### Choose a profile picture

A profile shows its initials until you pick a picture. Your server
supplies farm pictures in five groups: **Animals**, **Farmers**, **Harvest**,
**Buildings**, and **Machines**. Choose a group, then a picture. To go back to
initials, select the chosen picture again.

- In the web app, the pictures are under **Preset avatars** on
  **New profile** and **Edit profile**.
- On iPhone and iPad, on **New Profile**, tap the picture at the top and
  choose a group from **Style**. To go back to initials, tap
  **Use Initials**.
- On Apple TV and in the [Mac app](/docs/native-macos), they're under
  **Avatar** on **New Profile**.
- On Android phones, tablets, and TVs, they're under **Avatar** when you add
  or edit a profile.
- On Roku, on **New Profile**, press OK on a group under **Avatar**, move down
  to a picture, and press OK.

In the web app, you can upload your own image under **Custom upload**
instead. If the form says `Custom uploads are unavailable`, the server stores
artwork in S3 and has no
[private bucket](/docs/s3-storage#public-and-private-storage) for uploads.

Once your server is updated, a profile that had a picture from an earlier
version of Silo shows one of the farm animals, the same one on every device.
Uploaded images stay as they are.

### Forgotten PIN

Ask whoever manages the household's profiles to set a new PIN or remove it in
the web app or an Android app. If the forgotten PIN is the primary profile's,
ask the server administrator to use **Change PIN** or **Remove PIN** on the
account's **Profiles** tab in **Admin > Users**. For an administrator's
account, ask the server owner. Setting a new PIN or removing it also ends a
lock after too many wrong PINs, so nobody has to wait out the five minutes.
Don't delete the profile to get around the PIN: deleting it also removes its
watch history and preferences.

## Set parental controls

The web app has every parental control. The Apple and Roku apps can set a
content rating and library limit when creating a child profile, and the Apple
apps can also set **Allow requests** when creating any profile. The Android
apps can set all three on any profile, when creating or editing it, except a
library limit on the primary profile.

In the web app, from the primary profile, open **Settings > Profiles** and
select **Edit** on the profile you want to restrict. The web app calls it a
**Kids profile**; the mobile and TV apps call it a **Child Profile**.

1. Under **Access**, turn on **Kids profile**. This fills in safer starting
   settings and turns off **Allow requests**; look over the rating, library,
   and request choices before saving.
2. Choose **Maximum content rating** and, for an extra limit,
   **Maximum advisory age**.
3. With an advisory-age limit selected, decide whether to turn on
   **Hide titles without an advisory age**.
4. Turn on **Restrict libraries** to choose which of the account's libraries
   this profile can browse. Select at least one library. The list includes
   libraries hidden on the primary profile. The primary profile doesn't have
   this switch: it can use every library the account can. To keep a library
   out of its view, open **Settings > Libraries** on the primary profile and
   turn off **Visible in navigation** for that library.
5. Leave **Allow requests** on if this profile should be able to
   [request titles](/docs/requests) the library doesn't have. Turn it off to
   keep the profile out of requests while the account's other profiles keep
   them.
6. Select **Save profile**. Switch to that profile and open a title you expect
   to see and one you expect to be hidden.

On a restricted profile, a link to a hidden title doesn't open, even one
someone shared or saved earlier. The web app shows
**This item isn't available**. A person's biography comes from metadata
providers and can name titles hidden from the profile. Those names are plain
text, not links.

Older versions of Silo let the primary profile have a library limit. Updating
the server removes it. To keep those libraries out of the primary profile's
view, turn off **Visible in navigation** for them in its
**Settings > Libraries**.

| Control | What it does |
| --- | --- |
| **Maximum content rating** | Limits titles by their movie or TV certification. Silo compares recognized ratings across national systems using viewer ages and rating tiers. |
| **Maximum advisory age** | Adds a limit from 1 to 21 using recommendations from an advisory service, such as Common Sense Media. A title with an advisory age above your limit is hidden. |
| **Hide titles without an advisory age** | With an advisory-age limit set, also hides titles that have no advisory age. When off, those titles are limited by the content rating and library settings only. |
| **Allow requests** | Lets the profile search for and request titles that aren't in the library. It's on by default. The content rating limits those titles by their US rating only, and the advisory-age limit doesn't apply to them. |

When both rating limits are set, a title must pass both. For example, an
advisory-age limit of 12 hides a title marked 13+ even if its content rating
is allowed. Episodes use their series' advisory age.

Advisory ages come from metadata providers and fill in over time as the
library updates. Until then, a title without an age is limited by its content
rating only, unless you turn on **Hide titles without an advisory age**. That
setting can leave few titles visible at first, and a newly added age can hide
a title that exceeds your limit.

Titles with no content rating are a separate case: the server's settings
decide whether they appear under a content-rating limit. See
[account access and profile restrictions](/docs/manage-access#check-household-restrictions).

### Hide titles with tags

To keep particular titles away from a profile whatever their rating,
[tag them](/docs/metadata#add-custom-tags), such as `scary`, then hide the
tag. Tagging needs a server administrator or an account with
**Metadata Curation**.

1. In the web app, from the primary profile, open **Settings > Profiles** and
   select **Edit** on the profile.
2. Under **Access**, turn on **Hide titles with tags**.
3. In the field below the switch, type a tag and press Enter, or pick one of
   the tags Silo suggests from your titles. Add at least one.
4. Select **Save profile**.

Silo hides titles with any of those tags from the profile, and the profile
can't play them. A tag on a series also hides its seasons and episodes.
Titles in [requests](/docs/requests) and on the watchlist's
[**Not in your library yet**](/docs/saved-titles#watchlist-titles-you-dont-have-yet)
tab come from TMDB and have no tags, so a tagged title can still appear there,
but the profile can't open or play it from your library.

A tag still hides a title you've allowed above the profile's rating or
advisory-age limit, including titles in an
[allowed collection](#allow-a-server-collection-above-a-profiles-limit). In a
title's **Allow for…** dialog, a profile that a tag hides shows
**Hidden by a tag**, and its box can't be ticked.

### Show advisory ages

In the web app, open **Settings > Title Pages** and, under **Age guidance**,
turn on **Show advisory age** to show the recommendation on title pages.

To show it on poster cards as well, open **Settings > Navigation & Cards**.
Under **Badges**, with **Show badges on posters** on, open
**Ratings & Certifications** and turn on **Advisory Age**. Cards then show the
age, such as `13+`, in the bottom-right corner. Titles without an advisory age
show no badge. The badge doesn't depend on **Show advisory age**; you can turn
on either one alone.

Both settings only change what's displayed; the profile's age limit applies
either way.

### Allow a server collection above a profile's limit

To let a profile watch the movies and series in a collection your server
administrator made, even ones above its rating or advisory-age limit, allow
that collection for the profile. In the web app, from the primary profile:

1. Open **Collections**, or a library's **Collections** tab. Point to the
   collection's poster and select the ⋯ button that appears in its corner. On
   the collection's own page, open **More actions** instead.
2. Choose **Allow for…**. It appears only when another profile on the account
   has a rating or advisory-age limit.
3. Tick each profile that should see the collection, or untick one to stop
   allowing it. Each change saves right away.

Each ticked profile then sees the collection's titles in search and on its
library pages, not only in the collection. Titles added to the collection
later are allowed too, and titles removed from it stop being allowed. In a
smart collection, newly matching titles are allowed after the next library
scan, or otherwise within about an hour.

An allowance lifts only the rating and advisory-age limits. Titles in a
library the profile can't use stay hidden, and so do titles with a tag the
profile [hides](#hide-titles-with-tags). The allowance pauses while the
server administrator hides the collection from its **Collections** tab, or
while your account can't use any of the collection's libraries.

To see or remove allowances, select **Edit** on the profile in
**Settings > Profiles**. **Allowed collections**, under **Allowed titles**,
lists each server collection with its title count, and says
`Paused: this server collection is hidden` while its allowance is paused.
Select the X beside a collection to stop allowing it.

### Keep a child in their profile on a shared device

A PIN stops someone from switching into a profile, but a device that opens a
profile automatically reopens it without asking for the PIN. Phones, tablets,
and the web app do that by default. A TV does it once someone chooses to
remember a profile there.

- In the Apple, Android, and Roku apps, set **Profile Selection** to **Every
  Time** (see below) so the device shows **Who's watching?** each time.
- In the web app, set **Profile at launch** to **Ask who's watching** (see
  below) so each new tab or window shows **Who's watching?**.
- On other devices, switch to the child's profile or sign out before you hand
  the device to a child.

## Choose what happens when Silo opens

### On Apple, Android, and Roku devices

In the Apple apps, on Android TV, and on Roku, open
**Settings > General > Profile Selection**. On Apple TV and Roku it's under
**PROFILE AT LAUNCH**, and on Android TV under **Profile at Launch**. On an
Android phone or tablet, open **Settings** and select **Profile Selection**
under **Preferences**.

- **Automatic** reopens the last profile used on this device, without asking
  for its PIN. This is the default, except on a new TV. On Apple TV, it uses
  the profile paired with the current Apple TV user.
- **Every Time** shows **Who's watching?** whenever you return to Silo.
- **After 1 Hour** and **After 12 Hours** show it after that long away.

When **Who's watching?** appears this way, a profile with a PIN needs it
again. The setting applies only to that device.

A new Apple TV, Android TV, or Roku starts at **Every Time**. After you choose
the first profile on it, the TV asks once whether to open that profile
automatically. **Remember** sets **Profile Selection** to **Automatic**, and
**Ask Every Time** keeps it at **Every Time**. Pressing Menu on Apple TV or
Back on Android TV and Roku does the same as **Ask Every Time**. You can change
it in Settings later. A TV that already opened a profile automatically with an
earlier version of Silo keeps doing so.

### In the web app

Open **Settings > Your Devices** and, under **This browser**, choose
**Profile at launch**:

- **Remember last profile** opens new tabs and windows with the profile last
  used in this browser. This is the default.
- **Ask who's watching** starts each new tab or window at **Who's watching?**,
  and a profile with a PIN needs it again. Reloading a tab keeps its profile,
  and tabs that are already open keep theirs.

The setting applies only to that browser.

For a lost or stolen device, see [Accounts and signed-in devices](/docs/accounts).
