# BetterQuesting 任务包

## 1. 任务线

模组内置 **简易无线网络（GTSWN）** BetterQuesting 任务线，共 13 个任务。任务线名称为 `§5§l简易无线网络`（英文原名 `§5§lGT Simple Wireless Network`），图标为 `gtswn:wirelessEnergyTap`，`orderIndex` 为 901。任务线说明来自 `betterquesting.questline.R1RXTgAAAAAAAAAAAAAAAQ.name` 与对应 lang 描述。

任务从无线能量监视器与掌上 HUD 开始，经链路终端、覆盖板和墙面信息屏，延伸至 ME 网络量子化与设备信息终端；全部为 LV 时代科技。任务名称与描述提供中英双语本地化。

## 2. 任务内容

任务线包含 13 个任务。任务 ID 使用 `R1RXTgAAAA...` 形式（base64 数字 ID，前缀编码 questIDHigh/Low）。第 13 题为设备信息终端（TheMachineLedger），使用空物品 retrieval 目标且无奖励。

## 3. 自动装载

`crossmod/bq/BqQuestInjector.java` 读取 jar 内 `bqquests/index.json`，按照任务线 UUID 幂等装载、刷新并剪枝。世界侧 `gtswn-injected.json` 版本戳与 `Tags.VERSION` 比较；版本不同则刷新定义并保留进度，已从清单移除的任务自动剪枝。触发点为 `serverStarting`。

资源路径：`assets/gtswn/bqquests/{index.json,QuestLines/<lineDir>/*.json,Quests/<lineDir>/*.json}`；本地化使用 `betterquesting.*` lang 键。

<img src="images/BetterQuest.png" width="700" alt="简易无线网络任务线">
