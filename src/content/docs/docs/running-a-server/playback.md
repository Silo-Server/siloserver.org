---
slug: docs/playback
keywords: ["hardware transcoding", "hardware acceleration", "GPU", "NVIDIA", "NVENC", "Intel Quick Sync", "QuickSync", "QSV", "VAAPI", "AMD", "4K", "HDR tone mapping", "FEL", "DV7", "encoder preset", "encoding speed"]
questions: ["How do I make Silo use my graphics card?", "Why does Activity show SW instead of hardware?", "Why is my CPU maxed out when converting 4K?", "Why don't my chapters show preview pictures?", "Why is there no picture when I hover over a skip marker?", "Do I need transcoding on to play Dolby Vision profile 7 rips?"]
title: Set up transcoding and chapter previews
description: Give Silo access to a GPU and check whether it is used during playback.
---

Transcoding converts media when a client cannot play the original file or needs a lower quality stream. Test direct playback first. You only need GPU setup when your server converts video often enough for the CPU load to matter.

## Give the container access to your GPU

These steps are for the default Linux Docker installation. Install the host driver first. For NVIDIA, also install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html).

For Intel or AMD devices exposed through `/dev/dri`, add these lines to the `silo` service in your Compose file. The repository's Compose files have them commented out, so you can uncomment them instead:

```yaml
    devices:
      - /dev/dri:/dev/dri
```

For NVIDIA, add or uncomment these instead. `video` gives FFmpeg the NVIDIA encoding libraries; without it, FFmpeg sees the GPU but encodes on the CPU:

```yaml
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: ${NVIDIA_GPU_COUNT:-1}
              capabilities: [gpu, compute, utility, video]
```

Use only the lines that match the host. They give Silo one NVIDIA GPU. To give it more, set `NVIDIA_GPU_COUNT` in `.env`, for example `NVIDIA_GPU_COUNT=2`. With `docker run`, pass an Intel or AMD device with `--device /dev/dri:/dev/dri`.

Silo runs as the `PUID` account, and the container adds that account to the groups that own the devices you pass in. A device owned by group `0` (root) is skipped, so Silo can't open it. Unprivileged LXC containers show passed-through devices that way unless the host gives them a group, such as `gid=` on the `devN` entry in Proxmox.

Older setups add the GPU with a separate overlay file, such as `docker-compose.vaapi.yml`, listed in `COMPOSE_FILE`. Those keep working. The server repository no longer has them, so if you switch to its current Compose file, use the lines above and remove the overlay from `COMPOSE_FILE`.

During a quiet period, check and apply the configuration. Recreating Silo interrupts active playback.

```sh
docker compose config --quiet
docker compose up -d
```

## Choose and test acceleration

