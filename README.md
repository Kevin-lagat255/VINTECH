# VINTECH — Personalized WhatsApp Bot

[![VINTECH](https://img.shields.io/badge/VINTECH-WhatsApp_Bot-25D366?logo=whatsapp&logoColor=white)](./)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Baileys](https://img.shields.io/badge/WhatsApp-Baileys-25D366?logo=whatsapp&logoColor=white)](https://github.com/WhiskeySockets/Baileys)

<p align="center">
</p>

<p align="center"><i>Personalized VINTECH WhatsApp automation bot.</i></p>

**VINTECH** is a modular WhatsApp bot configured for VINTECH in Kenya. It includes AI chat, AI media, downloads, news, games, anime tools, group utilities and status automation. Start with the local terminal pairing flow described below.

## VINTECH — personal project information

| Project detail | Official information |
| --- | --- |
| Product name | VINTECH |
| Full product description | Personalized WhatsApp bot for VINTECH in Kenya |
| Developer and publisher | VINTECH |
| Official pairing website | Configure in BOT_URL |
| Main bot source code | Local workspace |
| WhatsApp Channel | `120363410288357345@newsletter` |
| YouTube | Not configured |
| Telegram | Not configured |
| Support | [+254729780404](https://wa.me/254729780404) |
| Owner email | vookevin255@gmail.com |
| Bot artwork | Not configured |

## What can FEI XMD do?

FEI XMD groups its **202 public commands into 18 menu sections**. The command menu is designed for WhatsApp conversations and groups, with feature-specific permission checks where an action affects group settings.

- **AI Chat:** chat with configured AI providers, ask questions, translate text, summarize content and use supported reasoning or writing tools.
- **AI Media:** generate images from text prompts and convert text to speech using supported providers.
- **News Desk:** retrieve current headlines from configured Nigerian and international news feeds.
- **Group Tools:** view group information, manage group settings, create or reset invite links, tag members, add/remove/promote/demote participants, leave a group, opt into antilink enforcement and manage member warnings.
- **Downloads:** request supported public media from services such as Facebook, Instagram, TikTok, X/Twitter and YouTube.
- **Fun Games and Fun Mix:** use a calculator, polls, trivia, riddle, random choices, jokes, facts, animal images and conversation starters.
- **Anime tools:** search anime, manga, characters, studios, rankings, schedules, recommendations and public anime art or reaction GIFs.
- **Canvas and Media Tools:** create quote artwork and look up a song's artist with a short lyrics excerpt and a source link.
- **Status Tools:** draft ordinary WhatsApp statuses, post group statuses in the active group or from a private chat, and explicitly enable status auto-view or emoji reactions with owner-only controls.
- **Owner Tools:** view a read-only runtime uptime summary.

## Public menu sections and commands

| Menu section | Available commands |
| --- | --- |
| General | menu, help, ping, alive, owner, support, time, date, version, jid, whoami |
| AI Chat | ai, ask, gpt, chatgpt, mathgpt, deepseek, translate, summarize, fable5, qwen, deepseek2 |
| AI Media | flux, pollination, tts, tts2, tts3, tts4, tts5 |
| News Desk | news, aljazeera, cnn, bbc, guardian, npr, nytimes, foxnews, skynews, dw, punchnews |
| Group Tools | welcome, goodbye, groupinfo, groupjid, getgcpp, groupcount, groupstats, admins, tagall, link, revoke, kick, add, promote, demote, leave, groupname, groupdesc, close, open, antilink, warn, warnlist |
| Downloads | aio, fb, twitter, instagram, ytmp4, tiktok, play2, ytsearch, video |
| Fun Games | calc, poll, coinflip, dice, 8ball, choose, trivia, riddle, activity, pokemon |
| Fun Mix | joke, dadjoke, progjoke, chuck, fact2, catfact, dog, cat, fox, advice, quote2, meme, numfact, history, wiki, nasa |
| Anime Info | animemenu, anime, manga, character, charpic, staff, studio, recommend, episodes, animechars, trailer, pictures, streaming, review, genres, genre, topanime, topmanga, popular, favorite, airing, upcoming, trending, season, topchars, schedule, nextep |
| Anime Art | randomanime, randommanga, randomchar, animequote, whatanime, waifu2, husbando, neko, kitsune |
| Anime GIFs | angry, baka, bleh, blowkiss, blush, bored, carry, clap, confused, cry, cuddle, dance, facepalm, feed, handhold, handshake, happy, highfive |
| Anime Reactions | hug, kabedon, kiss, lappillow, laugh, lurk, nod, nom, nope, nya, pat, peck, poke, pout, run, salute, shake |
| Anime Moves | shocked, shrug, sip, sleep, smile, smug, spin, stare, teehee, think, thumbsup, tickle, wag, wave, wink, yawn, yeet |
| Canvas Tools | wndwqute, canvasquote |
| Media Tools | lyrics, vv, vv2 |
| Chat Privacy | privacy, antidelete |
| Status Tools | statusdraft, statusideas, gcstatus, gcstatusdm, autostatus, autoview, statusreact, statusreactmode, statusreactkeys |
| Owner Tools | runtime |

The Channel menu section is intentionally not included. Newsletter JID: `120363410288357345@newsletter`.

## Installation and local development

### Requirements

- Node.js **20.9 or newer**
- npm
- A WhatsApp account to link to FEI XMD

### Install

~~~bash
git clone <your-repository-url>
cd VINTECH
~~~

Copy the example environment file and review the defaults.

**Windows PowerShell:**

~~~powershell
Copy-Item .env.example .env
~~~

**macOS / Linux:**

~~~bash
cp .env.example .env
~~~

Start the local bot:

~~~bash
npm start
~~~

You can also use:

~~~bash
npm run local
~~~

The default owner is **VINTECH**, with one configured owner number: **254729780404**. Set `OWNER_NUMBER` only when intentionally changing the owner account.

### Choose any command prefix

Set `PREFIX` in your `.env` file to any non-empty string you want. FEI XMD uses that exact value when detecting commands; it is not restricted to a single punctuation character. Examples:

~~~dotenv
PREFIX=!
# or
PREFIX=!!
# or
PREFIX=fei
# or
PREFIX=#
~~~

After changing the prefix, restart FEI XMD. With `PREFIX=fei`, for example, use `feimenu` instead of `.menu`. If your chosen prefix contains spaces or dotenv-special characters, wrap the value in double quotes, for example `PREFIX="my prefix "`.

### Main configuration

| Variable | Purpose | Default |
| --- | --- | --- |
| BOT_NAME | WhatsApp bot display name | VINTECH |
| BOT_VERSION | Displayed bot version | 1.0.0 |
| PREFIX | Any non-empty command prefix; supports symbols, words and multi-character strings | . |
| OWNER_NAME | Configured owner/developer name | VINTECH |
| OWNER_NUMBER | Single owner WhatsApp number, international digits | 254729780404 |
| OWNER_EMAIL | Owner contact email | vookevin255@gmail.com |
| COUNTRY | Owner country | Kenya |
| COUNTRY_CODE | International dialing code | +254 |
| TIMEZONE | IANA timezone | Africa/Nairobi |
| LANGUAGE | Preferred language | English |
| BOT_URL | Official pairing website shown with the menu artwork | https://fei-xmd.benfeilab.com |
| BOT_IMAGE_URL | FEI XMD menu artwork | Official Cloudinary image |
| FEI_SESSION_DIR | Local WhatsApp authentication directory | ./auth_info_baileys |
| FEI_DATA_DIR | Local writable data directory | ./data |
| DATABASE_URL | Optional PostgreSQL connection for future database-backed features | Empty |
| CHANNEL_NAME | Optional WhatsApp channel display name | Empty |
| CHANNEL_JID | WhatsApp newsletter JID | 120363410288357345@newsletter |

Never commit a real .env file, WhatsApp authentication files, session credentials, database URLs or provider API keys.

## Technology

FEI XMD is built with:

- **Node.js** and JavaScript ES modules.
- **@whiskeysockets/baileys** — the normal WhiskeySockets Baileys npm package, pinned to **7.0.0-rc14**.
- A recursive command loader that registers command modules and aliases.
- Modular WhatsApp runtime, message utilities, session management and local state storage.
- Bounded API clients for external AI, news, download, anime and media services.
- Node.js built-in test runner for automated regression tests.

This repository does not install the separate KaluLabs Baileys fork used by other FEI XMD project deployments.

## Privacy and public-release boundaries

The public FEI XMD command set deliberately avoids features that collect or expose more private account or chat information than needed. It excludes group-chat history collection and AI summaries of private conversations, live-presence tracking, anti-edit monitoring, read-receipt controls and contact blocking. Anti-delete is opt-in per chat and uses a short-lived in-memory cache; it does not cache view-once messages. The .vv and .vv2 commands run only when explicitly invoked as a reply to view-once media.

Group-setting commands apply permission checks. Invite-link retrieval and member tagging are restricted to group admins, and member tagging is capped. Welcome and goodbye messages are disabled by default; their settings are stored separately from chat history. Status auto-view and reactions are owner-controlled and disabled by default. Anti-delete is off by default and only stores enabled-chat messages temporarily in memory.

The Chat Privacy command explains these boundaries. Status Tools include owner-controlled automatic status viewing and reactions (both off by default), with a selectable rotating emoji pool and optional keyword filter. Group-status publishing is available only when explicitly invoked by the configured owner. Group link moderation is off by default and must be enabled in each group. Anti-delete can be enabled with .antidelete on in each chat. Owner Tools only shows basic process uptime and connection status.

## Tests and validation

Run the JavaScript syntax checks and test suite before submitting changes:

~~~bash
npm run check
npm test
~~~

GitHub Actions runs both checks on pushes and pull requests targeting main. The test suite covers command registration, menu ordering, excluded commands, API URL validation, news parsing, state storage, message utilities and calculator safety.

External providers can change their APIs, apply rate limits or become temporarily unavailable. A provider outage does not mean that the FEI XMD WhatsApp runtime itself is offline.

## Frequently asked questions

### What is VINTECH?

VINTECH is a modular WhatsApp bot personalized for VINTECH in Kenya. It provides AI chat and media tools, downloads, news, group utilities, games, anime features and status tools inside WhatsApp.

### Where is the VINTECH pairing portal?

Use `npm start` or `npm run local` for terminal pairing. Set `BOT_URL` only when you provide a personal pairing website.

### Where can I find the VINTECH source code?

The source code is in the local VINTECH workspace. Set an approved repository URL if you publish a fork.

### Who develops VINTECH?

VINTECH is developed and maintained by VINTECH.

### Does the public FEI XMD bot include a Channel menu?

No. Channel management is intentionally excluded. The configured newsletter JID is `120363410288357345@newsletter`.

## Personal links

- **Owner:** VINTECH
- **WhatsApp:** https://wa.me/254729780404
- **Email:** vookevin255@gmail.com
- **Country:** Kenya
- **Timezone:** Africa/Nairobi
- **WhatsApp newsletter JID:** `120363410288357345@newsletter`

---

**VINTECH — WhatsApp automation for VINTECH.**

⚡ *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ʙᴇɴꜰᴇɪ ᴛᴇᴄʜ*

The configured owner is **VINTECH**. Owner number: **+254 729 780 404**. Owner email: **vookevin255@gmail.com**. Country: **Kenya**. Timezone: **Africa/Nairobi**. Language: **English**.
