# GT-Simple-Wireless-Network Wiki

> v2.0.25 草稿预览：新增[工厂模式](Factory-Mode_CN)与[工程仪表盘](Engineering-Dashboard_CN)。 / v2.0.25 draft preview: [Factory Mode](Factory-Mode_EN) and [Engineering Dashboard](Engineering-Dashboard_EN).

> Welcome to the GT-Simple-Wireless-Network wiki!
>
> 欢迎来到 GT-Simple-Wireless-Network Wiki！

**类型 / Type**: 非官方模组 / Unofficial mod

---

## 项目简介 / Introduction

GT-Simple-Wireless-Network (GTSWN) 是一个 GregTech New Horizons (GTNH) 模组，为 GTNH 无线 EU 网络添加**无线能量监控、传输和红石控制**。提供便携式和方块式监视器、无线网络链路终端和链路终端覆盖板——全部可在 LV 阶段合成——实现智能电网分析、红石逻辑输出和任意机器的无线能量传输。

GT-Simple-Wireless-Network (GTSWN) is a GregTech New Horizons mod that adds **wireless energy monitoring, transfer, and redstone control** to the GTNH wireless EU network. It provides portable and block-based monitors, wireless network link terminals, and link terminal covers — all craftable at LV tier — enabling intelligent grid analysis, redstone logic output, and seamless wireless energy transfer for any machine.

> ⚠️ 这是一个非官方模组，请避免在 GTNH 官方论坛讨论。  
> ⚠️ This is an unofficial mod. Please avoid discussing it in official GTNH forums.

---

## 模块文档索引 / Module Documentation Index

### 中文版 / Chinese Version

| 编号 | 模块 | 链接 |
|---|---|---|
| 00 | 项目总览 | [Overview_CN](Overview_CN) |
| 01 | 无线能量监视器 | [Wireless-Energy-Monitor_CN](Wireless-Energy-Monitor_CN) |
| 02 | 便携无线监测终端 | [Portable-Monitor_CN](Portable-Monitor_CN) |
| 03 | 网络信息屏与拓展屏 | [Network-Info-Panel_CN](Network-Info-Panel_CN) |
| 04 | EU 走势图 | [EU-Chart_CN](EU-Chart_CN) |
| 05 | AE 走势图 | [AE-Chart_CN](AE-Chart_CN) |
| 06 | AE 实时监测 | [AE-Realtime-Monitor_CN](AE-Realtime-Monitor_CN) |
| 07 | 无线网络链路终端 | [Wireless-Energy-Tap_CN](Wireless-Energy-Tap_CN) |
| 08 | 链路终端覆盖板 | [Covers_CN](Covers_CN) |
| 09 | 红石控制系统 | [Redstone-Control_CN](Redstone-Control_CN) |
| 10 | 电网状态计算机制 | [Grid-Status-Mechanism_CN](Grid-Status-Mechanism_CN) |
| 11 | 管理员命令 | [Admin-Commands_CN](Admin-Commands_CN) |
| 12 | 配置文件 | [Configuration_CN](Configuration_CN) |
| 13 | 合成配方 | [Recipes_CN](Recipes_CN) |
| 14 | 架构与接口 | [Architecture_CN](Architecture_CN) |
| 15 | ME 量子网络 | [ME-Quantum-Network_CN](ME-Quantum-Network_CN) |
| 16 | 设备信息终端 | [Device-Info-Terminal_CN](Device-Info-Terminal_CN) |
| 17 | BQ 任务包 | [BQ-Quest-Pack_CN](BQ-Quest-Pack_CN) |
| 18 | 工厂模式 | [Factory-Mode_CN](Factory-Mode_CN) |
| 19 | 工程仪表盘 | [Engineering-Dashboard_CN](Engineering-Dashboard_CN) |

### English Version / 英文版

