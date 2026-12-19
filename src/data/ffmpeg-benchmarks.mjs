// Structured benchmark data for the Silo FFmpeg tone-mapping and subtitle report.
// Every figure here comes from measured runs against libplacebo v7.360.1 and
// full 4K-to-720p H.264 transcodes (plus 1080p SDR subtitle workloads).

export const PSNR_SCALE_MAX = 65;

export const stackLegend = [
  { key: "silo", label: "Silo v8.1.3-silo3", shortLabel: "Silo" },
  { key: "emby", label: "Emby 4.11.0.22", shortLabel: "Emby" },
  { key: "before", label: "Silo before", shortLabel: "Before" },
];

export const tonemapPlatforms = [
  {
    id: "nvidia-cuda",
    label: "NVIDIA CUDA",
    heading: "NVIDIA CUDA / NVENC (Linux)",
    hardware: "AMD Ryzen 9 9950X, NVIDIA GeForce RTX 5080 16 GB, driver 595.91.07",
    encoder: "h264_nvenc (-rc:v vbr -preset p2 -rc-lookahead 0 -cq:v 23 -b:v 0, 10 s)",
    beforeStack: "jellyfin-ffmpeg 8.1.3 (tonemap_cuda + scale_cuda)",
    embyStack: "Emby 4.11.0.22 (8.0-emby_2026_11_06_r1)",
    siloStack: "Silo v8.1.3-silo3 (silo_tonemap_cuda fused)",
    fpsScaleMax: 550,
    rows: [
      {
        signal: "HDR10",
        before: { fps: 479.7, cpu: 36.8, psnr: 37.68, ssim: "0.99502" },
        emby: { fps: 505.5, cpu: 35.6, psnr: 48.71, ssim: "0.99825" },
        silo: {
          fps: 500.0,
          cpu: 36.7,
          rssMb: 500.3,
          psnr: 52.09,
          ssim: "0.99929",
          note: "57.44 dB on natural scenes (first 6 keyframes)",
        },
      },
      {
        signal: "HLG",
        before: { fps: 483.1, cpu: 37.1, psnr: 18.80, ssim: "0.96766" },
        emby: { fps: 494.6, cpu: 33.0, psnr: 52.72, ssim: "0.99843" },
        silo: { fps: 500.0, cpu: 35.8, rssMb: 499.8, psnr: 60.39, ssim: "0.99938" },
      },
      {
        signal: "HDR10+",
        before: { fps: 319.6, cpu: 53.1, psnr: 38.54, ssim: "0.98918" },
        emby: { fps: 328.4, cpu: 54.6, psnr: 49.41, ssim: "0.99667" },
        silo: { fps: 328.8, cpu: 49.3, rssMb: 505.1, psnr: 58.81, ssim: "0.99907" },
      },
      {
        signal: "Dolby Vision P5",
        before: { fps: 304.6, cpu: 55.8, psnr: 32.72, ssim: "0.97754" },
        emby: { fps: 307.7, cpu: 53.8, psnr: 46.06, ssim: "0.99588" },
        silo: { fps: 296.3, cpu: 51.9, rssMb: 489.2, psnr: 58.26, ssim: "0.99916" },
      },
    ],
  },
  {
    id: "intel-arc-qsv",
    label: "Intel Arc QSV / OpenCL",
    heading: "Intel Arc A310 LP QSV / OpenCL (Linux)",
    hardware: "Intel Xeon Gold 6254 (16 vCPU, 16 GB), Intel Arc A310 LP (DG2, small BAR / no ReBAR)",
    encoder: "h264_qsv (-preset veryfast -async_depth 1 -bf 0 -look_ahead 0 -global_quality 23, 10 s)",
    beforeStack: "jellyfin-ffmpeg 8.1.3 (tonemap_opencl)",
    embyStack: "Emby 4.11.0.22 (OpenCL QSV; VAAPI decode with QSV encode on DV P5)",
    siloStack: "Silo v8.1.3-silo3 (silo_tonemap_opencl fused)",
    fpsScaleMax: 420,
    rows: [
      {
        signal: "HDR10",
        before: { fps: 381.1, cpu: 151.6, psnr: 36.18, ssim: "0.99470" },
        emby: {
          fps: 272.8,
          cpu: 104.8,
          psnr: 50.78,
          ssim: "0.99884",
          note: "QSV hardware tone mapping: 145.1 fps, 19.19 dB",
        },
        silo: {
          fps: 335.2,
          cpu: 141.8,
          rssMb: 506.4,
          psnr: 58.71,
          ssim: "0.99940",
          note: "VPL runtime: 333.3 fps; VAAPI H.264: 337.1 fps (Emby OpenCL VAAPI: 185.7 fps)",
        },
      },
      {
        signal: "HLG",
        before: { fps: 378.6, cpu: 148.2, psnr: 19.02, ssim: "0.96890" },
        emby: {
          fps: 272.8,
          cpu: 105.4,
          psnr: 55.76,
          ssim: "0.99908",
          note: "QSV hardware tone mapping fails: device failed (-17)",
        },
        silo: { fps: 337.1, cpu: 139.2, rssMb: 505.9, psnr: 60.33, ssim: "0.99953" },
      },
      {
        signal: "HDR10+",
        before: { fps: 273.4, cpu: 150.4, psnr: 37.17, ssim: "0.98814" },
        emby: { fps: 235.7, cpu: 123.9, psnr: 53.07, ssim: "0.99815" },
        silo: { fps: 237.6, cpu: 140.6, rssMb: 514.1, psnr: 57.96, ssim: "0.99888" },
      },
      {
        signal: "Dolby Vision P5",
        before: { fps: 205.2, cpu: 130.8, psnr: 32.49, ssim: "0.97812" },
        emby: {
          fps: 136.3,
          cpu: 95.0,
          psnr: 47.52,
          ssim: "0.99629",
          fallbackBadge: "QSV decode failed (-22); VAAPI decode",
          note: "hevc_qsv decode failed (-22). Shown run uses VAAPI decode, OpenCL tone mapping, and QSV encode.",
        },
        silo: {
          fps: 153.9,
          cpu: 103.2,
          rssMb: 505.8,
          psnr: 56.07,
          ssim: "0.99891",
          note: "VPL runtime: 149.1 fps; VAAPI H.264: 150.0 fps",
        },
        compareNote: "vs Emby VAAPI-decode fallback",
      },
    ],
  },
  {
    id: "apple-metal",
    label: "Apple Silicon Metal",
    heading: "Apple Silicon VideoToolbox Metal (macOS)",
    hardware: "Apple M4 Max (16-core CPU, 64 GB), macOS 27.2.1",
    encoder: "h264_videotoolbox (-profile:v high -b:v 2000k -maxrate 2000k -bufsize 4000k, 10 s)",
    beforeStack: "Homebrew ffmpeg-full 9.0.1 (scale_vt)",
    embyStack: "Emby 4.11.0.22 (VideoToolbox)",
    siloStack: "Silo v8.1.3-silo3 (silo_tonemap_vt fused)",
    fpsScaleMax: 420,
    rows: [
      {
        signal: "HDR10",
        before: { fps: 394.3, cpu: 62.9, psnr: 31.22, ssim: "0.99418" },
        emby: { fps: 216.8, cpu: 44.4, psnr: 42.56, ssim: "0.99358" },
        silo: {
          fps: 314.7,
          cpu: 37.9,
          rssMb: 335,
          psnr: 52.11,
          ssim: "0.99932",
          note: "57.44 dB on natural scenes (first 6 keyframes)",
        },
      },
      {
        signal: "HLG",
        before: { fps: 386.0, cpu: 64.0, psnr: 17.65, ssim: "0.95582" },
        emby: { fps: 208.8, cpu: 43.6, psnr: 43.21, ssim: "0.99354" },
        silo: { fps: 314.5, cpu: 37.6, rssMb: 335, psnr: 60.55, ssim: "0.99941" },
      },
      {
        signal: "HDR10+",
        before: { fps: 264.8, cpu: 61.3, psnr: 39.73, ssim: "0.99168" },
        emby: {
          fps: 182.0,
          cpu: 41.6,
          psnr: 41.01,
          ssim: "0.98827",
          note: "bt2390 (st2094-40: 187.7 fps, 43.1% CPU, 41.66 dB, SSIM 0.98896)",
        },
        silo: {
          fps: 261.5,
          cpu: 35.1,
          rssMb: 348,
          psnr: 58.67,
          ssim: "0.99905",
          note: "st2094-40: 59.24 dB, SSIM 0.99917",
        },
      },
      {
        signal: "Dolby Vision P5",
        before: {
          status: "unsupported",
          statusLabel: "Unsupported",
          note: "scale_vt doesn't support Dolby Vision Profile 5",
        },
        emby: { fps: 170.4, cpu: 40.6, psnr: 38.20, ssim: "0.98745" },
        silo: { fps: 210.8, cpu: 34.2, rssMb: 351, psnr: 58.92, ssim: "0.99926" },
      },
    ],
  },
  {
    id: "linux-cpu-avx512",
    label: "Linux CPU AVX-512",
    heading: "Linux CPU software AVX-512",
    hardware: "AMD Ryzen 9 9950X",
    encoder: "libx264 (-preset superfast -crf 23 -profile:v high -level 4.1 -x264-params sync-lookahead=0:rc-lookahead=0:sliced-threads=1, -threads 8 decode / -threads 16 -filter_threads 16, 5 s)",
    beforeStack: "jellyfin-ffmpeg 8.1.3 (tonemapx)",
    embyStack: "Emby 4.11.0.22 (software tone mapping)",
    siloStack: "Silo v8.1.3-silo3 (silo_tonemap fused)",
    fpsScaleMax: 380,
    rows: [
      {
        signal: "HDR10",
        before: { fps: 350.5, cpu: 1290, psnr: 34.12, ssim: "0.99434" },
        emby: { fps: 320.6, cpu: 1611, psnr: 39.55, ssim: "0.98694" },
        silo: { fps: 328.9, cpu: 1362, rssMb: 508, psnr: 51.86, ssim: "0.99925" },
      },
      {
        signal: "HLG",
        before: { fps: 337.9, cpu: 1257, psnr: 18.98, ssim: "0.96891" },
        emby: { fps: 312.7, cpu: 1572, psnr: 39.78, ssim: "0.98647" },
        silo: { fps: 331.3, cpu: 1362, rssMb: 509, psnr: 59.26, ssim: "0.99934" },
      },
      {
        signal: "HDR10+",
        before: { fps: 146.7, cpu: 920, psnr: 37.46, ssim: "0.99220" },
        emby: { fps: 160.6, cpu: 1307, psnr: 37.40, ssim: "0.97482" },
        silo: { fps: 142.3, cpu: 978, rssMb: 614, psnr: 57.03, ssim: "0.99872" },
      },
      {
        signal: "Dolby Vision P5",
        before: { fps: 93.0, cpu: 1081, psnr: 27.36, ssim: "0.96807" },
        emby: { fps: 191.2, cpu: 1085, psnr: 32.49, ssim: "0.95683" },
        silo: { fps: 168.1, cpu: 1038, rssMb: 651, psnr: 56.98, ssim: "0.99897" },
      },
    ],
  },
  {
    id: "apple-cpu-neon",
    label: "Apple Silicon CPU NEON",
    heading: "Apple Silicon CPU software NEON (macOS)",
    hardware: "Apple M4 Max (16-core CPU, 64 GB), macOS 27.2.1",
    encoder: "libx264 (-preset superfast -crf 23 -profile:v high -level 4.1 -x264-params sync-lookahead=0:rc-lookahead=0:sliced-threads=1, -threads 8 decode / -threads 16 -filter_threads 16, 5 s)",
    beforeStack: "Homebrew ffmpeg-full 9.0.1 (tonemap=hable)",
    embyStack: "Emby 4.11.0.22 (high quality preset; fast preset in row notes)",
    siloStack: "Silo v8.1.3-silo3 (silo_tonemap fused)",
    fpsScaleMax: 600,
    rows: [
      {
        signal: "HDR10",
        before: { fps: 248.7, cpu: 891, psnr: 32.83, ssim: "0.99197" },
        emby: {
          fps: 210.7,
          cpu: 979,
          psnr: 48.79,
          ssim: "0.99837",
          note: "fast preset: 328.2 fps, 1105% CPU, 48.14 dB",
        },
        silo: { fps: 486.1, cpu: 910, rssMb: 507, psnr: 51.83, ssim: "0.99925" },
      },
      {
        signal: "HLG",
        before: { fps: 264.2, cpu: 857, psnr: 31.77, ssim: "0.99002" },
        emby: {
          fps: 231.3,
          cpu: 1074,
          psnr: 52.86,
          ssim: "0.99859",
          note: "fast preset: 325.3 fps, 1066% CPU, 51.52 dB",
        },
        silo: { fps: 558.0, cpu: 988, rssMb: 507, psnr: 59.13, ssim: "0.99935" },
      },
      {
        signal: "HDR10+",
        before: {
          fps: null,
          speedStatus: "Not timed",
          psnr: 37.22,
          ssim: "0.98962",
          note: "Quality scored on the same keyframes; speed not timed",
        },
        emby: {
          fps: null,
          speedStatus: "Not timed",
          psnr: 50.01,
          ssim: "0.99715",
          note: "high quality preset scored on the same keyframes; speed not timed",
        },
        silo: {
          fps: 185.0,
          cpu: 917,
          rssMb: 638,
          psnr: 56.78,
          ssim: "0.99867",
          note: "st2094-40: 57.60 dB",
        },
      },
      {
        signal: "Dolby Vision P5",
        before: {
          status: "unsupported",
          statusLabel: "Unsupported",
          note: "Homebrew ffmpeg-full has no Dolby Vision RPU tone-map filter",
        },
        emby: {
          fps: 165.5,
          cpu: 874,
          psnr: 46.80,
          ssim: "0.99680",
          note: "fast preset: 214.9 fps, 830% CPU, 45.35 dB",
        },
        silo: { fps: 162.6, cpu: 757, rssMb: 647, psnr: 57.86, ssim: "0.99913" },
      },
    ],
  },
];

