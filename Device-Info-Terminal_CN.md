# 设备信息终端

## 1. 物品简介

**设备信息终端**（`ItemDeviceInfoTerminal`）是用于机器总账监控的手持设备，可绑定可工作的 GT 机器并在列表中查看状态、功率、位置与当前配方。

<img src="images/Device_Info_Terminal.png" width="300" alt="设备信息终端物品">

<img src="images/Device_Info_Terminal_UI.png" width="640" alt="设备信息终端界面">

物品注册名为 `gtswn.deviceInfoTerminal`，图标为 `gtswn:Device_Info_Terminal`。图标动画文件为 `items/Device_Info_Terminal.png`（16×128，frametime 10）。物品不可堆叠；每个终端使用 DIT_UUID 绑定，归入 Misc 创造模式标签页。

## 2. 获取方式

v1.7.8 起可在 LV 级 3×3 工作台中合成，详见 [合成配方](Recipes_CN)。创造模式可作为兜底获取方式。

## 3. 交互

| 操作 | 行为 |
|---|---|
| 右击可工作 GT 机器 | 绑定机器；放置机器时若背包包含终端也会自动绑定 |
| 右击空气 | 打开 GUI |
| Shift+右击空气 | 开启全域扫描，20 秒倒计时且可取消；团队范围为 GTNHLib Team 管理员、官员与成员 |
| Ctrl+点击行 | 远程解绑，无确认 |
| 点击行内 ✦ | 传送到机器，消耗经验等级，冷却 3 秒 |
| 悬停行至少 0.5 秒 | 查看当前配方输出快照（近似值） |

## 4. 界面与功能

界面标题为「设备信息终端」。顶部提供「计数模式: 常规计数」与「显示配方: 关」两个开关按钮。列表列为机器名、状态、瞬时 EU/t、平均 EU/t、位置与传送；状态有运行、待机、停机三态，传送按钮显示例如「✦3」的等级消耗。底部提示为「Ctrl+点击解除绑定 · 悬浮查看配方 · 点击列头排序」。

机器名、状态、瞬时 EU/t、平均 EU/t、位置五列支持排序，排序状态由服务端 NBT 持久化。计数法有常规、科学与千位三种。行内配方为当前输出快照，属于近似信息。

## 5. 采样与参数

- `deviceSampleIntervalSeconds`：采样间隔，默认 10 秒，最小 1 秒。
- 平均 EU/t：60 点滚动均值。
- 瞬时 EU/t：最新采样点。

## 6. 配置

| 配置项 | 默认值 | 限制/含义 |
|---|---:|---|
| `deviceSampleIntervalSeconds` | 10 秒 | 最小 1 秒 |
| `deviceTeleportXPCost` | 3 | 最小 1，传送经验等级消耗 |
| `deviceTerminalMaxMachines` | 1024 | 最小 16，单终端绑定机器上限 |

## 7. 关键文件

- `common/items/ItemDeviceInfoTerminal.java`
- `client/gui/GuiDeviceInfoTerminal.java`（界面）
- lang 键：`item.gtswn.deviceInfoTerminal.*` 及 tooltip l1-l4

## 8. 兼容性

设备信息终端面向 GTNH 的 GT 机器与 GTNHLib Team。其余兼容性信息（待核实）。
