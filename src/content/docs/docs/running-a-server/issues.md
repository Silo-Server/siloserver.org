---
slug: docs/manage-issues
keywords: ["problem reports", "broken file reports", "user reports", "issue tracker", "bug tracker", "reported problems"]
questions: ["Where do I see problems people reported with a movie?", "How do I tell someone their problem is fixed?", "How do I stop people reporting problems?", "Can reported problems go to my own tracker?"]
title: Manage reported issues
description: Work through the issues people report with titles, reply to them, and connect an outside issue tracker.
---

People report problems with titles, such as bad video or wrong subtitles, from the web app. [Report an issue with a title](/docs/issues) shows what they see. Issues are on by default and work with no setup. Silo keeps every issue itself, so connecting an issue tracker is optional.

Silo doesn't send administrators a notification for a new issue. Check the queue instead: **Queue** under **Issues** in the admin sidebar shows how many are open.

## Work through the queue

1. Open **Admin > Issues > Queue**. Switch between **Open**, **Resolved**, and **Dismissed**, filter by category, or search by title. To see one title's issues, open its page, open **More actions**, and choose **View Issues**.
2. Select an issue. It shows each report with the reporter's words and version, the files or folders on disk, and the **Timeline** of replies and status changes. A report sent from the player also has **Playback details**, such as the app, how it played, and the tracks in use.
3. Reply to the reporters, then resolve or dismiss the issue once you've acted on it.

Reports of the same title, version, and category join one issue, so one fix answers everyone who reported it. Reporters never see each other's reports.

To paste an issue into another tool, choose **Copy summary**. The summary leaves out reporters' names and your server's address. Its menu also copies the issue's link, the title's link, or the file paths.

### Reply to reporters

Under **Reply**, choose who gets it under **To**: **All reporters**, or **Only** one of them. Write the reply and select **Send reply**. To answer one report directly, choose **Reply** on that report. Reporters are notified of your reply.

### Resolve, dismiss, or delete an issue

Choose **Resolve** when it's fixed, or **Dismiss** when you won't act on it. You can add a **Note (optional)**. Reporters are notified and see the note. **Reopen** opens a resolved or dismissed issue again.

A reporter's **It's fixed for me** resolves an issue when nobody else reported it, and otherwise adds a note to the timeline. Reporters can also reopen their own report or withdraw it.

**Delete** removes the issue with its reports and timeline, so reporters lose their reports too. A copy in an outside issue tracker stays there.

## Turn issues off

1. Open **Admin > Issues > Settings**.
2. Turn off **Allow issues**.
3. Choose **Save**.

**Issues** and **Report an Issue** disappear for everyone, including the reports people already made, until you turn issues back on. Nothing is deleted, and the queue keeps working.

## Connect an issue tracker

Silo can also send each new issue to an outside issue tracker and keep its status in step both ways. The tracker gets the first reporter's words and name, and the report dialog tells reporters so.

A tracker comes from a [plugin](/docs/plugins). Until one is installed, **Issue trackers** says no issue tracker plugins are installed.

1. Install the tracker's plugin.
2. Open **Admin > Issues > Settings** and choose **Add tracker** under **Issue trackers**.
3. Choose the **Tracker** and give the connection a **Name**.
4. Enter the tracker's **URL** and **API key**. If the same plugin already runs one of your [request servers](/docs/manage-requests#connect-an-acquisition-service), you can pick it under **Reuse a request server's URL and API key** instead, and later changes to that server apply here too. Fill in any settings the plugin adds.
5. Choose the options you want, described below, and choose **Save**.
6. Choose **Test** on the new tracker to check that Silo can reach it.
7. Under **Send issues to**, choose the tracker in place of **Silo only**, and choose **Save**.

New issues then go to the tracker as well. If the tracker takes only some categories, its editor says which, for example "This tracker takes Video issues". Issues in other categories stay in Silo.

Some plugins add these options:

- **Match reporters by email** shares reporters' email addresses with the tracker, so it files each issue under the reporter's own account there.
- **Share comments with the tracker** also sends reporters' comments, the words of later reports that join an issue the tracker has, and your replies to all reporters. A reply to one reporter stays in Silo. Reporters see a notice under the comment box.
- **Show the tracker's messages to reporters** shows reporters the messages the tracker wrote for them, as a reply from the administrators, and notifies them. You always see every tracker message on the issue's timeline.

The last two are off until you turn them on.

Silo never shows a stored API key or secret setting again. Leave them blank when you edit the tracker to keep them. If you change the **URL**, enter the **API key** again. If you change the URL or any other setting, enter the plugin's secret settings again too.

To pause a tracker, choose **Edit** and turn off **Enabled**. Silo stops syncing with it until you turn it back on, and new issues wait for it while it's chosen under **Send issues to**. Deleting a tracker stops syncing its issues for good. They stay in Silo and in the tracker.

### Tracker status on an issue

An issue's **Issue tracker** section shows where it stands with the tracker:

- **Sending to tracker**: Silo is sending it, or is waiting to try again.
- **In tracker**: the tracker has it. **Tracker issue** links to it there.
- **Unsupported by tracker**: the tracker can't take this title, for example because it doesn't know it. Silo tries again on its own for a while.
- **Tracker failed**: Silo stopped trying. **Last error** says why.
- **No longer in tracker**: the tracker no longer has it, or the tracker was deleted or now points somewhere else. The issue stays in Silo.

On an open issue marked **Unsupported by tracker** or **Tracker failed**, fix the cause and choose **Send to tracker again**.

Silo checks a resolved or dismissed issue in the tracker for 30 days after it closes. If someone reopens it in the tracker after that, Silo doesn't notice, so reopen it in Silo as well.