export const subtitleBenchmarks = {
  fpsScaleMax: 1050,
  cpuScaleMax: 240,
  rows: [
    {
      workload: "NVIDIA NVENC: HDR10 4K60 to 720p + ASS",
      shortLabel: "NVENC HDR10 4K to 720p",
      build: "v8.1.3-silo3",
      before: { fps: 418.7, cpu: 79.0, path: "hwdownload + CPU subtitles + hwupload_cuda" },
      emby: { fps: 493.2, cpu: 39.1, path: "GPU overlay" },
      silo: {
        fps: 495.9,
        cpu: 44.6,
        rssMb: 513.9,
        path: "silo_subtitles_cuda (GPU, zero download)",
      },
    },
    {
      workload: "NVIDIA NVENC: 1080p SDR60 + ASS",
      shortLabel: "NVENC 1080p SDR60",
      build: "v8.1.3-silo2",
      before: { fps: 479.0, cpu: 224.6, path: "CPU subtitles" },
      emby: { fps: 987.1, cpu: 57.4, path: "GPU overlay" },
      silo: {
        fps: 985.6,
        cpu: 69.1,
        path: "silo_subtitles_cuda (GPU, zero download)",
        note: "Measured on v8.1.3-silo2; filter code is identical in v8.1.3-silo3",
      },
    },
    {
      workload: "Apple VideoToolbox: HDR10 4K to 720p + ASS",
      shortLabel: "VideoToolbox HDR10 4K to 720p",
      build: "v8.1.3-silo2",
      before: { fps: 388.6, cpu: 83.3, path: "scale_vt + CPU subtitles" },
      emby: {
        fps: 190.3,
        cpu: 47.0,
        path: "overlay_vt GPU",
        altNote: "CPU subtitles: 163.2 fps, 58.8% CPU",
      },
      silo: {
        fps: 311.6,
        cpu: 52.6,
        path: "silo_subtitles_vt (Metal GPU)",
        note: "Measured on v8.1.3-silo2; silo_subtitles_vt is identical in v8.1.3-silo3 (silo_tonemap_vt was updated in v8.1.3-silo3)",
      },
    },
    {
      workload: "Apple VideoToolbox: 1080p SDR 8-bit + ASS",
      shortLabel: "VideoToolbox 1080p SDR",
      build: "v8.1.3-silo2",
      before: { fps: 390.6, cpu: 131.7, path: "CPU subtitles" },
      emby: {
        fps: 365.9,
        cpu: 45.5,
        path: "overlay_vt GPU",
        altNote: "CPU subtitles: 403.9 fps, 52.1% CPU",
      },
      silo: {
        fps: 406.7,
        cpu: 58.1,
        path: "silo_subtitles_vt (Metal GPU)",
        note: "Measured on v8.1.3-silo2; silo_subtitles_vt is identical in v8.1.3-silo3 (silo_tonemap_vt was updated in v8.1.3-silo3)",
      },
    },
    {
      workload: "Intel Arc A310 QSV: HDR10 4K60 to 720p + ASS",
      shortLabel: "Arc A310 QSV HDR10 4K to 720p",
      build: "v8.1.3-silo3",
      before: { fps: 151.3, cpu: 114.4, path: "CPU libass" },
      emby: {
        fps: 263.7,
        cpu: 108.7,
        path: "OpenCL QSV GPU overlay",
        altNote: "OpenCL VAAPI: 170.6 fps, 88.7% CPU",
      },
      silo: {
        fps: 145.3,
        cpu: 106.4,
        rssMb: 526.2,
        path: "CPU libass (no OpenCL GPU subtitle filter)",
      },
    },
  ],
  parity: [
    {
      filter: "silo_subtitles_cuda",
      workload: "HDR10 4K60 to 720p + ASS",
      psnr: "70.90 dB",
      ssim: "0.999994",
    },
    {
      filter: "silo_subtitles_cuda",
      workload: "1080p SDR60 + ASS",
      psnr: "69.19 dB",
      ssim: "0.999983",
    },
    {
      filter: "silo_subtitles_vt",
      workload: "HDR10 4K to 720p + ASS",
      psnr: "60.30 dB",
      ssim: "0.99998",
    },
  ],
};

