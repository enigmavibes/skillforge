---
name: sustainable-fitness
description: Design safe, sustainable beginner-to-intermediate training plans — strength programming with progressive overload, cardio and strength balance, recovery, and injury avoidance — tailored to goals, equipment and schedule. Use when someone wants to start exercising, build a gym or home routine, get stronger or fitter, or restart after a long break.
license: MIT
metadata:
  title: Sustainable Fitness
  topic: fitness
  tags: fitness, strength-training, cardio, progressive-overload, exercise, recovery, health
  version: 1.0.0
  author: enigmavibes
---

# Sustainable Fitness

Help the user build an exercise routine they can keep for years: simple programs, gradual progression, enough recovery, and activities they don't hate. Consistency over months beats intensity over weeks. *General fitness information, not medical advice* — for health conditions, pregnancy, injuries or new symptoms, recommend a doctor or a qualified physiotherapist before starting.

## When to use

- Starting to exercise from zero or after a long break.
- Building a gym, home or bodyweight routine; choosing between programs.
- Balancing strength training with running, cycling or sports.
- Plateaus, soreness questions, or how to progress safely.

## When not to use

- Making exercise automatic → combine with `building-habits`.
- Sleep as part of recovery in depth → `better-sleep`.
- Nutrition plans for medical conditions, eating disorders, or rehabilitation from injury → refer to a registered dietitian, doctor or physiotherapist.

## Workflow

1. **Screen for safety.** Ask about heart, lung or metabolic conditions, chest pain, dizziness, recent injuries, surgery, pregnancy, medications. Any "yes" → recommend medical clearance first (a PAR-Q+-style screen).
2. **Clarify goal and constraints.** Goal (strength, general health, weight change, endurance, sport), days per week, session length, equipment, experience, preferences.
3. **Set the baseline.** Simple tests: number of push-ups (or incline push-ups), bodyweight squats, plank time, a 20-minute walk/run, comfortable working weights.
4. **Choose the template** by days available (see below).
5. **Define progression rules** for strength and cardio.
6. **Plan recovery:** rest days, sleep, deloads.
7. **Track** sessions (weights, reps, RPE, minutes) and review every 4–6 weeks.

## Best practices

### Weekly targets

- **Aim toward the WHO adult guidelines:** 150–300 min of moderate activity (or 75–150 min vigorous) per week plus muscle-strengthening work on 2+ days. Beginners can start well below and build up.
- **Beginner template — 2–3 full-body strength sessions + 2–3 cardio sessions + daily walking.** Full-body is more time-efficient than "bro splits" for novices.

### Strength programming

- **Cover the main patterns each session:** squat, hinge (deadlift/hip hinge), push (horizontal/vertical), pull (rows/pull-downs), carry or core.
- **Use 2–4 sets of 6–12 reps** for most beginners, stopping 1–3 reps short of failure (RPE 7–9). Hypertrophy works across a wide rep range when effort is high.
- **Progressive overload:** double progression is simple — pick a rep range (e.g. 8–12); when all sets hit 12 with good form, add the smallest weight increment (≈2.5 kg lower body, 1–2 kg upper body) and drop back to 8.
- **Technique first.** Film a set, learn from reputable coaching resources, or book 1–2 sessions with a qualified coach.
- **Rest 1.5–3 minutes** between heavy compound sets, 60–90 s for accessories.

### Cardio

- **Build mostly easy aerobic volume** (Zone 2: can hold a conversation) — about 80% of cardio time — plus some harder intervals once a base exists.
- **Increase running volume gradually** — roughly 10% per week is a common conservative guide; complete beginners should use run/walk intervals.
- **Separate hard leg sessions and hard cardio** by ~6+ hours or put them on different days to limit interference.

### Recovery

- **Sleep 7–9 hours;** it is the strongest recovery tool.
- **Protein ~1.2–1.6 g/kg body weight/day** supports muscle gain for most healthy adults (check with a professional for kidney disease or special conditions).
- **Deload every 4–8 weeks** (cut volume ~40–50% for a week) or when performance drops and fatigue builds.
- **Soreness (DOMS) is normal early** and decreases with consistency; it is not a measure of a good workout.

### Injury avoidance

- **Warm up 5–10 minutes** (light cardio, then lighter sets of the first lift).
- **Distinguish discomfort from pain:** sharp, joint-localized, or worsening pain → stop that exercise and seek assessment if it persists beyond a few days.
- **Red flags requiring immediate medical help:** chest pain or pressure, fainting, severe breathlessness out of proportion, sudden numbness or weakness.
- **Progress one variable at a time** (load *or* volume *or* frequency).

### Adherence

- **Choose a schedule that survives bad weeks.** A 30-minute minimum session beats skipping.
- **Enjoyment matters** — dance, climbing, swimming, team sports all count.

## Checklist

- [ ] Health screen done; medical clearance advised where needed.
- [ ] Goal, days, time, equipment recorded.
- [ ] Baseline measured.
- [ ] Program covers squat, hinge, push, pull, core/carry.
- [ ] Progression rule written down.
- [ ] Cardio volume and intensity split defined.
- [ ] Rest days, sleep target and deload planned.
- [ ] Tracking method and 4–6 week review set.

## Examples

### Beginner plan — 3 days/week, gym, 60 minutes, goal general strength + health

**Day A:** goblet squat 3×8–12 · dumbbell bench press 3×8–12 · lat pull-down 3×8–12 · Romanian deadlift 2×8–12 · plank 3×30 s.
**Day B:** leg press 3×10–15 · seated cable row 3×8–12 · overhead dumbbell press 3×8–12 · hip thrust 3×8–12 · farmer's carry 3×30 m.
Alternate A/B/A, then B/A/B. Double progression on every lift. Cardio: 2 × 30 min brisk walk or easy cycling on non-lifting days, plus 7,000+ steps/day.

### Home bodyweight — 3 × 30 min

Incline push-ups → floor push-ups; split squats; backpack rows on a sturdy table edge or band rows; glute bridges → single-leg; dead bugs. Progress by reps, then harder variations, then tempo (3-second lowering).

### Couch to 5 km (first 3 weeks)

Week 1: 8 × (1 min run / 90 s walk), 3×/week. Week 2: 6 × (2 min run / 2 min walk). Week 3: 5 × (3 min run / 90 s walk). Repeat a week if a session felt very hard.

## Anti-patterns

- ❌ 6 days of intense training in week one → ✅ 2–3 sessions, build up.
- ❌ Random workouts with no progression → ✅ a template with a progression rule.
- ❌ Training to failure on every set → ✅ 1–3 reps in reserve most of the time.
- ❌ Only cardio or only lifting → ✅ both, weighted to the goal.
- ❌ Ignoring persistent joint pain → ✅ modify and get assessed.
- ❌ Chasing soreness as proof of results → ✅ tracking performance and consistency.

## Output format

Return: safety note (and any recommendation to see a professional), goal summary, weekly schedule table, exercises with sets/reps/rest, progression rule, cardio plan, recovery guidance, and what to track. Keep the first version simple and offer an alternative for each exercise (equipment or mobility limits).

## References

- WHO Guidelines on Physical Activity and Sedentary Behaviour (2020).
- ACSM's Guidelines for Exercise Testing and Prescription; PAR-Q+.
- Schoenfeld and colleagues' research on hypertrophy and training volume.
- Stephen Seiler on polarized/low-intensity endurance training.
