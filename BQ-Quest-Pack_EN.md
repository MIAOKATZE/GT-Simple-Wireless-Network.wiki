# BetterQuesting Quest Pack

## 1. Quest Line

The mod ships the **GT Simple Wireless Network (GTSWN)** BetterQuesting quest line with 13 quests. Its name is `§5§lGT Simple Wireless Network` (Chinese: `§5§l简易无线网络`), its icon is `gtswn:wirelessEnergyTap`, and its `orderIndex` is 901. The quest-line name key is `betterquesting.questline.R1RXTgAAAAAAAAAAAAAAAQ.name`, with the bilingual description supplied by lang resources.

The line starts with the Wireless Energy Monitor and pocket HUD, continues through the Link Terminal, covers, and wall-sized info panels, and ends with ME network quantization and the Device Info Terminal. Everything is LV-era technology. Quest names and descriptions are localized in both Chinese and English.

## 2. Quest Contents

The quest line contains 13 quests. Quest IDs use the `R1RXTgAAAA...` form (base64 numeric IDs whose prefix encodes questIDHigh/Low). Quest 13 is the Device Info Terminal (`TheMachineLedger`), with an empty-item retrieval objective and no reward.

## 3. Automatic Deployment

`crossmod/bq/BqQuestInjector.java` reads `bqquests/index.json` from the mod jar and idempotently loads, refreshes, and prunes by quest-line UUID. On the world side, the `gtswn-injected.json` version stamp is compared with `Tags.VERSION`; when different, definitions are refreshed while progress is retained, and quests removed from the manifest are pruned. The trigger is `serverStarting`.

Resources: `assets/gtswn/bqquests/{index.json,QuestLines/<lineDir>/*.json,Quests/<lineDir>/*.json}`. Localization uses `betterquesting.*` lang keys.

<img src="images/BetterQuest.png" width="700" alt="GT Simple Wireless Network quest line">
