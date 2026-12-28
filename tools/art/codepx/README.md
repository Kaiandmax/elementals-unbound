# Code-drawn pixel art (Game Dev, 2026-12-28)

The fallback for when Retro Diffusion credits run out: villagers, monsters, props and card pictures drawn in Python so they sit beside the RD art. The method, the measured target numbers and the lessons are in the skill `.claude/skills/elementals-pixel-art/SKILL.md`; read that first.

    python3 tools/art/codepx/examples/ned.py OUTDIR          # a villager (+ comparison sheet)
    python3 tools/art/codepx/examples/mouse.py OUTDIR        # a monster
    python3 tools/art/codepx/examples/cloud_hawk.py OUTDIR   # a 160x96 card picture
    python3 tools/art/codepx/examples/dad.py OUTDIR          # like-for-like redraw of char_dad (the adult template)
    python3 tools/art/codepx/metrics.py artpx/char_dad.png OUTDIR/char_ned.png

Nothing here is used by the game until a PNG is copied into `artpx/` or `cardart/` (record it in `artpx/NOTICE.md`).