1. Open **Admin > Playback > Settings**.
2. Leave **Video transcoding** on and set **Hardware acceleration** to **Auto**. Save and follow any restart notice. With **Video transcoding** off, Silo never re-encodes video, but it still repackages files and converts audio. The Silo apps can [play another version](/docs/manage-access#choose-limits-that-fit-the-task) of a title whose video a device can't play.
3. Check the line under **Hardware acceleration**. It names the detected hardware, such as **Detected VA-API on /dev/dri/renderD128**, or shows **No supported graphics hardware found**.
4. Start a video on a client, then choose a lower quality that makes Silo convert the video.
5. Open **Admin > Insights**, which opens on the **Activity** tab. The session shows the encoder in use, such as **HW VAAPI**, **HW QSV**, or **SW** for software.
6. Check picture, audio, seeking, and subtitles on the client.

If Silo finds no hardware or the session shows **SW**, check the host driver, the device mount, and the Silo logs. Test HDR files separately from ordinary video.

With separate [transcode nodes](/docs/transcode-nodes), the detected hardware comes from a node and the line ends with **(transcode node)**. Check each node's **Acceleration** block in **Admin > Playback > Nodes**.

## After a driver or device change

A single server checks its hardware again when it restarts: run `docker compose restart silo`.

For a node in **Admin > Playback > Nodes**, use its re-probe button instead: the magnifier icon in the node's header, just left of the pencil. A node keeps reporting an encoder that passed its test until it re-probes or restarts, even after the hardware stops working. Re-probe a node after you:

- upgrade, downgrade, or reinstall its GPU driver
- change [which GPU devices its container can open](#give-the-container-access-to-your-gpu)
- replace FFmpeg at the same path
- see a [**Drift**](/docs/node-status#hardware-markers) marker and want to check whether it still applies

Re-probing tests the node's hardware again with real test encodes and updates its **Acceleration** block when it finishes. It doesn't restart the node or reload its configuration. On an idle node it can take a couple of minutes.

Silo refuses a re-probe while the node is using its encoder: for playback, a prepared download, or thumbnail extraction. The message reads "Node reprobe was refused or could not be confirmed". Disable the node or wait for its work to end, then try again. If the test can't finish, the node keeps its previous report, and running it again is safe.

After you fix a GPU, you don't need to re-probe: the node notices on its own within about 15 minutes. Re-probe to check it straight away. Then play something that needs conversion to test the whole path.

## Choose a transcode preset

**Transcode preset**, under **Transcoding** on **Admin > Playback > Settings** just below **Hardware acceleration**, sets whether Silo favors speed or picture quality when it converts video for streaming:

- **Speed** favors faster conversion, so more streams fit on the same CPU or GPU, with a less detailed picture.
- **Balanced**, the default, sits between the two.
- **Quality** favors a more detailed picture, but each stream takes more CPU or GPU work.

Try **Speed** if conversions can't keep up when several people watch at once, and **Quality** if your hardware has room to spare. The preset applies on the main server and on [transcode nodes](/docs/transcode-nodes). Converted [downloads](/docs/downloads#choose-a-quality) and HDR video that Silo [converts for an SDR screen](#convert-hdr-for-sdr-screens) use their own fixed settings, whatever the preset.

After you save, Silo uses the new preset for each conversion it starts, without a restart. To try it on a video that's already playing, start the video again.

## Allow 4K and HEVC output

Both settings are under **Transcoding** on **Admin > Playback > Settings**. On a new server, **Allow 4K transcoding** is on and **Allow HEVC encoding** is off. Each applies to streaming and to converted [downloads](/docs/downloads#choose-a-quality).

- **Allow 4K transcoding** lets Silo convert 4K video, which is heavy work for most hardware and especially for a server without a GPU. Turn it off if 4K conversions can't keep up. While it's off, a 4K title streams only to clients that can play its video as it is, and downloads of it use **Original**. Converted downloads of other titles stop at 1080p.
- **Allow HEVC encoding** converts video to HEVC for devices that can play HEVC streams. HEVC gives a sharper picture at the same bitrate, so the smallest download quality can reach 540p instead of 480p. Other devices keep H.264. The setting only covers converted video: a device that plays an HEVC file as it is, or after Silo repackages it, plays it the same way with the setting off.

After turning on **Allow HEVC encoding**, play something that needs conversion on a device that plays HEVC, and check the session on the **Activity** tab of **Admin > Insights**. **SW** means the CPU is encoding: a GPU that converts to H.264 can't always encode HEVC, and Silo then encodes HEVC on the CPU. A GPU that tone-maps HDR video keeps doing that part. If the CPU load is too much, turn the setting off. The change applies to playback that starts after you save; streams already playing keep their codec.

With [transcode nodes](/docs/transcode-nodes#convert-to-hevc-on-nodes), Silo checks each node's HEVC support separately.

## Convert Dolby Vision profile 7 to profile 8.1

Silo can stream a Dolby Vision profile 7 file, common among UHD Blu-ray rips, as profile 8.1 to an app and device that play profile 8.1 but not profile 7. It repackages the file and converts the Dolby Vision metadata as it streams, so the TV still shows Dolby Vision. There's no setting to turn on.

Silo doesn't re-encode the video, so the conversion uses little CPU and works with **Video transcoding** off. It keeps the HDR10 base layer and drops the enhancement layer, the second video layer in a profile 7 file. A file with a full enhancement layer loses the extra picture detail that layer adds.

If the app can play the original file and convert profile 7 itself, Silo sends the original file instead. The Silo apps for Apple and Android devices can do this on supported devices. When profile 8.1 isn't an option, Silo can still play the HDR10 base layer, without Dolby Vision, on a device that supports HDR10. [Jellyfin-compatible apps](/docs/jellyfin-apps) don't get the profile 8.1 conversion.

## Convert HDR for SDR screens

When a device can't show HDR, Silo converts HDR video to SDR while transcoding. This is called tone mapping. Two settings under **Transcoding** on **Admin > Playback > Settings** allow it, and both are on by default:

- **Enable Hardware HDR Tone Mapping** uses a GPU on the main server or a transcode node, once Silo has tested that it can tone-map.
- **Enable Software HDR Tone Mapping** uses the CPU. It works without a GPU, but it's a heavy task for the CPU.

With both on, Silo uses the GPU when it can and the CPU otherwise. With both off, Silo doesn't convert HDR video: an HDR title plays only on devices that can play it as it is, and downloads of it use **Original**.

For measured tone-mapping speed and accuracy across GPUs and CPUs, see our [Silo FFmpeg benchmarks](/news/silo-ffmpeg-benchmarks).

## Limit how far ahead Silo converts

**Throttle transcoding**, under **Transcoding** on **Admin > Playback > Settings**, pauses a conversion once it is far enough ahead of the client and resumes it as the client catches up. This saves CPU, GPU, and disk space when someone pauses or stops watching. It's on by default. **Buffer ahead**, which appears while throttling is on, sets how far ahead Silo converts, 300 seconds by default and at least 60.

## Use complete playlists for copied video

**Complete playlists for copied video**, under **Advanced** in **Transcoding** on **Admin > Playback > Settings**, is experimental and off by default. When Silo repackages a file without converting its video, the player normally gets a playlist that grows as Silo copies the video, and some players handle that badly: Safari, for example, can stop partway through. With the setting on, Silo lists every segment when playback starts, using the file's keyframes.

It applies when Silo copies the video of an MKV or WebM file for most devices. Other streams play as they do with the setting off. Before leaving it on, test playing, seeking, and switching audio on the devices you use. If a title stops partway, start it again, and turn the setting off if that keeps happening.

## Limit connection speed tests

The Silo apps test each device's connection so that **Auto** can choose a quality that fits before playback starts. Both settings are under **Connection speed tests** on **Admin > Playback > Settings**:

- **Automatic speed tests**, on by default, lets apps run a short test when they need a new reading for a device on its network, or need to compare a [direct connection](/docs/direct-connections) with the usual route. Each automatic test downloads up to 100 MB, or up to 200 MB when it compares the two. Turn it off to save bandwidth. Viewers can still run **Test speed** in their [settings](/docs/preferences#test-your-connection-speed). It downloads up to 1 GB, or up to 1.5 GB on Android when it also tests a direct connection.
- **Keep a reading for** sets how long a reading lasts, from 1 to 30 days, 7 by default. Apps test again once their reading is older.

Silo limits how many tests run at once and how much each account downloads in tests, and asks apps to try again later beyond that. Apps don't test on mobile data or metered networks, or while something plays.

Speed tests take the same route as playback. If media goes through [proxy nodes](/docs/transcode-nodes), update them along with the main server: an older proxy node can't run speed tests.

## Generate chapter thumbnails

**Generate chapter thumbnails** makes an image for each chapter and each [skip marker](/docs/markers) in a file. The web player shows chapter images in its **Chapters** menu, and both kinds on the seek bar. A chapter image is taken a few seconds into the chapter and a marker image at the marker's start, so a file without chapters still gets marker images. Silo stores them in [artwork storage](/docs/s3-storage#choose-artwork-storage), on local disk or in S3.

1. Edit the library under **Admin > Libraries**.
2. Open **Advanced**, turn on **Generate chapter thumbnails**, and save. Each video library has its own switch, and it stays unavailable until artwork storage is set up.
3. Let background generation run. Silo also queues a title's images when someone plays it, and checks for missing images every six hours. If online markers are set to **Fetch when needed** in [marker settings](/docs/markers#choose-how-markers-are-found), Silo makes their images once it looks the markers up, usually when someone plays the title.
4. Play a title with chapters or skip markers in the web player. If it has chapters, open **Chapters** to see their images. On a touch screen or in a narrow window, **Chapters** is under **More player options**.
5. Hover over or drag along the seek bar to see the image for the chapter or marker there. If the library also makes [seek previews](/docs/timeline-previews), the seek bar shows those once they've loaded.

Turning the switch off stops Silo making new images for that library. Unlike seek previews, it doesn't delete the images already made, so the player keeps showing them.

With [**Hardware acceleration**](#choose-and-test-acceleration) set up, Silo can extract the images on the GPU. To make them on a [transcode node](/docs/transcode-nodes) instead, set **Generate chapter thumbnails on** under **Preview images** on **Admin > Playback > Settings**. Until an enabled, healthy transcode node is connected, that setting sits under **Advanced** and its node options are unavailable.

### HDR chapter thumbnails

Silo converts frames from HDR video to SDR for these images. Two settings under **Advanced** in **Preview images** on **Admin > Playback > Settings** control this. They also cover the card image Silo takes for an extra with no image file beside it, and the [poster it takes from a frame](/docs/local-metadata#if-a-movie-has-no-poster) of a movie with no poster.

- **HDR handling** makes images from HDR files when set to **Generate when possible**, the default. To skip those files, choose **Skip HDR and Dolby Vision** and save. After you switch back, the skipped images appear within about six hours, or later when many are waiting.
- **Software HDR tone mapping**, on by default, lets Silo convert on the CPU when the GPU can't. It's separate from the setting with the same name under **Transcoding**. With it off, Silo skips HDR files its GPU can't convert.

With [**Hardware acceleration**](#choose-and-test-acceleration) set up, Intel and NVIDIA GPUs can convert HDR images using the FFmpeg in Silo's Docker image, and so can a [Mac transcode node](/docs/mac#convert-video-with-the-macs-hardware). AMD GPUs can't, and neither can FFmpeg from a Linux distribution.

### If previews don't appear

Check that the file has chapters or skip markers and that **Generate chapter thumbnails** is on for its library. HDR files are skipped when **HDR handling** is set to **Skip HDR and Dolby Vision**, or when **Software HDR tone mapping** is off and the GPU can't [convert HDR](#hdr-chapter-thumbnails). If artwork can't be saved, check free space and permissions for local artwork storage, or the bucket credentials and endpoint for S3.

Chapter menus and skip buttons work while previews are missing. Silo retries failed previews on its own, so a file that failed once can fill in later. To see why a file was skipped, filter **Admin > Logs > Server Log** by the `chapterthumbs` component.
