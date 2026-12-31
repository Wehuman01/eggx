// Codex 重置记录 · 实时段（由 scripts/sync-codex-resets.mjs 每小时自动生成，请勿手改）。
// 数据来自 codex-resets.com 公开 API（https://codex-resets.com/api/v1/resets，
// 依其条款免费使用、展示处署名链接，见 https://codex-resets.com/api/docs）。
// 本段只收录 2026-10-11T04:01:09.000Z 之后的新事件；更早的历史冻结在 resets-backfill.ts
// （2026-06 前，eggx 自译）与 resets-aihot-era.ts（2026-06-12 起，AIHOT 时代段）。
// 口径：/resets 条目为该信源已了结的重置记录 → status=confirmed；scheduled_reset
// 为其待执行公告 → status=announced（信源了结后同一事件在后续同步转为 confirmed）。
// 时间取帖子发布时间，非精确执行时间。en 为 Tibo 原文（已去文末 t.co 短链；
// 上游可能截断长帖，完整内容见原推链接）；zh 留空，由 src/content/resets-all.ts
// 在构建时按帖子 ID 从 resets-zh.ts（AIHOT 的 AI 翻译，© AIHOT）富化，
// 缺失时页面回退显示 en。时间均为北京时间 UTC+8。

import { validateResets, type ResetSnapshot } from "../lib/resets";

export const resetSnapshot: ResetSnapshot = {
  "checkedAt": "2026-12-31T23:27:23.239+08:00",
  "historyFrom": "2026-10-11T12:01:09.000+08:00",
  "source": "https://codex-resets.com",
  "curator": "codex-resets.com"
};