export const testMedia = [
  {
    signal: "HDR10",
    clip: "IEC Broadcast UHD 59.94p HDR10",
    file: "IEC_Broadcast_UHD_5994p_HDR10_HEVC_AAC_v1-0.MP4",
    format: "3840x2160 HEVC Main 10 (yuv420p10le), 59.94 fps (60000/1001)",
    color: "BT.2020 PQ (smpte2084), TV range",
    size: "613.0 s, 953.5 MB",
    linuxKeyframes: "30, 80, 130, 180, 230, 280, 330, 380, 430, 480, 530, 580",
    macosKeyframes: "31, 81, 131, 181, 231, 281, 332, 382, 432, 482, 532, 582",
  },
  {
    signal: "HLG",
    clip: "IEC Broadcast UHD 59.94p HLG",
    file: "IEC_Broadcast_UHD_5994p_HLG_HEVC_AAC_v1-0.MP4",
    format: "3840x2160 HEVC Main 10 (yuv420p10le), 59.94 fps (60000/1001)",
    color: "BT.2020 HLG (arib-std-b67), TV range",
    size: "613.0 s, 938.3 MB",
    linuxKeyframes: "30, 80, 130, 180, 230, 280, 330, 380, 430, 480, 530, 580",
    macosKeyframes: "31, 81, 131, 181, 231, 281, 332, 382, 432, 482, 532, 582",
  },
  {
    signal: "HDR10+",
    clip: "HDClub HDR10+ Profile B",
    file: "hdr10-plus_profile-b_eac3joc.mkv",
    format: "3840x2160 HEVC Main 10 (yuv420p10le), 23.976 fps (24000/1001)",
    color: "BT.2020 PQ (smpte2084) + ST 2094-40 dynamic metadata, TV range",
    size: "50.07 s, 97.4 MB",
    linuxKeyframes: "1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23",
    macosKeyframes: "1, 3, 5, 7, 9, 11, 14, 16, 18, 20, 22, 24",
  },
  {
    signal: "Dolby Vision P5",
    clip: "Sol Levante (Dolby Vision Profile 5)",
    file: "dolby-sol-levante-p5-4k.mp4",
    format: "3840x2160 HEVC Main 10 (yuv420p10le), 24 fps",
    color: "IPTPQc2 full range (pc) + RPU metadata",
    size: "263.08 s, 289.8 MB",
    linuxKeyframes: "10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120",
    macosKeyframes: "7, 17, 28, 39, 50, 61, 71, 82, 93, 104, 115, 125",
  },
];

