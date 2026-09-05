# 设备信息终端

> [返回首页](Home)

## 1. 物品简介

**设备信息终端**（`ItemDeviceInfoTerminal`）是用于机器总账监控的手持设备，可绑定可工作的 GT 机器并在列表中查看状态、功率、位置与当前配方。

<img src="images/Device_Info_Terminal.png" width="300" alt="设备信息终端物品">

<img src="images/Device_Info_Terminal_UI.png" width="640" alt="设备信息终端界面">

物品注册名为 `gtswn.deviceInfoTerminal`，图标为 `gtswn:Device_Info_Terminal`。图标动画文件为 `items/Device_Info_Terminal.png`（16×128，frametime 10）。物品不可堆叠；每个终端使用 DIT_UUID 绑定，归入 Misc 创造模式标签页。

## 2. 获取方式

v1.7.8 起可在 LV 级 3×3 工作台中合成，详见 [合成配方](Recipes_CN)。创造模式可作为兜底获取方式。

### 2.1 合成矩阵

| LV 传感器 | 钢板 | LV 传感器 |
|---|---|---|
| LV 发射器 | 电脑屏幕覆盖板 | LV 发射器 |
| 钢板 | 末影珍珠 | 钢板 |

### 2.2 材料清单

| 材料 | 数量 | 源码条目 |
|---|---:|---|
| LV 传感器 | 2 | `ItemList.Sensor_LV` |
| 钢板 | 3 | `plateSteel`（矿物词典） |
| LV 发射器 | 2 | `ItemList.Emitter_LV` |
| 电脑屏幕覆盖板 | 1 | `ItemList.Cover_Screen` |
| 末影珍珠 | 1 | `Items.ender_pearl` |

**源码：** `CraftingRecipes.java:255-283`（`addDeviceInfoTerminalRecipe`）

## 3. 交互

| 操作 | 行为 |
|---|---|
| 右击可工作 GT 机器 | 绑定机器；放置机器时若背包包含终端也会自动绑定 |
| 右击空气 | 打开 GUI |
| Shift+右击（机器或空气均可） | 扫描当前维度内你（含团队）的机器，一次性导入；5 秒逐秒倒计时且可取消；范围为 GTNHLib Team 管理员、官员与成员；扫描源 = 登记表（仅同维度条目）∪ 当前维度已加载区块中的机器，仅覆盖已加载区块 |

扫描完成后会在聊天框提示“扫描完成: 已录入 N 台”；若无符合条件机器则显示 0 台。
| Ctrl+点击行 | 远程解绑，无确认 |
| 点击行内 ✦ | 传送到机器，消耗经验等级，冷却 3 秒 |
| 悬停行至少 0.5 秒 | 查看当前配方输出快照（近似值） |

## 4. 界面与功能

界面标题为「设备信息终端」。顶部提供四个按钮：「计数模式: 常规计数」「显示配方: 关」「功率筛选: 全部」「状态筛选: 全部」。列表列为机器名、状态、瞬时 EU/t、平均 EU/t、位置与传送；状态有运行、待机、停机三态，传送按钮显示例如「✦3」的等级消耗。底部提示为「Ctrl+点击解除绑定 · 悬浮查看配方 · 点击列头排序」。

机器名、状态、瞬时 EU/t、平均 EU/t、位置五列支持排序，排序状态由服务端 NBT 持久化。计数法有常规、科学计数、千位计数（公制 K/M/G/T/P）与电压等级四种（电压等级自 v1.7.2 起加入），按钮循环切换。行内配方为当前输出快照，属于近似信息。

### 4.1 列表筛选

功率筛选按「全部 → 耗电 → 发电」循环，状态筛选按「全部 → 待机 → 运行 → 停机」循环；两组筛选可叠加（同时生效，AND 关系）。筛选为界面会话态：不持久化、不发包，重新打开界面后复位为「全部 / 全部」。

### 4.2 功率分类（耗电 / 发电）

每台绑定机器带有功率分类（powerType：0=耗电，1=发电）。发电判定（发电常规机、太阳能发电机、避雷针、大型涡轮、XL 涡轮、聚变计算机、镭反应堆）与可绑定机器范围是两套独立判别：可绑定的「工作机器」还包括普通单方块加工机与其他多方块。

功率读数按机器类型取正数幅值：

- 发电常规机 / 太阳能 / 避雷针：基座统计的平均输出 EU/t（燃料进入机内缓冲但尚未被抽取时显示 0，属正常现象）。
- 大型涡轮 / XL 涡轮：内部输出功率 `lEUt` 的绝对值。
- 其他多方块：内部 `mEUt` 的绝对值（加工配方时为耗电方向，发电方向为正值）。
- 单方块加工机：内部 `mEUt` 的绝对值。

`MTEExtendedPowerMultiBlockBase` 下的 Industrial 系列多为耗电多方块，不计入发电分类；虫洞类结构无 EU 记账，不在监控范围内。旧存档中已有绑定默认按耗电显示，下一采样周期自动校正。

功率读取优先级为基座/controller getter → hatch 聚合 → 特殊机器权威 provider → 白名单兜底。大型硅岩反应堆读取 `trueOutput`，戴森云读取 `euPerTick`，并按权威值符号区分消耗与产出。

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
- `common/device/DeviceMachineTypes.java`（工作机器 / 发电判别式 helper）
- lang 键：`item.gtswn.deviceInfoTerminal.*` 及 tooltip l1-l4（l3 描述当前维度扫描与 5 秒倒计时）、`gtswn.device.gui.filter.*`（两组筛选）

## 8. 兼容性

设备信息终端面向 GTNH 的 GT 机器与 GTNHLib Team。其余兼容性信息（待核实）。

## 相关页面

- [合成配方](Recipes_CN)
- [返回首页](Home)