export const resets = validateResets(
[
  {
    "id": "2138488687654748540",
    "type": "reset",
    "status": "announced",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "announce",
        "publishedAt": "2026-12-31T12:13:28.000+08:00",
        "url": "https://x.com/thsottiaux/status/2138488687654748540",
        "zh": null,
        "en": "I want to say that we’re sorry.\n\nThe amount of stuff we shipped in December is something we should have been way more transparent about. Shipping GPT-6.3 Astra, native audio and video understanding, Persistent mode in Codex, Skydive, GPT-Live-1.2 and GPT-Ada all within a couple of weeks was excessive. Whatever our reasons were.\n\nWe gave you 3X the usage on Astra. I then noticed that number was going down as you used it and intervened on several occasions.\n\nYou shouldn’t have to turn on notifications on X to understand whether you’re going to bed tonight. I don’t think that’s right and you deserve a better developer experience.\n\nMany of you have asked how this happened. Humans here decide when to reset your rate limits. In this particular case, that human was me.\n\nHaving reviewed the logs, I can confirm the rate limit worked exactly as intended until I disabled it.\n\nI know some of you trust me less now when I say that was the last reset of the year. I get it and an apology won’t fix that alone. In the interest of full transparency, at the time of announcing the last reset of the year, I had already scheduled another one. See you tomorrow."
      }
    ]
  },
  {
    "id": "2138086935554113935",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-12-30T09:37:03.000+08:00",
        "url": "https://x.com/thsottiaux/status/2138086935554113935",
        "zh": null,
        "en": "OK. We're going, will be propagated by 6pm PST. Last one for a bit, make it count and happy holidays to you all."
      }
    ]
  },
  {
    "id": "observed-2137685978311720999",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-12-29T08:00:00.000+08:00",
        "url": "https://x.com/thsottiaux/status/2137685978311720999",
        "zh": null,
        "en": "Codex usage limits have been reset. Check your limits."
      }
    ]
  },
  {
    "id": "2137338978378641753",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-12-28T08:04:56.000+08:00",
        "url": "https://x.com/thsottiaux/status/2137338978378641753",
        "zh": null,
        "en": "At 4pm PST today, something was pressed. It takes 10-15 minutes for the world to notice."
      }
    ]
  },
  {
    "id": "2136995593327456383",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-12-27T09:20:27.000+08:00",
        "url": "https://x.com/thsottiaux/status/2136995593327456383",
        "zh": null,
        "en": "@YvonneL_YL Was stuck, got through"
      }
    ]
  },
  {
    "id": "2136595292728484104",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-12-26T06:49:48.000+08:00",
        "url": "https://x.com/thsottiaux/status/2136595292728484104",
        "zh": null,
        "en": "Mostly propagated. Second reset landing tomorrow by 4pm PST. Enjoy the holidays."
      }
    ]
  },
  {
    "id": "2134413765903069224",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-12-20T06:21:11.000+08:00",
        "url": "https://x.com/thsottiaux/status/2134413765903069224",
        "zh": null,
        "en": "Back to 100%. What will you do this weekend?"
      }
    ]
  },
  {
    "id": "2131602423676641488",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-12-12T12:09:55.000+08:00",
        "url": "https://x.com/thsottiaux/status/2131602423676641488",
        "zh": null,
        "en": "Happy GPT-6.3 Astra day. Reset landed."
      }
    ]
  },
  {
    "id": "2128395632465576043",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-12-03T15:47:17.000+08:00",
        "url": "https://x.com/thsottiaux/status/2128395632465576043",
        "zh": null,
        "en": "My dot just confirmed that the reset is done"
      }
    ]
  },
  {
    "id": "2127987172976529572",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-12-02T12:44:12.000+08:00",
        "url": "https://x.com/thsottiaux/status/2127987172976529572",
        "zh": null,
        "en": "Took a while longer to propagate, but all done. Tomorrow, we reset again. Will just say that it will by by EOD and not a specific time to give a little more flexibility."
      }
    ]
  },
  {
    "id": "2125853628250599730",
    "type": "card",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-11-26T15:26:16.000+08:00",
        "url": "https://x.com/thsottiaux/status/2125853628250599730",
        "zh": null,
        "en": "Banked reset is online"
      }
    ]
  },
  {
    "id": "2125299248782778588",
    "type": "card",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-11-25T02:43:21.000+08:00",
        "url": "https://x.com/thsottiaux/status/2125299248782778588",
        "zh": null,
        "en": "To all the ChatGPT Business teams out there. We have two small things for you, a banked reset and fast mode at no extra charge through Dec 31. Have fun!"
      }
    ]
  },
  {
    "id": "2120999993079451919",
    "type": "card",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-11-13T05:59:39.000+08:00",
        "url": "https://x.com/thsottiaux/status/2120999993079451919",
        "zh": null,
        "en": "We shipped some good updates to dots today and the banked reset has been activated and should land in everyones accounts sometime soon!"
      }
    ]
  },
  {
    "id": "2117035794678546764",
    "type": "card",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-11-02T07:27:20.000+08:00",
        "url": "https://x.com/thsottiaux/status/2117035794678546764",
        "zh": null,
        "en": "Day 28/ Banked 2/2"
      }
    ]
  },
  {
    "id": "2116692529970311254",
    "type": "card",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-11-01T08:43:20.000+08:00",
        "url": "https://x.com/thsottiaux/status/2116692529970311254",
        "zh": null,
        "en": "Banked 1/2"
      }
    ]
  },
  {
    "id": "2115330127886463244",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-10-28T14:29:38.000+08:00",
        "url": "https://x.com/thsottiaux/status/2115330127886463244",
        "zh": null,
        "en": "And it's done. See you tomorrow for some good news."
      }
    ]
  },
  {
    "id": "observed-2114588174249071102",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-10-26T15:00:00.000+08:00",
        "url": "https://x.com/thsottiaux/status/2114588174249071102",
        "zh": null,
        "en": "Codex usage limits have been reset. Check your limits."
      }
    ]
  },
  {
    "id": "2114237083652882932",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-10-25T14:06:16.000+08:00",
        "url": "https://x.com/thsottiaux/status/2114237083652882932",
        "zh": null,
        "en": "It is all propagated. Enjoy some mad codexing tomorrow. Fun week ahead too."
      }
    ]
  },
  {
    "id": "observed-2113492502355562875",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-10-24T01:00:00.000+08:00",
        "url": "https://x.com/thsottiaux/status/2113492502355562875",
        "zh": null,
        "en": "Codex usage limits have been reset. Check your limits."
      }
    ]
  },
  {
    "id": "observed-2113162413008884099",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-10-23T01:00:00.000+08:00",
        "url": "https://x.com/thsottiaux/status/2113162413008884099",
        "zh": null,
        "en": "Codex usage limits have been reset. Check your limits."
      }
    ]
  },
  {
    "id": "2112432076767289678",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-10-20T14:33:48.000+08:00",
        "url": "https://x.com/thsottiaux/status/2112432076767289678",
        "zh": null,
        "en": "Day 15/ Nevermind, we're still cooking... and reset. Enjoy."
      }
    ]
  },
  {
    "id": "2111566005684289735",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-10-18T05:12:21.000+08:00",
        "url": "https://x.com/thsottiaux/status/2111566005684289735",
        "zh": null,
        "en": "Done"
      }
    ]
  },
  {
    "id": "2110618732666257557",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-10-15T14:28:13.000+08:00",
        "url": "https://x.com/thsottiaux/status/2110618732666257557",
        "zh": null,
        "en": "Done and dusted"
      }
    ]
  },
  {
    "id": "2109873287853707513",
    "type": "reset",
    "status": "confirmed",
    "scope": null,
    "confirmedAt": null,
    "occurredOn": null,
    "scheduleFrom": null,
    "scheduleThrough": null,
    "posts": [
      {
        "stage": "confirm",
        "publishedAt": "2026-10-13T13:06:06.000+08:00",
        "url": "https://x.com/thsottiaux/status/2109873287853707513",
        "zh": null,
        "en": "What would you like with your side of reset? It's done."
      }
    ]
  }
]
);
