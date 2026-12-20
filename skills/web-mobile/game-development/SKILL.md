---
name: game-development
description: Build small-to-mid games that feel good and actually ship - fixed-timestep game loops, input and game feel (juice), fast prototyping of the core loop, object pooling and performance, and ruthless scope control. Use when starting a game or game jam entry, structuring a game loop, making controls feel better, fixing stutter or GC spikes, or cutting scope to finish.
license: MIT
metadata:
  title: Game Development
  topic: game-development
  tags: gamedev, game-loop, game-feel, prototyping, unity, godot, performance
  version: 1.0.0
  author: enigmavibes
---

# Game Development

Help the user make a game that is fun to play and gets finished. That means proving the core loop in a gray-box prototype before making art, running simulation at a fixed timestep so behavior is deterministic and frame-rate independent, tuning game feel until controls are satisfying, keeping frame time steady, and cutting scope early and often. Applies to Godot, Unity, Unreal, Bevy, PICO-8, and web canvases (Phaser, PixiJS, raw `requestAnimationFrame`).

## When to use

- Starting a new game, prototype or game jam project; choosing an engine.
- Writing or debugging the game loop, physics step, input handling or camera.
- Controls feel floaty, unresponsive or unfair; hits lack impact.
- Frame drops, stutter, garbage collection spikes, too many objects.
- The project is growing out of control and needs a scope plan to ship.

## When not to use

- General web UI → `frontend-design`; general browser performance → `web-performance`.
- Mobile app (non-game) conventions → `mobile-app-ux`.

## Workflow

1. **Write the core loop in one sentence:** the action the player repeats every few seconds and why it is satisfying ("dash through enemies to chain combos before the timer runs out").
2. **Pick the engine for the team, not the hype.** Godot 4 for 2D/small 3D and open source; Unity for broad platform reach and assets; Unreal for high-end 3D; web frameworks for instant browser play. Use what the user knows for a jam.
3. **Gray-box prototype in 1–3 days:** rectangles, placeholder sounds, one level. Playtest: is the verb fun with no art? If not, change the mechanic, not the graphics.
4. **Lock the architecture basics:** fixed-timestep simulation, input buffering, scene/state management, data-driven tuning values.
5. **Juice the core verb** (feedback layer) and tune constants with live-tweakable values.
6. **Vertical slice:** one level at final quality to estimate real production cost.
7. **Scope cut, then content production,** then polish, then playtest with strangers every week.
8. **Ship:** builds on target platforms, settings menu (volume, remapping, fullscreen), save system, a store page or itch.io page with GIFs.

## Best practices

### Game loop and time

- **Fixed timestep for simulation, variable for rendering.** Accumulate real elapsed time, step physics/logic in fixed increments (e.g., 1/60 s), render with interpolation `alpha = accumulator / dt`. Gameplay becomes frame-rate independent and reproducible.
- **Clamp the frame delta** (e.g., max 0.25 s) to avoid the "spiral of death" after a hitch or tab switch.
- **Multiply by delta for any per-frame motion** in variable-step code; use the engine's physics callback (`_physics_process`, `FixedUpdate`) for physics.
- **Separate simulation state from presentation** so you can pause, replay, rewind or run headless tests.

### Game feel (juice)

- **Responsiveness first:** act on input the same frame; target total input-to-photon latency under ~100 ms.
- **Forgiveness mechanics:** coyote time (~0.1 s after leaving a ledge), jump buffering (~0.1 s before landing), generous hitboxes for the player and tight ones for enemies, corner correction.
- **Tunable movement:** acceleration/deceleration curves, variable jump height (cut velocity on release), faster fall than rise (gravity multiplier ~1.5–2 when falling).
- **Layer feedback on impactful events:** hit-stop (2–6 frames of freeze), screen shake with decay (small, and toggleable), particles, squash and stretch, flash on hit, sound with pitch variation (±5–10 %), controller rumble.
- **Juice amplifies a good mechanic; it cannot save a boring one.** Prototype first, juice second.

### Architecture

- **Composition over deep inheritance:** components/nodes (Health, Hurtbox, Mover) combined on entities; ECS when entity counts are large.
- **State machines for player and AI** (idle, run, jump, attack, hurt) — explicit transitions eliminate tangled boolean flags.
- **Event/signal bus for decoupling** (UI listens to `player_damaged`, not the player updating the UI).
- **Data-driven tuning:** speeds, damage, spawn tables in resources/ScriptableObjects/JSON so designers tweak without code changes.
- **Save data versioned** with a schema version number from the first save.

### Performance

