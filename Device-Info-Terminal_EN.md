# Device Info Terminal

## 1. Item Overview

The **Device Info Terminal** (`ItemDeviceInfoTerminal`) is a handheld machine-ledger monitor. Bind working GT machines and inspect their status, power, position, and current recipe in a scrolling list.

<img src="images/Device_Info_Terminal.png" width="300" alt="Device Info Terminal item">

<img src="images/Device_Info_Terminal_UI.png" width="640" alt="Device Info Terminal GUI">

The registered name is `gtswn.deviceInfoTerminal`; its icon is `gtswn:Device_Info_Terminal`. The animated icon file is `items/Device_Info_Terminal.png` (16×128, frametime 10). The item does not stack; each terminal is bound using DIT_UUID and appears in the Misc creative tab.

## 2. How to Obtain

Since v1.7.8, craft it in an LV-tier 3×3 crafting table; see [Crafting Recipes](Recipes_EN). Creative mode is the fallback acquisition method.

## 3. Interactions

| Action | Behavior |
|---|---|
| Right-click a working GT machine | Bind the machine; placing a machine also auto-binds if the inventory contains a terminal |
| Right-click air | Open the GUI |
| Shift+right-click air | Toggle a global scan with a cancellable 20-second countdown; team scope includes GTNHLib Team owners, officers, and members |
| Ctrl+click a row | Remote unbind, without confirmation |
| Click the in-row ✦ button | Teleport to the machine, costing XP levels, with a 3-second cooldown |
| Hover a row for at least 0.5 seconds | View an approximate current-recipe output snapshot |

## 4. GUI and Features

The GUI title is “Device Info Terminal”. Its top controls are “Count Mode: Normal Count” and “Show Recipe: Off”. The list columns are machine name, status, instant EU/t, average EU/t, position, and teleport; status has three states: Running, Idle, and Stopped. The teleport button shows a level cost such as “✦3”. The footer reads “Ctrl+click to unbind · Hover for recipe · Click column headers to sort”.

Five columns—machine name, status, instant EU/t, average EU/t, and position—can be sorted; sorting is persisted in server-side NBT. Count modes are Normal, Scientific, and Thousands. The recipe row is an approximate snapshot of current output.

## 5. Sampling and Parameters

- `deviceSampleIntervalSeconds`: sampling interval, default 10 seconds, minimum 1 second.
- Average EU/t: rolling mean over 60 points.
- Instant EU/t: latest sample point.

## 6. Configuration

| Configuration | Default | Limit / meaning |
|---|---:|---|
| `deviceSampleIntervalSeconds` | 10 seconds | Minimum 1 second |
| `deviceTeleportXPCost` | 3 | Minimum 1; XP-level teleport cost |
| `deviceTerminalMaxMachines` | 1024 | Minimum 16; per-terminal machine binding cap |

## 7. Key Files

- `common/items/ItemDeviceInfoTerminal.java`
- `client/gui/GuiDeviceInfoTerminal.java` (GUI)
- Lang keys: `item.gtswn.deviceInfoTerminal.*` and tooltip l1-l4

## 8. Compatibility

The Device Info Terminal targets GTNH GT machines and GTNHLib Team. Other compatibility details (to be verified).
