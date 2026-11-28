# SeikoAGY — Antigravity Plugin Suite for SeikoClaw

Generated automatically from platform-agnostic [SeikoClaw-Harness](https://github.com/Saikojin/seikoclaw-harness) (v1.0.0, source commit `37e4fd44801e`).

Keeping **SeikoClaw-Harness** platform-agnostic and compiling **SeikoAGY** as modular Antigravity plugins:
- Prevents Antigravity's skill context-budget truncation by splitting 280+ skills into toggleable packs.
- Translates shell guardrails into Antigravity's native exit-0 JSON `PreToolUse` / `SessionStart` hook protocol.
- Works locally, over SSH on remote Linux hosts, in Antigravity Remote Agents (via `.agents/skills.json`), and for Marketplace submission.

## Modular Plugin Packs

| Plugin | Skills | Rules & Hooks | Toggle Strategy |
| :--- | :---: | :--- | :--- |
| `seikoagy-core` | 79 | 24 First Principles + Command Guard + SessionStart | Keep **Enabled** globally |
| `seikoagy-gamedev` | 107 | — | Enable when building games |
| `seikoagy-blender` | 95 | Shared 3D/Blender references | Enable when doing Blender 3D work |
| **Total** | **281** | | |

## Quick Install

### Antigravity CLI (Local or Remote SSH Linux)

```bash
git clone https://github.com/Saikojin/SeikoAGY.git
agy plugin install ./SeikoAGY/seikoagy-core
# Optional domain packs:
agy plugin install ./SeikoAGY/seikoagy-gamedev
agy plugin install ./SeikoAGY/seikoagy-blender
```

### Cross-Platform Installer Scripts (No CLI Required)

```bash
# macOS / Linux / SSH
./install.sh                  # installs seikoagy-core
./install.sh core gamedev     # installs core + gamedev
./install.sh all              # installs all three packs
```

```powershell
# Windows PowerShell
.\install.ps1                # installs seikoagy-core
.\install.ps1 -Packs core,gamedev
.\install.ps1 -Packs all
```

### Antigravity Remote Agents (Cloud Sandbox)

Attach this repository (`Saikojin/SeikoAGY`) as a **GitHub Resource** in your Remote Project. Its root `.agents/skills.json` and `.agents/rules/AGENTS.md` automatically register `seikoagy-core` in cloud sessions.

## Updating from SeikoClaw-Harness

Do not edit generated skill copies here directly. Edit canonical sources in `SeikoClaw-Harness` and run:

```bash
python seikoclaw.py build-agy-plugin --out ../SeikoAGY
```
