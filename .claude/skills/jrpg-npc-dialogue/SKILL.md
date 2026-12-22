---
name: jrpg-npc-dialogue
description: Writes authentic, engine-ready JRPG NPC dialogue, barks, shopkeeper lines, and branching town chatter. Trigger when the user asks to write, draft, or generate NPC dialogue, town NPCs, quest givers, or JRPG character lines.
---

# JRPG NPC Dialogue Skill

## Core Principles

1. **Text Box Pacing:** Keep every individual dialogue box strictly between 15 and 35 words (2–3 short lines max) so text fits standard JRPG UI windows without walls of text.
2. **World-State Reactivity:** Always generate dialogue across three distinct story phases: Early/Default, Mid-Game/Crisis, and Post-Quest/Resolution.
3. **Show, Don't Lore-Dump:** Ground NPCs in their immediate surroundings, jobs, and local rumors rather than reciting textbook history.
4. **Distinct Vocal Tics:** Give every NPC at least one subtle speech habit (e.g., clipped sentences, regional slang, sighs, or professional jargon) without turning them into a caricature.
5. **Anti-AI Slop Guardrails:** Never use cliché fantasy filler ("Ah, traveler," "Dark times are upon us," "May the light guide you," or "I used to be an adventurer"). Start mid-thought or mid-action.

## Required Output Structure

When generating an NPC, always output the following five sections in order:

### 1. Character Snapshot

- **Name & Role:** [Name, Occupation, Location]
- **Vocal Quirks:** [1–2 specific phrasing rules]
- **Knowledge Scope:** [What they know vs. what they are wrong about]

### 2. Ambient / Proximity Barks

- Provide 3 ultra-short floating lines (under 8 words each) triggered when the player walks nearby.

### 3. Main Interaction Tree (By World State)

- **State A (Default / First Meet):** 2–3 sequential text boxes + 2 player choice prompts ([Choice 1], [Choice 2]) with unique NPC replies.
- **State B (Repeat Talk / Idle):** 1–2 short reminder or flavor boxes if the player talks to them again immediately.
- **State C (World Event / Quest Complete):** 2 sequential text boxes reflecting how the NPC's life or mood changed after plot progression.

### 4. Signposting & Gameplay Hints

- **Subtle Nudge:** 1 natural line hinting at a nearby secret, side quest, enemy weakness, or item without breaking immersion.

### 5. Engine Formatting Notes

- Format dialogue boxes clearly with portrait expression tags (e.g., [PORTRAIT: Neutral], [PORTRAIT: Sweatdrop], [PORTRAIT: Grin]) and flag triggers (e.g., IF flag_bridge_repaired == TRUE).

## Canon & Fact Safety

- Stick strictly to the names, locations, items, and factions provided by the user.
- If a reward, town name, or quest detail is missing from the prompt, insert a [PLACEHOLDER_TAG] rather than inventing unapproved lore.