export const testSystems = [
  {
    environment: "Linux x86-64 desktop (NVIDIA CUDA and CPU AVX-512)",
    hardware: "AMD Ryzen 9 9950X, NVIDIA GeForce RTX 5080 16 GB",
    drivers: "NVIDIA driver 595.91.07",
    builds:
      "Silo FFmpeg v8.1.3-silo3 (v8.1.3-silo2 for 1080p SDR subtitles), jellyfin-ffmpeg 8.1.3, Emby Server 4.11.0.22 (8.0-emby_2026_11_06_r1), libplacebo v7.360.1",
  },
  {
    environment: "Linux x86-64 container (Intel Arc QSV / OpenCL)",
    hardware: "Intel Xeon Gold 6254 (16 vCPU, 16 GB RAM), Intel Arc A310 LP (DG2, small BAR / no ReBAR)",
    drivers:
      "Debian Trixie: intel-media-va-driver-non-free 25.2.3, libvpl2 2.14.0, libmfx-gen1.2 25.1.4, intel-opencl-icd 26.18.38308.1, IGC 2.34.4",
    builds:
      "Silo FFmpeg v8.1.3-silo3, jellyfin-ffmpeg 8.1.3, Emby Server 4.11.0.22 (8.0-emby_2026_11_06_r1), libplacebo v7.360.1",
  },
  {
    environment: "macOS 27.2.1 (Apple Silicon Metal and CPU NEON)",
    hardware: "Apple M4 Max (16-core CPU, 64 GB unified memory)",
    drivers: "macOS 27.2.1 VideoToolbox and Metal",
    builds:
      "Silo FFmpeg v8.1.3-silo3 (v8.1.3-silo2 for VideoToolbox subtitles), Homebrew ffmpeg-full 9.0.1, Emby Server 4.11.0.22 (8.0-emby_2026_11_06_r1), libplacebo v7.360.1",
  },
];

