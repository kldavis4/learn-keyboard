import { Day } from './types'

export const DAYS: Day[] = [

  // ─── WEEK 1 ───────────────────────────────────────────────────────────────

  {
    id: 1, week: 1, phase: 'Foundation', title: 'Meet the C chord',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Sit at the keyboard. Place your right thumb on Middle C.' },
          { type: 'text', content: 'Curl your fingers naturally — don\'t flatten them.' },
          { type: 'text', content: 'Press C–E–G together. Hold 3 seconds. Release. Repeat 10 times.' },
          { type: 'key',  content: 'All three notes should sound at the same instant. No rolled or staggered notes.' },
        ],
      },
      {
        label: 'Drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'C chord, count 1–2–3–4, lift, pause, repeat.' },
          { type: 'keys', content: 'C . E . G  (fingers: 1 – 3 – 5)' },
          { type: 'chord', content: 'C major', chords: ['C'] },
          { type: 'text', content: 'After 10 clean reps, try C → lift → C faster while keeping all notes even.' },
          { type: 'text', content: 'If one note is quieter, your finger curve is uneven. Adjust.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: '5 very slow C chords. Focus only on the sound — is it clean?' },
        ],
      },
    ],
  },

  {
    id: 2, week: 1, phase: 'Foundation', title: 'Meet the Am chord',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: '10 clean C chords from yesterday. No rushing.' },
        ],
      },
      {
        label: 'Drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'Find the A below Middle C. Thumb on A.' },
          { type: 'keys', content: 'A . C . E  (fingers: 1 – 3 – 5)' },
          { type: 'chord', content: 'A minor', chords: ['Am'] },
          { type: 'text', content: 'Am chord 10 times slowly. Then alternate: C → Am → C → Am.' },
          { type: 'key',  content: 'C and Am share two notes (C and E). Your hand barely moves between them.' },
          { type: 'text', content: 'Count 4 beats on each chord: C(1234) Am(1234) C(1234) Am(1234).' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Slow C → Am, five times. Eyes closed if you can.' },
        ],
      },
    ],
  },

  {
    id: 3, week: 1, phase: 'Foundation', title: 'Meet the F chord',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'C → Am alternation, 8 reps, slow and clean.' },
        ],
      },
      {
        label: 'Drill', duration: '7 min',
        instructions: [
          { type: 'text', content: 'Find F below Middle C. Thumb on F.' },
          { type: 'keys', content: 'F . A . C  (fingers: 1 – 3 – 5)' },
          { type: 'chord', content: 'F major', chords: ['F'] },
          { type: 'text', content: 'F chord 10 times alone. Then C → F → C → F.' },
          { type: 'key',  content: 'F to C is the hardest jump this week — your thumb leaps a fifth, from F up to C. Slow down specifically on that move.' },
          { type: 'text', content: 'Three-chord loop: C(4) → Am(4) → F(4). Repeat 4 times.' },
        ],
      },
      {
        label: 'Cooldown', duration: '1 min',
        instructions: [
          { type: 'text', content: 'One slow pass: C → Am → F.' },
        ],
      },
    ],
  },

  {
    id: 4, week: 1, phase: 'Foundation', title: 'Meet the G chord',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'C → Am → F loop, 3 times slowly.' },
        ],
      },
      {
        label: 'Drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'Find G below Middle C. Thumb on G.' },
          { type: 'keys', content: 'G . B . D  (fingers: 1 – 2 – 5)' },
          { type: 'chord', content: 'G major', chords: ['G'] },
          { type: 'text', content: 'Note: B is the white key just left of C, right after the group of three black keys. The finger placement feels different at first.' },
          { type: 'text', content: 'G chord 10 times alone. Then F → G → F → G.' },
          { type: 'key',  content: 'Try both 1–2–5 and 1–3–5 fingerings. Use whichever feels more stable.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Full loop once slowly: C → Am → F → G.' },
        ],
      },
    ],
  },

  {
    id: 5, week: 1, phase: 'Foundation', title: 'Full 4-chord loop',
    segments: [
      {
        label: 'Warm-up', duration: '1 min',
        instructions: [
          { type: 'text', content: 'Each chord once: C, Am, F, G. Just wake up the shapes.' },
        ],
      },
      {
        label: 'Drill', duration: '7 min',
        instructions: [
          { type: 'text', content: 'The loop: C(4 beats) → Am(4) → F(4) → G(4). Repeat without stopping.' },
          { type: 'keys', content: 'C–E–G  →  A–C–E  →  F–A–C  →  G–B–D' },
          { type: 'chord', content: 'The loop', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'Target: 4 complete loops at a slow, steady tempo.' },
          { type: 'key',  content: 'When you miss a chord, don\'t stop — land something close and keep the beat going. Stopping breaks the rhythm habit.' },
          { type: 'text', content: 'Final loop: try slightly faster than your first.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'One very slow loop. Note which transition still needs work — that\'s Day 6\'s focus.' },
        ],
      },
    ],
  },

  {
    id: 6, week: 1, phase: 'Foundation', title: 'Fix the weak transition',
    segments: [
      {
        label: 'Warm-up', duration: '1 min',
        instructions: [
          { type: 'text', content: 'One full C → Am → F → G loop, easy tempo.' },
        ],
      },
      {
        label: 'Targeted drill', duration: '7 min',
        instructions: [
          { type: 'text', content: 'Identify your weakest transition from yesterday (most likely F→G or Am→F).' },
          { type: 'chord', content: 'The loop', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'Isolate just those two chords: back and forth 20 times, slowly.' },
          { type: 'key',  content: 'Slow is not a crutch — it\'s how the motor pattern gets written. Speed comes later automatically.' },
          { type: 'text', content: 'Then 3 full loops, consciously relaxing your hand on the problem transition.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Full loop twice at a comfortable pace. End on a clean G chord held 4 beats.' },
        ],
      },
    ],
  },

  // ─── WEEK 2 ───────────────────────────────────────────────────────────────

  {
    id: 7, week: 2, phase: 'Foundation', title: 'Consolidate shapes',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Repeat Day 5 structure. Aim for 5 clean loops instead of 4.' },
          { type: 'chord', content: 'The loop', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'Slightly faster tempo than last week\'s best.' },
          { type: 'key',  content: 'By the end of this week the loop should feel unhurried and connected — like music, not a chord exercise.' },
        ],
      },
    ],
  },

  {
    id: 8, week: 2, phase: 'Foundation', title: 'Smooth C–Am transition',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Isolate C→Am: 20 slow reps. Focus on zero hesitation between those two chords.' },
          { type: 'chord', content: 'C → Am', chords: ['C', 'Am'] },
          { type: 'text', content: 'Then full loop 4 times.' },
          { type: 'key',  content: 'C and Am share C and E. Think of it as sliding one finger rather than jumping.' },
        ],
      },
    ],
  },

  {
    id: 9, week: 2, phase: 'Foundation', title: 'Smooth F–G transition',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Isolate F→G: 20 slow reps. This is usually the last stubborn transition.' },
          { type: 'chord', content: 'F → G', chords: ['F', 'G'] },
          { type: 'text', content: 'Then full loop 4 times.' },
          { type: 'key',  content: 'F→G requires the biggest hand shift. Watch your thumb — it should move first, not last.' },
        ],
      },
    ],
  },

  {
    id: 10, week: 2, phase: 'Foundation', title: 'Eyes-closed drill',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Play the full 4-chord loop with eyes closed for at least 2 minutes.' },
          { type: 'chord', content: 'The loop', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'When you open your eyes, note which chord you drifted on.' },
          { type: 'key',  content: 'Closing your eyes forces your hand to own the shapes, not your eyes. This is an important milestone.' },
          { type: 'text', content: 'End with 4 open-eyed loops at your best tempo this week.' },
        ],
      },
    ],
  },

  {
    id: 11, week: 2, phase: 'Foundation', title: 'Tempo push',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Use the EZ-220 metronome. Set it to 60 BPM.' },
          { type: 'text', content: 'Play the loop with 4 beats per chord at 60 BPM. Do 5 loops.' },
          { type: 'chord', content: 'The loop', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'key',  content: 'If the metronome makes you tense, turn it off. Internal tempo first. Metronome second.' },
          { type: 'text', content: 'If 60 BPM is easy, try 70. If it\'s hard, stay at 60.' },
        ],
      },
    ],
  },

  {
    id: 12, week: 2, phase: 'Foundation', title: 'Performance test',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Play 4 loops straight through as if someone is listening.' },
          { type: 'chord', content: 'The loop', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'No stopping. No restarting. When you miss — keep going.' },
          { type: 'key',  content: 'This mindset shift starts now. Performers don\'t stop. They recover. Train that from day one.' },
          { type: 'text', content: 'Record yourself on your phone for one loop. It\'s a baseline — you\'ll want it in Week 7.' },
        ],
      },
    ],
  },

  // ─── WEEK 3 ───────────────────────────────────────────────────────────────

  {
    id: 13, week: 3, phase: 'Foundation', title: 'Left hand alone',
    segments: [
      {
        label: 'Left hand warm-up', duration: '3 min',
        instructions: [
          { type: 'text', content: 'Left pinky only. Find C two octaves below Middle C.' },
          { type: 'keys', content: 'LH sequence: C (pinky)  →  A  →  F  →  G' },
          { type: 'chord', content: 'Left-hand roots', chords: ['LH-C', 'LH-A', 'LH-F', 'LH-G'] },
          { type: 'text', content: 'Each root note 4 times. Move through C → A → F → G slowly.' },
          { type: 'key',  content: 'You want the pinky landing confidently, not hunting. Watch it until it knows the way.' },
        ],
      },
      {
        label: 'Coordination drill', duration: '5 min',
        instructions: [
          { type: 'text', content: 'C chord only: left pinky C + right hand C chord, simultaneously.' },
          { type: 'text', content: '4 beats together, then lift both hands. Repeat 8 times.' },
          { type: 'text', content: 'Then Am: LH A + RH Am. 8 reps. Then F, then G.' },
          { type: 'key',  content: 'If coordination falls apart, go half speed. There is no floor — go as slow as needed.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Full loop once, two hands: C → Am → F → G. As slow as needed.' },
        ],
      },
    ],
  },

  {
    id: 14, week: 3, phase: 'Foundation', title: 'Two-hand loop, slow',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Left hand roots alone: C → A → F → G, 3 loops.' },
        ],
      },
      {
        label: 'Main drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'Full two-hand loop: LH root + RH chord for all four chords.' },
          { type: 'keys', content: '[LH C + RH C–E–G]  →  [LH A + RH A–C–E]  →  [LH F + RH F–A–C]  →  [LH G + RH G–B–D]' },
          { type: 'chord', content: 'Right-hand chords', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: '4 beats per chord. Count aloud or tap your foot.' },
          { type: 'text', content: 'Target: 4 complete loops without the left hand losing its place.' },
          { type: 'key',  content: 'The left hand will want to watch the right. That\'s normal at this stage.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'One loop, eyes closed. Just listen.' },
        ],
      },
    ],
  },

  {
    id: 15, week: 3, phase: 'Foundation', title: 'Tighten the sync',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Two-hand loop twice at yesterday\'s tempo.' },
        ],
      },
      {
        label: 'Sync drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'Record yourself on your phone for one loop. Play it back.' },
          { type: 'text', content: 'Do the hands land together, or does one lag? Which chord is the problem?' },
          { type: 'text', content: 'Isolate that chord: LH + RH together, 10 slow reps. Feel both hands as one action.' },
          { type: 'chord', content: 'The loop', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'key',  content: 'Synchronization feels like both hands are controlled by a single decision, not two.' },
          { type: 'text', content: 'Do 4 full loops after the isolation drill.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'One loop, slightly faster than your warm-up pace.' },
        ],
      },
    ],
  },

  {
    id: 16, week: 3, phase: 'Foundation', title: 'Add a simple rhythm',
    segments: [
      {
        label: 'Warm-up', duration: '1 min',
        instructions: [
          { type: 'text', content: 'Two-hand loop once, slow.' },
        ],
      },
      {
        label: 'Rhythm drill', duration: '7 min',
        instructions: [
          { type: 'text', content: 'Instead of holding each chord 4 beats, try: play on beat 1, replay on beat 3.' },
          { type: 'text', content: 'Pattern per chord: PLAY–hold–PLAY–hold (beats 1–2–3–4).' },
          { type: 'text', content: 'LH plays once per chord (beat 1 only). RH plays twice per chord.' },
          { type: 'chord', content: 'The loop', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'key',  content: 'Keep the left hand simple — one note per chord. The rhythm comes from the right hand.' },
          { type: 'text', content: '4 loops with this pattern.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'One loop with the original hold-4-beats style. Enjoy how solid it sounds now.' },
        ],
      },
    ],
  },

  {
    id: 17, week: 3, phase: 'Foundation', title: 'Consolidation',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Two clean loops at your best tempo.' },
        ],
      },
      {
        label: 'Main drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'Alternate styles every loop:' },
          { type: 'text', content: 'Loop 1: hold 4 beats per chord (steady, simple).' },
          { type: 'text', content: 'Loop 2: play–hold–play–hold rhythm pattern.' },
          { type: 'chord', content: 'The loop', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'Do this 3 times (6 loops total).' },
          { type: 'key',  content: 'Switching styles proves your hands own the material, not just one pattern.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Eyes closed, one loop at your most comfortable tempo. This is what progress feels like.' },
        ],
      },
    ],
  },

  // ─── WEEK 4 ───────────────────────────────────────────────────────────────

  {
    id: 18, week: 4, phase: 'Technique', title: 'C major, all inversions',
    segments: [
      {
        label: 'Drill', duration: '8 min',
        instructions: [
          { type: 'text', content: 'C root position (C–E–G) → 1st inversion (E–G–C) → 2nd inversion (G–C–E) → back down.' },
          { type: 'keys', content: 'C–E–G  →  E–G–C  →  G–C–E  →  E–G–C  →  C–E–G' },
          { type: 'chord', content: 'C — root · 1st · 2nd inversion', chords: ['C', 'C1', 'C2'] },
          { type: 'text', content: 'Repeat this up-down sequence 10 times. Each chord held 2 beats.' },
          { type: 'key',  content: 'You\'re not jumping — you\'re rolling through adjacent notes. Your hand stays in roughly the same area.' },
          { type: 'text', content: 'Left hand: just hold C the whole time. Don\'t move it.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Play the regular C–Am–F–G loop. Notice how it feels after inversion work.' },
        ],
      },
    ],
  },

  {
    id: 19, week: 4, phase: 'Technique', title: 'All four chords, all inversions',
    segments: [
      {
        label: 'Drill', duration: '8 min',
        instructions: [
          { type: 'text', content: 'Repeat yesterday\'s pattern (root → 1st → 2nd → 1st → root) for each chord.' },
          { type: 'keys', content: 'Am:  A–C–E  →  C–E–A  →  E–A–C' },
          { type: 'chord', content: 'Am — root · 1st · 2nd', chords: ['Am', 'Am1', 'Am2'] },
          { type: 'keys', content: 'F:   F–A–C  →  A–C–F  →  C–F–A' },
          { type: 'chord', content: 'F — root · 1st · 2nd', chords: ['F', 'F1', 'F2'] },
          { type: 'keys', content: 'G:   G–B–D  →  B–D–G  →  D–G–B' },
          { type: 'chord', content: 'G — root · 1st · 2nd', chords: ['G', 'G1', 'G2'] },
          { type: 'text', content: '2 minutes on each chord.' },
          { type: 'key',  content: 'Look at the inversion reference freely — the goal is building shapes, not recall from memory.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'One loop in root position only. A rest from inversion work.' },
        ],
      },
    ],
  },

  {
    id: 20, week: 4, phase: 'Technique', title: 'Voice-led progression',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Each chord through all 3 inversions, just C and Am.' },
        ],
      },
      {
        label: 'Main drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'Goal: play C → Am → F → G choosing the inversion that keeps your hand most stationary.' },
          { type: 'text', content: 'Suggested voice-led path:' },
          { type: 'keys', content: 'C: E–G–C (1st)  →  Am: E–A–C (2nd)  →  F: F–A–C (root)  →  G: D–G–B (2nd)' },
          { type: 'chord', content: 'Voice-led path', chords: ['C1', 'Am2', 'Fvl', 'G2'] },
          { type: 'text', content: 'This path means your right hand barely moves. Most notes are shared or adjacent.' },
          { type: 'text', content: 'Play this specific sequence 8 times slowly. Left hand: root notes as before.' },
          { type: 'key',  content: 'It will feel awkward. That\'s the new motor pattern forming. Keep going slowly.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Alternate: one root-position loop, one voice-led loop. Hear the difference.' },
        ],
      },
    ],
  },

  {
    id: 21, week: 4, phase: 'Technique', title: 'Voice leading — build fluency',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Voice-led sequence from yesterday, twice slowly.' },
        ],
      },
      {
        label: 'Main drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'Same voice-led path: 1st-inv C → 2nd-inv Am → root F → 2nd-inv G.' },
          { type: 'chord', content: 'Voice-led path', chords: ['C1', 'Am2', 'Fvl', 'G2'] },
          { type: 'text', content: 'Gradually increase tempo over 6 minutes. Stay clean — if you miss, slow down.' },
          { type: 'text', content: 'Add the Day 16 rhythm pattern (play–hold–play–hold) in the right hand.' },
          { type: 'key',  content: 'Adding rhythm to inversions at the same time is ambitious. If it\'s too much, drop the rhythm and add it back next session.' },
          { type: 'text', content: 'Target: 6 clean loops at a musical tempo.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Record one loop. Compare to your Day 15 recording. The difference should be clear.' },
        ],
      },
    ],
  },

  // ─── WEEKS 5–6 ────────────────────────────────────────────────────────────

  {
    id: 22, week: 5, phase: 'Technique', title: 'Root + 5th, left hand',
    segments: [
      {
        label: 'Drill', duration: '8 min',
        instructions: [
          { type: 'text', content: 'Left hand: pinky on root, thumb on 5th, played simultaneously.' },
          { type: 'keys', content: 'LH C: pinky=C thumb=G  |  Am: pinky=A thumb=E  |  F: pinky=F thumb=C  |  G: pinky=G thumb=D' },
          { type: 'chord', content: 'Left hand: root + 5th', chords: ['C5th', 'A5th', 'F5th', 'G5th'] },
          { type: 'text', content: 'Left hand alone first: C root+5th 8 times, then Am, F, G.' },
          { type: 'text', content: 'Then full loop: LH root+5th + RH voice-led chords.' },
          { type: 'key',  content: 'The two-note left hand feels like a stretch at first. Keep the wrist relaxed — tension kills accuracy.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'One loop: single root LH. One loop: root+5th LH. Hear the difference.' },
        ],
      },
    ],
  },

  {
    id: 23, week: 5, phase: 'Technique', title: 'Root + 5th — fluency',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'LH root+5th on each chord, 4 reps each. Relaxed wrist.' },
        ],
      },
      {
        label: 'Main drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'Full loop: LH root+5th + RH voice-led inversions + Day 16 rhythm in RH.' },
          { type: 'chord', content: 'Left hand: root + 5th', chords: ['C5th', 'A5th', 'F5th', 'G5th'] },
          { type: 'text', content: '4 full loops. Increase tempo slightly each loop.' },
          { type: 'key',  content: 'Discomfort = learning. Persistent pain = stop. The stretch should feel like effort, not strain.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Record a loop. This is your baseline before the arpeggio upgrade.' },
        ],
      },
    ],
  },

  {
    id: 24, week: 5, phase: 'Technique', title: 'Left hand arpeggio intro',
    segments: [
      {
        label: 'Drill', duration: '8 min',
        instructions: [
          { type: 'text', content: 'Arpeggio: left hand plays root (pinky, beat 1) → 5th (index, beat 2) → root one octave up (thumb, beat 3) → rest (beat 4).' },
          { type: 'keys', content: 'C arpeggio:  C(beat1)  →  G(beat2)  →  C-high(beat3)  →  rest(beat4)' },
          { type: 'chord', content: 'Left-hand arpeggios (root → 5th → octave)', chords: ['C-arp', 'A-arp', 'F-arp', 'G-arp'] },
          { type: 'text', content: 'Practice C arpeggio alone for 2 minutes. Hand stays in position — only fingers move.' },
          { type: 'text', content: 'Then Am, F, G arpeggios — 1 minute each.' },
          { type: 'key',  content: 'The arpeggio replaces the root note entirely. Right hand holds the chord while left hand moves.' },
          { type: 'text', content: 'Try one full loop: LH arpeggio + RH root-position chords (not voice-led yet).' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'One loop with LH root only. One with arpeggio. The second should sound noticeably richer.' },
        ],
      },
    ],
  },

  {
    id: 25, week: 5, phase: 'Technique', title: 'Arpeggio + voice leading',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'LH arpeggio on each chord, one loop.' },
        ],
      },
      {
        label: 'Main drill', duration: '7 min',
        instructions: [
          { type: 'text', content: 'Full combination: LH arpeggio + RH voice-led inversions.' },
          { type: 'keys', content: 'RH: E–G–C  →  E–A–C  →  F–A–C  →  D–G–B  |  LH: arpeggios on C, A, F, G' },
          { type: 'chord', content: 'Right hand (voice-led)', chords: ['C1', 'Am2', 'Fvl', 'G2'] },
          { type: 'text', content: 'Start with just C and Am for 2 minutes. Add F, then G.' },
          { type: 'key',  content: 'This combination is what players use for ballads. You\'re building a real technique.' },
          { type: 'text', content: '3 complete loops at a slow musical tempo.' },
        ],
      },
      {
        label: 'Cooldown', duration: '1 min',
        instructions: [
          { type: 'text', content: 'One loop at your best speed. Eyes closed.' },
        ],
      },
    ],
  },

  {
    id: 26, week: 5, phase: 'Technique', title: 'Free exploration',
    segments: [
      {
        label: 'Free play', duration: '10 min',
        instructions: [
          { type: 'text', content: 'No structured drill today. 10 minutes of just playing.' },
          { type: 'text', content: 'Alternate between: root-only LH, root+5th LH, arpeggio LH.' },
          { type: 'text', content: 'Try faster than usual. Try slower.' },
          { type: 'key',  content: 'Exploration sessions let the patterns settle into long-term memory. Don\'t skip them.' },
        ],
      },
    ],
  },

  {
    id: 27, week: 6, phase: 'Technique', title: 'Arpeggio with metronome',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'LH arpeggio loop twice. RH voice-led loop twice. Separate hands.' },
        ],
      },
      {
        label: 'Main drill', duration: '6 min',
        instructions: [
          { type: 'text', content: 'Full combination with EZ-220 metronome at 70 BPM.' },
          { type: 'text', content: 'Each chord gets 4 beats. LH arpeggio fills beats 1–3. RH holds.' },
          { type: 'chord', content: 'Left-hand arpeggios', chords: ['C-arp', 'A-arp', 'F-arp', 'G-arp'] },
          { type: 'text', content: '5 loops. If metronome destabilizes, turn it off — internal tempo first.' },
          { type: 'key',  content: 'By end of Week 6 this should feel automatic. Week 7 adds a real song on top.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'One loop, no metronome. Just feel.' },
        ],
      },
    ],
  },

  {
    id: 28, week: 6, phase: 'Technique', title: 'Root+5th at higher tempo',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Repeat Day 22 structure with LH root+5th, but push toward 80 BPM.' },
          { type: 'chord', content: 'Left hand: root + 5th', chords: ['C5th', 'A5th', 'F5th', 'G5th'] },
          { type: 'text', content: '5 full loops. Start at 70, increase to 80 if clean.' },
          { type: 'key',  content: 'Clean at slow speed transfers to fast. Sloppy at fast speed transfers nothing.' },
        ],
      },
    ],
  },

  {
    id: 29, week: 6, phase: 'Technique', title: 'Arpeggio at higher tempo',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Repeat Day 24 arpeggio structure at 75–80 BPM.' },
          { type: 'text', content: 'Full combination: LH arpeggio + RH voice-led chords.' },
          { type: 'chord', content: 'Left-hand arpeggios', chords: ['C-arp', 'A-arp', 'F-arp', 'G-arp'] },
          { type: 'key',  content: 'Goal by Day 30: arpeggio loop at 80 BPM, clean. That\'s your foundation for the song work ahead.' },
        ],
      },
    ],
  },

  {
    id: 30, week: 6, phase: 'Technique', title: 'Song prep — choose your song',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Identify your Week 7 song today. Good options using C–Am–F–G:' },
          { type: 'chord', content: 'Your C–Am–F–G toolkit', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'Let It Be (Beatles) · No Woman No Cry (Bob Marley) · Let Her Go (Passenger) · Someone Like You (Adele) · Leaving on a Jet Plane (John Denver)' },
          { type: 'text', content: 'Find a piano chord chart on chordify.net or ultimateguitar.com. Study the chord changes — don\'t play yet.' },
          { type: 'text', content: 'Practice your arpeggio loop for 8 minutes at 80 BPM to close out the session.' },
          { type: 'key',  content: 'Mentally rehearsing the chord map before touching the keys accelerates Week 7 significantly.' },
        ],
      },
    ],
  },

  // ─── WEEK 7 ───────────────────────────────────────────────────────────────

  {
    id: 31, week: 7, phase: 'Application', title: 'Song analysis + intro',
    segments: [
      {
        label: 'Analysis', duration: '3 min',
        instructions: [
          { type: 'text', content: 'Look at your chord chart. Mark: how many unique chords? Where do they change? How fast?' },
          { type: 'chord', content: 'Your core chords', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'Identify the intro (first 4–8 bars). This is what you\'ll learn today.' },
          { type: 'key',  content: 'Most songs repeat the same chord sequence 4–6 times through verses and chorus. You only need to learn the pattern once.' },
        ],
      },
      {
        label: 'Intro drill', duration: '5 min',
        instructions: [
          { type: 'text', content: 'Play the intro chord sequence with LH roots only. No arpeggio yet — learn the map first.' },
          { type: 'text', content: 'If the intro has an unfamiliar chord (Dm, Em), play the root note and a simple 3-note voicing.' },
          { type: 'chord', content: 'Common extras', chords: ['Dm', 'Em'] },
          { type: 'text', content: 'Repeat the intro 6 times slowly.' },
        ],
      },
      {
        label: 'Cooldown', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Intro twice with LH arpeggio. It\'ll be rough — that\'s expected.' },
        ],
      },
    ],
  },

  {
    id: 32, week: 7, phase: 'Application', title: 'Verse section',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Intro chord sequence twice, any LH pattern.' },
        ],
      },
      {
        label: 'Drill', duration: '7 min',
        instructions: [
          { type: 'text', content: 'Identify the verse chord sequence. Learn the first verse.' },
          { type: 'chord', content: 'Your core chords', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: '4 chord-chart lines at a time. Each line 3 times before moving to the next.' },
          { type: 'key',  content: 'Don\'t start from the beginning every time. Master line 2 before looping back to line 1.' },
          { type: 'text', content: 'End with: intro → verse 1, played through once slowly.' },
        ],
      },
      {
        label: 'Cooldown', duration: '1 min',
        instructions: [
          { type: 'text', content: 'Hum or sing the melody while you play. Even badly — it wires the music together.' },
        ],
      },
    ],
  },

  {
    id: 33, week: 7, phase: 'Application', title: 'Chorus section',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Intro + verse 1 from yesterday, once through.' },
        ],
      },
      {
        label: 'Drill', duration: '7 min',
        instructions: [
          { type: 'text', content: 'Find the chorus in your chord chart. Most choruses reuse the same 4 chords in different order or timing.' },
          { type: 'chord', content: 'Your core chords', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'Learn the chorus line by line.' },
          { type: 'text', content: 'End with: intro → verse → chorus, slowly.' },
          { type: 'key',  content: 'The verse-to-chorus transition is where timing usually changes. Mark that spot and slow down specifically there.' },
        ],
      },
      {
        label: 'Cooldown', duration: '1 min',
        instructions: [
          { type: 'text', content: 'One pass of whichever section felt weakest.' },
        ],
      },
    ],
  },

  {
    id: 34, week: 7, phase: 'Application', title: 'Bridge + full run-through',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'Chorus twice, then verse once.' },
        ],
      },
      {
        label: 'Bridge', duration: '4 min',
        instructions: [
          { type: 'text', content: 'Learn the bridge if the song has one. If not, use this time for the second verse.' },
          { type: 'text', content: 'Most bridges are 4–8 bars. Learn in two halves.' },
        ],
      },
      {
        label: 'Full run-through', duration: '4 min',
        instructions: [
          { type: 'text', content: 'Play the complete song start to finish, slowly.' },
          { type: 'chord', content: 'Your core chords', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'When you hit an uncertain chord — play something close and keep going. Do not stop.' },
          { type: 'key',  content: 'A first full run-through will have mistakes. That\'s the point. Your brain now knows the shape of the whole song.' },
        ],
      },
    ],
  },

  {
    id: 35, week: 7, phase: 'Application', title: 'Performance tempo',
    segments: [
      {
        label: 'Warm-up', duration: '2 min',
        instructions: [
          { type: 'text', content: 'The weakest section from yesterday. Drill it specifically.' },
        ],
      },
      {
        label: 'Tempo build', duration: '5 min',
        instructions: [
          { type: 'text', content: 'Play through the song 3 times, increasing tempo each time.' },
          { type: 'text', content: 'Third pass: at a pace that sounds like the actual song.' },
          { type: 'chord', content: 'Your core chords', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'Add LH arpeggio or root+5th — whichever feels stable at this tempo.' },
        ],
      },
      {
        label: 'Performance run', duration: '3 min',
        instructions: [
          { type: 'text', content: 'Record yourself playing the song start to finish.' },
          { type: 'text', content: 'No stopping. No restarting. Treat it as a performance.' },
          { type: 'key',  content: 'You have a performable song. It won\'t be perfect — no first-month version is. Play it for someone this week. The nerves are part of the development.' },
        ],
      },
    ],
  },

  // ─── WEEK 8 ───────────────────────────────────────────────────────────────

  {
    id: 36, week: 8, phase: 'Expand', title: 'New key chord shapes',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Choose your new key: G major (G–Em–C–D), A minor (Am–F–C–G), or D major (D–Bm–G–A).' },
          { type: 'chord', content: 'G major', chords: ['G', 'Em', 'C', 'D'] },
          { type: 'chord', content: 'A minor', chords: ['Am', 'F', 'C', 'G'] },
          { type: 'chord', content: 'D major', chords: ['D', 'Bm', 'G', 'A'] },
          { type: 'text', content: 'Learn the 4 chords in root position, right hand only. Repeat the Week 1 Day 1–4 approach.' },
          { type: 'key',  content: 'It\'ll take 2 days instead of 4. The technique is already there — you\'re just learning new positions.' },
        ],
      },
    ],
  },

  {
    id: 37, week: 8, phase: 'Expand', title: 'New key + left hand',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Add LH roots to the new key chords. Full loop with both hands.' },
          { type: 'text', content: 'Notice: some shapes repeat from C major — Em uses the same shape as G, etc.' },
          { type: 'chord', content: 'Example: G major key', chords: ['G', 'Em', 'C', 'D'] },
          { type: 'key',  content: 'Pattern recognition across keys speeds up learning dramatically. Your hands already know these shapes.' },
        ],
      },
    ],
  },

  {
    id: 38, week: 8, phase: 'Expand', title: 'Cross-key fluency',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: '4 bars in C major, then 4 bars in the new key, alternating.' },
          { type: 'chord', content: 'C major (for comparison)', chords: ['C', 'Am', 'F', 'G'] },
          { type: 'text', content: 'Do 5 full alternating loops.' },
          { type: 'key',  content: 'This starts building the ability to play songs that mix keys — which is most songs.' },
        ],
      },
    ],
  },

  {
    id: 39, week: 8, phase: 'Expand', title: 'New key song',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Find a song in your new key. Learn the intro chord sequence only.' },
          { type: 'text', content: 'Same approach as Day 31: LH roots only, 6 repetitions, then try arpeggio.' },
          { type: 'key',  content: 'You now have the tools to learn any song using common chords. The 8-week program has done its job.' },
        ],
      },
    ],
  },

  {
    id: 40, week: 8, phase: 'Expand', title: 'Repertoire maintenance',
    segments: [
      {
        label: 'Session', duration: '10 min',
        instructions: [
          { type: 'text', content: 'Play your Week 7 song start to finish (5 min).' },
          { type: 'text', content: 'Then spend 5 min on the new key song intro.' },
          { type: 'key',  content: 'This "maintain + grow" structure is your long-term daily habit. Sustains indefinitely at 10 minutes a day.' },
          { type: 'text', content: 'By Month 3, aim for 3 songs you can play confidently for others — different keys, different feels. That\'s a genuine casual repertoire.' },
        ],
      },
    ],
  },

]