| No. | Module | Link |
|---|---|---|
| 00 | Overview | [Overview_EN](Overview_EN) |
| 01 | Wireless Energy Monitor | [Wireless-Energy-Monitor_EN](Wireless-Energy-Monitor_EN) |
| 02 | Portable Monitor | [Portable-Monitor_EN](Portable-Monitor_EN) |
| 03 | Network Info Panel | [Network-Info-Panel_EN](Network-Info-Panel_EN) |
| 04 | EU Chart | [EU-Chart_EN](EU-Chart_EN) |
| 05 | AE Chart | [AE-Chart_EN](AE-Chart_EN) |
| 06 | AE Realtime Monitor | [AE-Realtime-Monitor_EN](AE-Realtime-Monitor_EN) |
| 07 | Wireless Energy Tap | [Wireless-Energy-Tap_EN](Wireless-Energy-Tap_EN) |
| 08 | Covers | [Covers_EN](Covers_EN) |
| 09 | Redstone Control | [Redstone-Control_EN](Redstone-Control_EN) |
| 10 | Grid Status Mechanism | [Grid-Status-Mechanism_EN](Grid-Status-Mechanism_EN) |
| 11 | Admin Commands | [Admin-Commands_EN](Admin-Commands_EN) |
| 12 | Configuration | [Configuration_EN](Configuration_EN) |
| 13 | Recipes | [Recipes_EN](Recipes_EN) |
| 14 | Architecture | [Architecture_EN](Architecture_EN) |
| 15 | ME Quantum Network | [ME-Quantum-Network_EN](ME-Quantum-Network_EN) |
| 16 | Device Info Terminal | [Device-Info-Terminal_EN](Device-Info-Terminal_EN) |
| 17 | BQ Quest Pack | [BQ-Quest-Pack_EN](BQ-Quest-Pack_EN) |
| 18 | Factory Mode | [Factory-Mode_EN](Factory-Mode_EN) |
| 19 | Engineering Dashboard | [Engineering-Dashboard_EN](Engineering-Dashboard_EN) |

---

## 快速上手 / Quick Start

### 中文

1. **合成便携监测终端**：查看 [合成配方](Recipes_CN) 获取便携无线监测终端，放入背包即可显示 HUD
2. **合成无线能量监视器**：放置方块机器，实时监控电网能量，支持 5 种红石模式
3. **合成无线网络链路终端**：右键机器安装覆盖板，将机器接入无线电网
4. **合成网络信息屏**：多方块显示面板，可视化能量趋势（5分钟/1小时/8小时/24小时）

### English

1. **Craft Portable Monitor**: See [Recipes](Recipes_EN) to get the Portable Wireless Network Monitor; place in inventory for HUD display
2. **Craft Wireless Energy Monitor**: Place the block machine for real-time grid monitoring with 5 redstone modes
3. **Craft Wireless Energy Tap**: Right-click machines to install covers and connect them to the wireless grid
4. **Craft Network Info Panel**: Multi-block display panel visualizing energy trends (5m/1h/8h/24h/7d/1M/3M/1Y)

---

## 核心特性 / Key Features

| 特性 / Feature | 说明 / Description |
|---|---|
| 📊 实时监控 / Real-time Monitoring | 每 5 秒采样电网能量，显示 EU/t 变化率与 GT 电压等级 / Sample grid energy every 5s, display EU/t rate and GT voltage tier |
| 🔴 红石控制 / Redstone Control | 5 种模式（关闭/高电平/低电平/正向滞后/反向滞后），参数化阈值 / 5 modes (Off/High/Low/High-Hysteresis/Low-Hysteresis) with parametric thresholds |
| 📈 趋势图表 / Trend Charts | 8 时间窗口（5m/1h/8h/24h/7d/1M/3M/1Y），自然比例流入计数链 12→8→3→7→4→3→4，Fritsch-Carlson 单调三次 Hermite 样条曲线 / 8 time windows, natural-ratio inflow chain 12→8→3→7→4→3→4, Fritsch-Carlson monotone cubic Hermite spline |
| 🔗 无线接入 / Wireless Tap | 将任意机器接入无线电网，能源/动力两种模式 / Connect any machine to wireless grid, Energy/Power modes |
| 🎒 便携 HUD / Portable HUD | 背包内自动显示，支持 Baubles 饰品栏 / Auto-display in inventory, supports Baubles |
| 📦 AE2 集成 / AE2 Integration | AE 物品/流体走势图与实时监控列表 / AE item/fluid trend chart and realtime monitor list |

---

## 技术规格 / Technical Specs

| 项目 / Item | 值 / Value |
|---|---|
| Minecraft | 1.7.10 |
| Forge | 10.13.4.1614 |
| GT5-Unofficial | 5.09.54.20 (beta-2) |
| AE2 | rv3-beta-1000 |
| GTNHLib | 0.11.23 |
| MiaoKatze Core | ≥ 0.1.21（v2.0.25 草稿 / draft） |
| Java | 17 → 8 (jvmDowngrader) |

详见 [架构与接口 / Architecture](Architecture_CN)。

---

## 相关链接 / Related Links

- [GitHub 仓库 / Repository](https://github.com/MIAOKATZE/GT-Simple-Wireless-Network)
- [GTNH 官方 / GTNH Official](https://www.gtnewhorizons.com/)
