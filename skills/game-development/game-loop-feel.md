---
name: Game Loop & Feel
slug: game-loop-feel
domain: game-development
description: Make games that run smoothly and feel good.
keywords: game, gamedev, loop, physics, feel
models: all
version: 1.0.0
---

## Practices
- Separate update (fixed timestep) from render; multiply movement by delta time.
- "Game feel": add juice — screen shake, easing, hit-pause, sound, particles.
- Prototype the core loop first; find the fun before building content.
- Pool objects; avoid per-frame allocation to prevent GC stutter.

## Pitfalls
- Physics tied to frame rate; no feedback on actions; scope creep before fun is found.