export const WEEKS = [
  { number: 1, label: 'Weeks 1–2', phase: 'Foundation' as const, title: 'C, Am, F, G chord shapes — right hand only', days: [1,2,3,4,5,6,7,8,9,10,11,12] },
  { number: 3, label: 'Week 3',    phase: 'Foundation' as const, title: 'Add left hand root notes',                   days: [13,14,15,16,17] },
  { number: 4, label: 'Week 4',    phase: 'Technique'  as const, title: 'Chord inversions — smooth voice leading',     days: [18,19,20,21] },
  { number: 5, label: 'Weeks 5–6', phase: 'Technique'  as const, title: 'Left hand patterns — root+5th and arpeggios', days: [22,23,24,25,26,27,28,29,30] },
  { number: 7, label: 'Week 7',    phase: 'Application' as const, title: 'Learn one complete song',                    days: [31,32,33,34,35] },
  { number: 8, label: 'Week 8+',   phase: 'Expand'     as const, title: 'Add a new key + build your repertoire',       days: [36,37,38,39,40] },
]

export const PHASE_COLORS = {
  Foundation:  { bg: '#E1F5EE', text: '#0F6E56', border: '#9FE1CB' },
  Technique:   { bg: '#EEEDFE', text: '#3C3489', border: '#AFA9EC' },
  Application: { bg: '#FAEEDA', text: '#633806', border: '#FAC775' },
  Expand:      { bg: '#FAECE7', text: '#712B13', border: '#F5C4B3' },
}