- **Know your budget:** 16.6 ms per frame at 60 fps, 8.3 ms at 120 fps; profile (Godot profiler, Unity Profiler, Unreal Insights, browser Performance panel) before optimizing.
- **Pool frequently spawned objects** (bullets, particles, enemies, damage numbers): pre-allocate, deactivate instead of destroying, reuse. Avoid allocating in the hot loop to prevent GC hitches in C#/JS.
- **Spatial partitioning** (grids, quadtrees, physics layers/masks) instead of O(n²) collision checks.
- **Batch draw calls** with sprite atlases and instancing; cull offscreen objects.
- **Fixed physics rate tuned to need** (30–60 Hz for most 2D games).

### Scope control

- **Cut to the smallest game that delivers the core loop.** A polished 15-minute game beats an unfinished epic.
- **Use a must / should / could list** and only start "could" items once "must" ships.
- **Feature freeze at ~70 % of the timeline;** the rest is bugs, polish and builds. For a 48-hour jam: playable by hour 12, content by hour 36, polish and upload after.
- **Avoid scope traps:** multiplayer, procedural everything, custom engines, open worlds, branching narrative — each multiplies effort.

## Checklist

- [ ] Core loop described in one sentence and validated in a gray-box prototype.
- [ ] Fixed-timestep simulation with clamped delta and render interpolation.
- [ ] Input acted on immediately; coyote time and input buffering where relevant.
- [ ] Core verb has layered feedback (visual, audio, timing) with toggles for shake/flash.
- [ ] Player/AI behavior uses explicit state machines.
- [ ] Hot-path objects pooled; no allocations per frame in the main loop.
- [ ] Frame time profiled on the weakest target device.
- [ ] Must/should/could list exists; feature freeze date set.
- [ ] Settings: volume, key remapping, fullscreen, reduced shake/flash.

## Examples

### Fixed timestep loop (JavaScript canvas)

```js
const DT = 1 / 60;
let acc = 0, last = performance.now() / 1000;
let prev = structuredClone(state), curr = state;

function frame(nowMs) {
  const now = nowMs / 1000;
  acc += Math.min(now - last, 0.25); // clamp after hitches
  last = now;
  while (acc >= DT) {
    prev = structuredClone(curr);
    update(curr, DT, input.snapshot());
    acc -= DT;
  }
  render(prev, curr, acc / DT); // interpolate positions
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
```

### Jump with coyote time and buffering (Godot 4, GDScript)

```gdscript
const COYOTE := 0.1
const BUFFER := 0.1
var coyote_t := 0.0
var buffer_t := 0.0

func _physics_process(delta: float) -> void:
    coyote_t = COYOTE if is_on_floor() else coyote_t - delta
    buffer_t = BUFFER if Input.is_action_just_pressed("jump") else buffer_t - delta
    if buffer_t > 0.0 and coyote_t > 0.0:
        velocity.y = -JUMP_SPEED
        buffer_t = 0.0; coyote_t = 0.0
    if Input.is_action_just_released("jump") and velocity.y < 0.0:
        velocity.y *= 0.5  # variable jump height
    var g := GRAVITY * (FALL_MULT if velocity.y > 0.0 else 1.0)
    velocity.y += g * delta
    move_and_slide()
```

### Object pool (Unity C#)

```csharp
var pool = new ObjectPool<Bullet>(
    createFunc: () => Instantiate(prefab),
    actionOnGet: b => b.gameObject.SetActive(true),
    actionOnRelease: b => b.gameObject.SetActive(false),
    defaultCapacity: 128, maxSize: 512);
// fire: var b = pool.Get(); b.Launch(pos, dir, () => pool.Release(b));
```

## Anti-patterns

- ❌ Making art and menus before the mechanic is fun → ✅ gray-box prototype first.
- ❌ Movement tied to frame rate (`x += 5` per frame) → ✅ fixed timestep or delta-scaled motion.
- ❌ `Instantiate`/`new` and `Destroy` for every bullet → ✅ object pools.
- ❌ Boolean soup (`isJumping && !isAttacking && canDash`) → ✅ state machine.
- ❌ Hard-coded tuning constants scattered in code → ✅ data-driven tuning resources.
- ❌ Building a custom engine for a first game → ✅ an established engine.
- ❌ Adding multiplayer "later" → ✅ decide on day one or cut it.
- ❌ Playtesting only with yourself → ✅ watch strangers play silently, take notes.

## Output format

For design or planning: the core loop sentence, a must/should/could scope list, and a milestone plan with dates. For code: complete, engine-idiomatic scripts with tuning values exposed as constants/exports, then bullets on how to tune them. For feel or performance problems: likely causes ranked, the measurement to confirm each, and the fix.

## References

- "Game Programming Patterns" (Robert Nystrom) — game loop, object pool, state, component
- "Fix Your Timestep!" (Glenn Fiedler)
- "Game Feel" (Steve Swink); talks "Juice it or lose it" and "The art of screenshake"
- Godot, Unity and Unreal official documentation and profiler guides