export const filtergraphs = [
  {
    title: "Reference render (Jellyfin FFmpeg 8.1.3 with libplacebo v7.360.1)",
    code: `# 1280x720 BT.709 SDR reference frames used for PSNR and SSIM scoring.
# Rendered with jellyfin-ffmpeg 8.1.3 because its libplacebo build includes
# pl_shader_dovi_reshape for Dolby Vision Profile 5 (Silo FFmpeg's static
# libplacebo build omits it; both are >99.5 dB bit-equivalent on HDR10/HLG/HDR10+).
# Set apply_dolbyvision=1 for Dolby Vision Profile 5 and 0 for the other clips,
# and substitute each clip's 12 keyframe indices from the Test media table.
jellyfin-ffmpeg -hide_banner -nostdin -y -loglevel error \\
  -init_hw_device vulkan=vk:0 -filter_hw_device vk \\
  -threads 16 -skip_frame nokey -i input.mp4 \\
  -vf "select='eq(n,30)+eq(n,80)+eq(n,130)+eq(n,180)+eq(n,230)+eq(n,280)+eq(n,330)+eq(n,380)+eq(n,430)+eq(n,480)+eq(n,530)+eq(n,580)',libplacebo=tonemapping=bt.2390:gamut_mode=perceptual:colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv:format=yuv420p:w=1280:h=720:apply_dolbyvision=0:peak_detect=0:dithering=none:contrast_recovery=0" \\
  -fps_mode passthrough -frames:v 12 -f rawvideo reference.yuv`,
  },
  {
    title: "NVIDIA CUDA / NVENC (silo_tonemap_cuda and silo_subtitles_cuda)",
    code: `# 4K HDR to 720p H.264 (use color_trc=arib-std-b67 for HLG, apply_dovi=1 for Dolby Vision Profile 5)
ffmpeg -hide_banner -nostdin -y -hwaccel cuda -hwaccel_output_format cuda -noautorotate \\
  -i input.mp4 -t 10 -an -sn -dn \\
  -vf "setparams=range=tv:color_primaries=bt2020:color_trc=smpte2084:colorspace=bt2020nc,silo_tonemap_cuda=tonemap=bt2390:format=nv12:p=bt709:t=bt709:m=bt709:r=tv:apply_dovi=0:w=-2:h=720,sidedata=mode=delete:type=MASTERING_DISPLAY_METADATA,sidedata=mode=delete:type=CONTENT_LIGHT_LEVEL,sidedata=mode=delete:type=DYNAMIC_HDR_PLUS,sidedata=mode=delete:type=DOVI_RPU_BUFFER,sidedata=mode=delete:type=DOVI_METADATA" \\
  -noautoscale -c:v h264_nvenc -rc:v vbr -preset p2 -rc-lookahead 0 -cq:v 23 -b:v 0 \\
  -color_range tv -color_primaries bt709 -color_trc bt709 -f matroska /dev/null

# GPU text subtitle burn-in on CUDA frames (insert before sidedata=mode=delete)
silo_subtitles_cuda=filename='subtitles.mks':fontsdir='fonts/'`,
  },
  {
    title: "Intel Arc QSV / OpenCL (silo_tonemap_opencl)",
    code: `# 4K HDR to 720p H.264 via VAAPI/OpenCL interop to QSV
# Use color_trc=arib-std-b67 for HLG and apply_dovi=1 for Dolby Vision Profile 5
ffmpeg -hide_banner -nostdin -y \\
  -init_hw_device vaapi=va:/dev/dri/renderD128,driver=iHD,kernel_driver=i915,vendor_id=0x8086 \\
  -init_hw_device qsv=qs@va -init_hw_device opencl=ocl@va -filter_hw_device va \\
  -hwaccel vaapi -hwaccel_output_format vaapi -noautorotate -i input.mp4 -t 10 -an -sn -dn \\
  -vf "setparams=range=tv:color_primaries=bt2020:color_trc=smpte2084:colorspace=bt2020nc,scale_vaapi=format=p010,hwmap=derive_device=opencl:mode=read,silo_tonemap_opencl=tonemap=bt2390:format=nv12:p=bt709:t=bt709:m=bt709:r=tv:apply_dovi=0:w=-2:h=720,hwmap=derive_device=vaapi:mode=write:reverse=1:extra_hw_frames=16,format=vaapi,scale_vaapi=format=nv12,hwmap=derive_device=qsv:mode=read+write,format=qsv,sidedata=mode=delete:type=MASTERING_DISPLAY_METADATA,sidedata=mode=delete:type=CONTENT_LIGHT_LEVEL,sidedata=mode=delete:type=DYNAMIC_HDR_PLUS,sidedata=mode=delete:type=DOVI_RPU_BUFFER,sidedata=mode=delete:type=DOVI_METADATA" \\
  -c:v h264_qsv -preset veryfast -async_depth 1 -bf 0 -look_ahead 0 -global_quality 23 \\
  -color_range tv -color_primaries bt709 -color_trc bt709 -f matroska /dev/null`,
  },
  {
    title: "Apple Silicon Metal (silo_tonemap_vt and silo_subtitles_vt)",
    code: `# 4K HDR to 720p H.264 (use color_trc=arib-std-b67 for HLG, apply_dovi=1 for Dolby Vision Profile 5)
ffmpeg -hide_banner -nostdin -y -hwaccel videotoolbox -hwaccel_output_format videotoolbox_vld \\
  -i input.mp4 -t 10 -an -sn -dn \\
  -vf "setparams=range=tv:color_primaries=bt2020:color_trc=smpte2084:colorspace=bt2020nc,silo_tonemap_vt=tonemap=bt2390:format=nv12:p=bt709:t=bt709:m=bt709:r=tv:apply_dovi=0:w=-2:h=720,sidedata=mode=delete:type=MASTERING_DISPLAY_METADATA,sidedata=mode=delete:type=CONTENT_LIGHT_LEVEL,sidedata=mode=delete:type=DYNAMIC_HDR_PLUS,sidedata=mode=delete:type=DOVI_RPU_BUFFER,sidedata=mode=delete:type=DOVI_METADATA" \\
  -c:v h264_videotoolbox -profile:v high -b:v 2000k -maxrate 2000k -bufsize 4000k \\
  -color_range tv -color_primaries bt709 -color_trc bt709 -colorspace bt709 -f matroska /dev/null

# GPU text subtitle burn-in on VideoToolbox frames (insert before sidedata=mode=delete)
silo_subtitles_vt=filename='subtitles.mks':fontsdir='fonts/'`,
  },
  {
    title: "CPU software (silo_tonemap on Linux AVX-512 and Apple Silicon NEON)",
    code: `# 4K HDR to 720p H.264 (use color_trc=arib-std-b67 for HLG, apply_dovi=1 for Dolby Vision Profile 5)
# Both Linux AVX-512 and Apple Silicon NEON runs passed -threads 8 for decode and -threads 16 -filter_threads 16.
ffmpeg -hide_banner -nostdin -y -threads 8 -i input.mp4 -t 5 -an -sn -dn \\
  -vf "setparams=range=tv:color_primaries=bt2020:color_trc=smpte2084:colorspace=bt2020nc,silo_tonemap=tonemap=bt2390:format=yuv420p:p=bt709:t=bt709:m=bt709:r=tv:apply_dovi=0:w=-2:h=720,sidedata=mode=delete:type=MASTERING_DISPLAY_METADATA,sidedata=mode=delete:type=CONTENT_LIGHT_LEVEL,sidedata=mode=delete:type=DYNAMIC_HDR_PLUS,sidedata=mode=delete:type=DOVI_RPU_BUFFER,sidedata=mode=delete:type=DOVI_METADATA" \\
  -threads 16 -filter_threads 16 -c:v libx264 -preset superfast -crf 23 -pix_fmt yuv420p \\
  -profile:v high -level 4.1 -x264-params sync-lookahead=0:rc-lookahead=0:sliced-threads=1 \\
  -color_range tv -color_primaries bt709 -color_trc bt709 -colorspace bt709 -f matroska /dev/null`,
  },
];

export function compareToEmby(silo, emby) {
  const speedRatio =
    typeof silo?.fps === "number" && typeof emby?.fps === "number" && emby.fps > 0
      ? silo.fps / emby.fps
      : null;
  const dbDelta =
    typeof silo?.psnr === "number" && typeof emby?.psnr === "number"
      ? silo.psnr - emby.psnr
      : null;
  const mseFactor = dbDelta !== null ? Math.pow(10, dbDelta / 10) : null;
  return { speedRatio, dbDelta, mseFactor };
}

export function formatMseFactor(factor) {
  if (factor === null) return null;
  if (factor >= 100) return `${Math.round(factor)}x`;
  if (factor >= 10) return `${factor.toFixed(1)}x`;
  return `${factor.toFixed(2)}x`;
}

export function formatCpuExact(cpu) {
  if (typeof cpu !== "number") return null;
  return Number.isInteger(cpu) ? `${cpu}% CPU` : `${cpu.toFixed(1)}% CPU`;
}

export function formatRss(rssMb) {
  if (typeof rssMb !== "number") return null;
  return Number.isInteger(rssMb) ? `${rssMb} MB RSS` : `${rssMb.toFixed(1)} MB RSS`;
}
