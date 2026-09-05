# Device Info Terminal

> [Back to Home](Home)

## 1. Item Overview

The **Device Info Terminal** (`ItemDeviceInfoTerminal`) is a handheld machine-ledger monitor. Bind working GT machines and inspect their status, power, position, and current recipe in a scrolling list.

<img src="images/Device_Info_Terminal.png" width="300" alt="Device Info Terminal item">

<img src="images/Device_Info_Terminal_UI.png" width="640" alt="Device Info Terminal GUI">

The registered name is `gtswn.deviceInfoTerminal`; its icon is `gtswn:Device_Info_Terminal`. The animated icon file is `items/Device_Info_Terminal.png` (16×128, frametime 10). The item does not stack; each terminal is bound using DIT_UUID and appears in the Misc creative tab.

## 2. How to Obtain

Since v1.7.8, craft it in an LV-tier 3×3 crafting table; see [Crafting Recipes](Recipes_EN). Creative mode is the fallback acquisition method.

### 2.1 Crafting Grid

| LV Sensor | Steel Plate | LV Sensor |
|---|---|---|
| LV Emitter | Computer Screen Cover | LV Emitter |
| Steel Plate | Ender Pearl | Steel Plate |

### 2.2 Materials

| Material | Count | Source Entry |
|---|---:|---|
| LV Sensor | 2 | `ItemList.Sensor_LV` |
| Steel Plate | 3 | `plateSteel` (OreDict) |
| LV Emitter | 2 | `ItemList.Emitter_LV` |
| Computer Screen Cover | 1 | `ItemList.Cover_Screen` |
| Ender Pearl | 1 | `Items.ender_pearl` |

**Source:** `CraftingRecipes.java:255-283` (`addDeviceInfoTerminalRecipe`)

## 3. Interactions

| Action | Behavior |
|---|---|
| Right-click a working GT machine | Bind the machine; placing a machine also auto-binds if the inventory contains a terminal |
| Right-click air | Open the GUI |
| Shift+right-click (machine or air) | Scan machines in the current dimension owned by you (or your team) and import them in one pass; per-second 5-second countdown, cancellable; team scope includes GTNHLib Team owners, officers, and members; scan sources = the registry (same-dimension entries only) ∪ machines in loaded chunks of the current dimension, covering loaded chunks only |

After scanning, the chat reports “Scan complete: N machines imported”; when no eligible machines are found, it reports 0 machines.
| Ctrl+click a row | Remote unbind, without confirmation |
| Click the in-row ✦ button | Teleport to the machine, costing XP levels, with a 3-second cooldown |
| Hover a row for at least 0.5 seconds | View an approximate current-recipe output snapshot |

## 4. GUI and Features

The GUI title is “Device Info Terminal”. Its top controls are four buttons: “Count Mode: Normal Count”, “Show Recipe: Off”, “Power filter: All”, and “State filter: All”. The list columns are machine name, status, instant EU/t, average EU/t, position, and teleport; status has three states: Running, Idle, and Stopped. The teleport button shows a level cost such as “✦3”. The footer reads “Ctrl+click to unbind · Hover for recipe · Click column headers to sort”.

Five columns—machine name, status, instant EU/t, average EU/t, and position—can be sorted; sorting is persisted in server-side NBT. Count modes are Normal, Scientific, Metric thousands (K/M/G/T/P), and Voltage (Voltage added in v1.7.2), cycled by the button. The recipe row is an approximate snapshot of current output.

### 4.1 List Filters

The power filter cycles All → Consuming → Generating, and the state filter cycles All → Idle → Running → Stopped; both filters stack (applied together, AND). Filters are GUI session state: they are not persisted, not sent to the server, and reset to All/All when the GUI is reopened.

### 4.2 Power Classification (Consuming / Generating)

Each bound machine carries a power classification (powerType: 0 = consuming, 1 = generating). The generator classification (basic generators, solar generators, the lightning rod, large turbines, XL turbines, fusion computers, naquadah reactors) is independent from the bindable “working machine” set: regular singleblock machines and other multiblocks are bindable too, and count as consuming.

Power readings use positive magnitudes by machine type:

- Basic generators / solar / lightning rod: average output EU/t tracked by the machine base (fuel sitting in the internal buffer without being drained shows 0, which is normal).
- Large turbines / XL turbines: absolute value of the internal output power `lEUt`.
- Other multiblocks: absolute value of the internal `mEUt` (processing recipes draw power; the generating direction is positive).
- Singleblock machines: absolute value of the internal `mEUt`.

Industrial-series multiblocks under `MTEExtendedPowerMultiBlockBase` mostly consume power and are not classified as generators; wormhole-type structures have no EU accounting and are outside monitoring. Existing bindings from older saves display as consuming until the next sampling cycle corrects them.

Power reads follow base/controller getter → hatch aggregation → authoritative special-machine provider → whitelist fallback. The Large Naquadah Reactor reads `trueOutput`, while Dyson Swarm reads `euPerTick`; the authoritative sign distinguishes consumption from generation.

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
- `common/device/DeviceMachineTypes.java` (working-machine / generator predicate helper)
- Lang keys: `item.gtswn.deviceInfoTerminal.*` and tooltip l1-l4 (l3 describes the current-dimension scan and the 5-second countdown), `gtswn.device.gui.filter.*` (both filters)

## 8. Compatibility

The Device Info Terminal targets GTNH GT machines and GTNHLib Team. Other compatibility details (to be verified).

## Related Pages

- [Crafting Recipes](Recipes_EN)
- [Back to Home](Home)
