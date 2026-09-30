export const scripts = {
  "lucid": {
    slug: "lucid",
    title: "Lucid",
    type: "Free",
    compatibility: "Universal",
    creator: "justsomeguest",
    description: `Lucid is a modern interface that replaces your executor's UI while keeping its original functionality. It provides a cleaner design, smoother animations, and a more consistent experience..`,
    upstreamUrl: "[https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/Lucid/Init.lua](https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/Lucid/Init.lua)",
    imageUrl: "[https://rscripts.net/assets/scripts/6aad291e474b3cc2325c6caa_1789733153549_uiCcQah5Mk_0.webp](https://rscripts.net/assets/scripts/6aad291e474b3cc2325c6caa_1789733153549_uiCcQah5Mk_0.webp)",
    loader: `getgenv().__Lucid_Version = "Modern" -- "Modern" for V2, "Legacy" for V1, or "Classic" for the retroslop version
loadstring(game:HttpGet(%URL%))()`,
  },

  "shiftlock": {
    slug: "shiftlock",
    title: "Shiftlock",
    type: "Free",
    compatibility: "Universal",
    creator: "justsomeguest",
    description: `Shiftlock is a universal script that adds Shiftlock functionality across Roblox experiences.`,
    imageUrl: "[https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/Shiftlock/Lock.png](https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/Shiftlock/Lock.png)",
    upstreamUrl: "[https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/Shiftlock/Init.lua](https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/Shiftlock/Init.lua)",
  },

  "deltakd": {
    slug: "deltakd",
    title: "Delta Mobile Keyboard",
    type: "Free",
    compatibility: "Universal",
    creator: "justsomeguest",
    description: `DeltaKD is the Delta Mobile Keyboard, providing an on-screen keyboard designed for use with Delta on mobile devices.`,
    imageUrl: "[https://i.ytimg.com/vi/_v13MdZQwG4/maxresdefault.jpg](https://i.ytimg.com/vi/_v13MdZQwG4/maxresdefault.jpg)",
    upstreamUrl: "[https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/DeltaKD.lua](https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/DeltaKD.lua)",
  },

  "sounddock": {
    slug: "sounddock",
    title: "SoundDock",
    type: "Free",
    compatibility: "Universal",
    creator: "justsomeguest",
    description: `Folder: **SoundDock/Songs** (auto-created)

**Features:**
- Local .mp3 playback
- Play/Pause, Next, Previous, and Loop controls
- Adjustable volume and playback speed
- Draggable UI
- Settings save between sessions

To use it, put your .mp3 files in **Workspace/SoundDock/Songs** and run the script.`,
    imageUrl: "[https://rscripts.net/assets/scripts/6a21ad5d1060b1a216fc579f_1780591966378_r8BpK77qCF_0.webp](https://rscripts.net/assets/scripts/6a21ad5d1060b1a216fc579f_1780591966378_r8BpK77qCF_0.webp)",
    upstreamUrl: "[https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/SoundDock.lua](https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Universal/SoundDock.lua)",
  },

  "gelatekhubrm": {
    slug: "gelatekhubrm",
    title: "Gelatek Hub Remastered",
    type: "Free",
    compatibility: "Game-specific",
    creator: "justsomeguest",
    description: `***Gelatek Hub Remastered*** is a remake of the **original Gelatek Hub**.

It is made for games that have **RCD (RejectCharacterDeletions) disabled**. If a game does not have RCD disabled, it will ***not work***.

***Most Roblox games have RCD enabled.*** One game where RCD is disabled is **Just A Baseplate** by **The Local Maze**, and the script works there. This is only being mentioned as an ***example for compatibility***, not as an ad.`,
    imageUrl: "[https://robloxscripts.com/images/scripts/6a34f6a5ac7e623950c41e42/1781855910672-49945407.webp](https://robloxscripts.com/images/scripts/6a34f6a5ac7e623950c41e42/1781855910672-49945407.webp)",
    upstreamUrl: "[https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Games/GelatekHubRM/Init.lua](https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Games/GelatekHubRM/Init.lua)",
  },

  "sanityexe": {
    slug: "sanityexe",
    title: "Sanity.exe",
    type: "Free",
    compatibility: "Game-specific",
    creator: "justsomeguest",
    description: `Sanity.exe is a game-specific hub script.`,
    upstreamUrl: "[https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Games/SanityExe/Init.lua](https://raw.githubusercontent.com/JustSomeGuest/Scripts/Main/Games/SanityExe/Init.lua)",
  },

  "cmdplus": {
    slug: "cmdplus",
    title: "CmdPlus",
    type: "Free",
    compatibility: "Universal",
    creator: "justsomeguest",
    description: `CmdPlus is a universal command script providing additional commands and functionality.`,
    upstreamUrl: "[https://raw.githubusercontent.com/JustSomeGuest/CmdPlus/Main/Source/Init.lua](https://raw.githubusercontent.com/JustSomeGuest/CmdPlus/Main/Source/Init.lua)",
  },

  "coreui": {
    slug: "coreui",
    title: "CoreUI",
    type: "Free",
    compatibility: "Universal",
    creator: "justsomeguest",
    description: `CoreUI is a small project that redesigns different parts of Roblox's CoreGui to make them look and feel cleaner.

**Currently Redesigned:**
- **Backpack**
- **Chat**
- **Leaderboard**
- **TouchGui** (Classic thumbstick)

**Status:**
In Development`,
    upstreamUrl: "[https://raw.githubusercontent.com/JustSomeGuest/CoreUI/Main/Source/Init.lua](https://raw.githubusercontent.com/JustSomeGuest/CoreUI/Main/Source/Init.lua)",
    loader: `getgenv().__CoreUI = {
    Backpack = true,
    Chat = true,
    Leaderboard = true,
    TouchGui = true
}
loadstring(game:HttpGet(%URL%))()`,
  },

  "ryus-uhhh-reanimate": {
    slug: "ryus-uhhh-reanimate",
    title: "Ryu's Uhhh Reanimate",
    type: "Free",
    compatibility: "Universal",
    creator: "mxsynry",
    description: `A modded version of Uhhh Reanimate.`,
    upstreamUrl: "[https://raw.githubusercontent.com/mxsynry/Uhhhhhh/main/source/reanim.lua](https://raw.githubusercontent.com/mxsynry/Uhhhhhh/main/source/reanim.lua)",
  },

  "bloxy-paradox-revamped": {
    slug: "bloxy-paradox-revamped",
    title: "Bloxy Paradox Revamped",
    type: "Free",
    compatibility: "Universal",
    creator: "mxsynry",
    description: `Bloxy Paradox Revamped is a community effort to clean-up, rewrite, and improve upon the original Bloxy Paradox script released from scriptblox. This project aims to improve, optimize, and add more features to the original script while maintaining simplicity.`,
    upstreamUrl: "[https://raw.githubusercontent.com/mxsynry/BloxyParadox-Revamp/main/init.luau](https://raw.githubusercontent.com/mxsynry/BloxyParadox-Revamp/main/init.luau)",
  },

  "infinite-yield-reborn": {
    slug: "infinite-yield-reborn",
    title: "Infinite Yield Reborn",
    type: "Free",
    compatibility: "Universal",
    creator: "mxsynry",
    description: `A reborn version of Infinite Yield.`,
    upstreamUrl: "[https://raw.githubusercontent.com/mxsynry/infiniteyield-reborn/master/source](https://raw.githubusercontent.com/mxsynry/infiniteyield-reborn/master/source)",
  },
};