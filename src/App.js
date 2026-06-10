import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   PROFILE
───────────────────────────────────────────── */
const PROFILE = {
  name: "Mandhir",
  weight: 87,
  height: 180,
  goal: "Lose fat + build muscle",
  days: 4,
  bmi: (87 / (1.8 * 1.8)).toFixed(1),
  tdee: 2650, // estimated maintenance
  target: 2150, // ~500 cal deficit
  protein: 140, // g/day (1.6g per kg lean mass approx)
};

/* ─────────────────────────────────────────────
   YOUTUBE LINKS — real beginner-targeted videos
───────────────────────────────────────────── */
const YT = {
  "Goblet Squat":           "https://www.youtube.com/watch?v=MxsFDJCAAFQ",
  "Floor Chest Press":      "https://www.youtube.com/watch?v=IE6gdCDhrE0",
  "Bent Over Row":          "https://www.youtube.com/watch?v=roCP6wCXPqo",
  "Glute Bridge":           "https://www.youtube.com/watch?v=OUgsJ8-Vi0E",
  "Dumbbell Shoulder Press":"https://www.youtube.com/watch?v=qEwKCR5JCog",
  "Plank":                  "https://www.youtube.com/watch?v=ASdvN_XEl_c",
  "Dead Bug":               "https://www.youtube.com/watch?v=4XLEnwUr1d8",
  "Romanian Deadlift":      "https://www.youtube.com/watch?v=JCXUYuzwNrM",
  "Reverse Lunge":          "https://www.youtube.com/watch?v=xrPteyQLGAo",
  "Push-Up":                "https://www.youtube.com/watch?v=IODxDxX7oi4",
  "Bicep Curl":             "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
  "One Arm Row":            "https://www.youtube.com/watch?v=pYcpY20QaE8",
  "Tricep Overhead Extension": "https://www.youtube.com/watch?v=YbX7Wd8jQ-Q",
  "Farmer Carry":           "https://www.youtube.com/watch?v=rt17lmnaLSM",
  "Calf Raise":             "https://www.youtube.com/watch?v=-M4-G8p1fCI",
  "Side Plank":             "https://www.youtube.com/watch?v=K2iEjq7-bB0",
  "Cat-Cow":                "https://www.youtube.com/watch?v=kqnua4rHVVA",
  "Bird Dog":               "https://www.youtube.com/watch?v=wiFNA3sqjCA",
  "Superman Hold":          "https://www.youtube.com/watch?v=z6PJMT2y8GQ",
  "Chest-Supported Row":    "https://www.youtube.com/watch?v=k3flJMnbZEI",
  "Lateral Raise":          "https://www.youtube.com/watch?v=3VcKaXpzqRo",
  "Hollow Body Hold":       "https://www.youtube.com/watch?v=LlDNef_Ztsc",
  "Dumbbell Squat":         "https://www.youtube.com/watch?v=Dy28eq2PjcM",
  "Arnold Press":           "https://www.youtube.com/watch?v=6Z15_WdXmVw",
  "Hammer Curl":            "https://www.youtube.com/watch?v=zC3nLlEvin4",
  "Mountain Climber":       "https://www.youtube.com/watch?v=nmwgirgXLYM",
};

/* ─────────────────────────────────────────────
   4-DAY PROGRAM
   Day A: Upper Push + Core
   Day B: Lower + Hinge + Posture
   Day C: Upper Pull + Core
   Day D: Full Body + Carry + Conditioning
───────────────────────────────────────────── */
const PROGRAM = {
  A: {
    name: "Upper Push + Core",
    tag: "Day 1",
    emoji: "💪",
    color: "#4A6FA5",
    duration: "35–40 min",
    focus: "Chest · Shoulders · Triceps · Core",
    warmup: "5 min: arm circles × 15, shoulder rolls × 10 each, 10 push-up negatives (3 sec down), 30s wrist circles",
    cooldown: "Chest doorframe stretch 30s each side, child's pose 45s, neck rolls 30s",
    exercises: [
      {
        name: "Push-Up",
        sets: 3, reps: "8–12", startWeight: "Bodyweight",
        muscles: "Chest, Triceps, Core",
        type: "bodyweight",
        tip: "Start on knees if needed — full range beats partial reps. Hands slightly wider than shoulders. Lower chest to floor slowly (2 sec down, 1 sec up). Graduate to toes when 12 reps feels easy.",
        rest: 60,
        progression: "Week 3: elevate feet on a chair. Week 5: add a pause at the bottom.",
        why: "The foundation of upper body strength. Also trains your core isometrically.",
      },
      {
        name: "Floor Chest Press",
        sets: 3, reps: "10–12", startWeight: "6–8 kg each",
        muscles: "Chest, Triceps, Front Shoulders",
        type: "dumbbell",
        tip: "Lie on floor, feet flat. Lower dumbbells until elbows touch floor — this limits range and protects shoulders. Press straight up. Don't lock out elbows at top.",
        rest: 60,
        progression: "Add 1kg each hand when 12 reps feels comfortable for 2 sessions in a row.",
        why: "Safer than a bench press for beginners — floor acts as a natural range-of-motion guard.",
      },
      {
        name: "Dumbbell Shoulder Press",
        sets: 3, reps: "10", startWeight: "5–6 kg each",
        muscles: "Shoulders, Triceps, Upper Traps",
        type: "dumbbell",
        tip: "Sit or stand. Dumbbells at ear level, palms forward. Press overhead without arching your lower back — brace your core first. Lower slowly (2 sec).",
        rest: 60,
        progression: "Move to Arnold Press (rotation through the press) once comfortable with form.",
        why: "Builds shoulder strength which directly improves posture.",
      },
      {
        name: "Tricep Overhead Extension",
        sets: 3, reps: "12", startWeight: "One 8 kg dumbbell",
        muscles: "Triceps (long head)",
        type: "dumbbell",
        tip: "Hold one dumbbell with both hands overhead. Lower behind head slowly, elbows pointing forward — not flaring out. Press back up. Keep elbows close.",
        rest: 45,
        progression: "Increase to 10kg when 12 reps is easy.",
        why: "Targets the long head of the tricep — often undertrained, important for arm definition.",
      },
      {
        name: "Dead Bug",
        sets: 3, reps: "8 each side", startWeight: "Bodyweight",
        muscles: "Deep Core, Lower Back Stability",
        type: "bodyweight",
        tip: "Lie on back, arms pointing to ceiling, legs at 90°. Press lower back INTO the floor — keep it there the whole time. Lower opposite arm and leg simultaneously, return, switch. Slow and controlled.",
        rest: 45,
        progression: "Week 3: add a 2-second hold at the bottom. Week 5: hold a small dumbbell in each hand.",
        why: "The best core exercise for beginners. Trains your spine to stay neutral — exactly what fixes lower back pain and posture.",
      },
      {
        name: "Plank",
        sets: 3, reps: "25–40 sec", startWeight: "Bodyweight",
        muscles: "Core, Shoulders, Glutes",
        type: "bodyweight",
        tip: "Forearms down, body in a straight line from head to heels. Squeeze glutes and thighs. Push forearms into floor. Don't let hips sag or pike up. Breathe normally.",
        rest: 45,
        progression: "Add 5 seconds each week. Week 6: move to RKC plank (squeeze everything maximally).",
        why: "Teaches full-body tension — the foundation of every lift.",
      },
    ],
  },

  B: {
    name: "Lower Body + Posture",
    tag: "Day 2",
    emoji: "🦵",
    color: "#5A8A6A",
    duration: "35–40 min",
    focus: "Glutes · Hamstrings · Quads · Posture",
    warmup: "5 min: 10 hip circles each leg, 10 leg swings each, 10 slow bodyweight squats, 30s hip flexor stretch each side",
    cooldown: "Pigeon pose 45s each, hamstring stretch 30s each, figure-4 stretch 30s each",
    exercises: [
      {
        name: "Goblet Squat",
        sets: 3, reps: "10–12", startWeight: "8–10 kg",
        muscles: "Quads, Glutes, Core, Upper Back",
        type: "dumbbell",
        tip: "Hold dumbbell vertically at chest. Feet shoulder-width, toes slightly out. Sit DOWN between your knees — elbows push knees out at the bottom. Chest stays tall. Drive through heels to stand.",
        rest: 60,
        progression: "Week 3: pause 2 seconds at the bottom. Week 5: increase to 12–15 kg.",
        why: "The safest, most beginner-friendly squat variation. Also trains upper back posture by keeping the dumbbell at chest.",
      },
      {
        name: "Romanian Deadlift",
        sets: 3, reps: "10–12", startWeight: "8 kg each",
        muscles: "Hamstrings, Glutes, Lower Back",
        type: "dumbbell",
        tip: "Stand tall, soft knee bend. Hinge at hips — push them BACK, not down. Lower dumbbells along your legs until you feel a hamstring stretch (usually mid-shin). Drive hips forward to stand. Keep spine neutral throughout — no rounding.",
        rest: 60,
        progression: "The most important movement to get right. Film yourself side-on to check hip hinge before adding weight.",
        why: "Builds the posterior chain (back of body) which is critical for posture, back health, and fat burning.",
      },
      {
        name: "Reverse Lunge",
        sets: 3, reps: "10 each leg", startWeight: "No weight or 4 kg each",
        muscles: "Quads, Glutes, Balance",
        type: "dumbbell",
        tip: "Step one foot back, lower back knee toward floor. Both knees 90°. Front knee stays over ankle — don't let it cave inward. Push through front heel to return. Easier on knees than forward lunges.",
        rest: 60,
        progression: "Week 3: add dumbbells at sides. Week 5: use a slightly wider step back for more glute activation.",
        why: "Single-leg work fixes imbalances and trains balance — both decline with inactivity.",
      },
      {
        name: "Glute Bridge",
        sets: 3, reps: "15", startWeight: "Bodyweight → dumbbell on hips",
        muscles: "Glutes, Hamstrings, Core",
        type: "bodyweight",
        tip: "Lie on back, feet flat, heels close to glutes. Drive hips to ceiling by squeezing glutes — not by arching your back. Hold 2 seconds at top. Lower slowly. Add a dumbbell across hips when bodyweight is easy.",
        rest: 45,
        progression: "Week 3: hold 8 kg on hips. Week 5: try single-leg glute bridges.",
        why: "Wakes up glutes that have been switched off from sitting. Fixes lower back pain, improves posture, boosts every other lift.",
      },
      {
        name: "Cat-Cow",
        sets: 2, reps: "10 slow cycles", startWeight: "Bodyweight",
        muscles: "Spine Mobility, Core, Hip Flexors",
        type: "bodyweight",
        tip: "On hands and knees. Cow: drop belly, lift head and tailbone (inhale). Cat: round spine to ceiling, tuck chin and tailbone (exhale). Move slowly, feel every vertebra. Never rush this.",
        rest: 30,
        progression: "Stay here — this is a forever movement, not something to progress beyond.",
        why: "Restores spinal mobility. 30 seconds of this undoes hours of sitting. Do it every morning.",
      },
      {
        name: "Bird Dog",
        sets: 3, reps: "8 each side", startWeight: "Bodyweight",
        muscles: "Core Stability, Glutes, Back",
        type: "bodyweight",
        tip: "On hands and knees. Extend opposite arm and leg simultaneously. Keep hips LEVEL — the temptation is to twist. Pause 2 seconds extended, return, switch. Move slowly and with control.",
        rest: 45,
        progression: "Week 4: add a 3-second hold. Week 6: tap elbow to knee under body between reps.",
        why: "One of the best exercises for lower back health and spinal stability. Recommended by Stuart McGill (the world's leading back pain researcher).",
      },
    ],
  },

  C: {
    name: "Upper Pull + Core",
    tag: "Day 3",
    emoji: "🔙",
    color: "#8A5A6A",
    duration: "35–40 min",
    focus: "Back · Biceps · Rear Delts · Posture",
    warmup: "5 min: band or no-band pull-aparts × 15, chest opener stretch 30s, thoracic rotations × 10 each, scapular push-ups × 10",
    cooldown: "Doorframe chest stretch 30s each, lat stretch on chair 30s, child's pose 45s",
    exercises: [
      {
        name: "Bent Over Row",
        sets: 3, reps: "10–12", startWeight: "8 kg each",
        muscles: "Mid Back, Lats, Biceps, Rear Delts",
        type: "dumbbell",
        tip: "Hinge forward 45° — spine neutral, not rounded. Dumbbells hang straight down. Pull them to your hips (not your chest), driving elbows back. Squeeze shoulder blades at the top. Lower slowly. This is your main posture-fixing exercise.",
        rest: 60,
        progression: "Week 3: increase to 10 kg. Week 5: try a 2-second squeeze at top.",
        why: "The opposite of everything that causes bad posture. Strengthens the muscles that pull your shoulders back.",
      },
      {
        name: "One Arm Row",
        sets: 3, reps: "10 each", startWeight: "8–10 kg",
        muscles: "Lats, Mid Back, Biceps",
        type: "dumbbell",
        tip: "Place one hand and same-side knee on a surface. Other hand holds dumbbell. Row it to your hip, elbow close to body. Don't rotate your torso — keep hips square. Lower slowly.",
        rest: 60,
        progression: "Heavier than bent over rows — by week 4 you should be at 12–15 kg here.",
        why: "Allows heavier loading than two-arm rows. Great for building the V-shape back look and fixing shoulder rounding.",
      },
      {
        name: "Lateral Raise",
        sets: 3, reps: "12–15", startWeight: "3–4 kg each",
        muscles: "Side Delts, Upper Traps",
        type: "dumbbell",
        tip: "Stand tall, slight forward lean. Raise arms out to sides until parallel to floor — lead with elbows, not wrists. Thumbs slightly down (like pouring a jug). DON'T shrug. Lower slowly — the lowering is where the work happens.",
        rest: 45,
        progression: "These should be lighter than you think. Start at 3 kg, perfect form first.",
        why: "Builds shoulder width. Also strengthens the rotator cuff which prevents shoulder injuries.",
      },
      {
        name: "Bicep Curl",
        sets: 3, reps: "12", startWeight: "6–8 kg each",
        muscles: "Biceps, Forearms",
        type: "dumbbell",
        tip: "Elbows pinned to sides. Curl both dumbbells up, rotating palms to face ceiling at the top. Lower slowly — 3 seconds down. Don't swing. The lowering phase builds more muscle than the lifting.",
        rest: 45,
        progression: "Week 3: try Hammer Curls (palms facing each other) to target brachialis.",
        why: "Useful for aesthetics but also important for elbow joint health and grip strength.",
      },
      {
        name: "Superman Hold",
        sets: 3, reps: "10 × 3 sec hold", startWeight: "Bodyweight",
        muscles: "Lower Back, Glutes, Rear Delts",
        type: "bodyweight",
        tip: "Lie face down, arms extended. Lift chest, arms, and legs off the floor simultaneously. Hold 3 seconds, lower, repeat. Keep neck neutral — don't crank it back. Focus on squeezing glutes and upper back.",
        rest: 45,
        progression: "Week 4: hold 5 seconds. Week 6: hold a 2 kg dumbbell in each hand.",
        why: "Directly targets the muscles that fight hunched posture. Pairs perfectly with desk-worker posture issues.",
      },
      {
        name: "Hollow Body Hold",
        sets: 3, reps: "20–30 sec", startWeight: "Bodyweight",
        muscles: "Deep Core, Hip Flexors",
        type: "bodyweight",
        tip: "Lie on back. Press lower back into floor. Lift shoulders and legs off ground (legs straight, arms extended overhead or by sides). Everything should feel tense. If lower back lifts, raise your legs higher or bend knees.",
        rest: 45,
        progression: "Week 3: arms overhead. Week 5: legs lower (harder). Build to 40 seconds.",
        why: "Builds the anterior core — the front of your abs — in a way crunches never can. Foundation of real core strength.",
      },
    ],
  },

  D: {
    name: "Full Body + Conditioning",
    tag: "Day 4",
    emoji: "🔥",
    color: "#A05A3A",
    duration: "40–45 min",
    focus: "Full Body · Fat Burn · Carry · Power",
    warmup: "5 min: jumping jacks × 20 (or step jacks), hip circles × 10 each, inchworm × 5, arm swings × 15",
    cooldown: "Full body stretch: quads, hamstrings, chest, back, hips — 30s each",
    exercises: [
      {
        name: "Dumbbell Squat",
        sets: 4, reps: "12", startWeight: "8 kg each",
        muscles: "Full Lower Body, Core",
        type: "dumbbell",
        tip: "Hold dumbbells at shoulders. Squat deep, drive through heels. This is your heaviest squat variation — load it progressively. Keep chest tall, avoid forward lean.",
        rest: 60,
        progression: "This is your main squat. By week 8 you should be at 14–18 kg each.",
        why: "The king of lower body exercises. Burns the most calories of any exercise due to muscle mass involved.",
      },
      {
        name: "Chest-Supported Row",
        sets: 4, reps: "10–12", startWeight: "8 kg each",
        muscles: "Upper Back, Rear Delts, Biceps",
        type: "dumbbell",
        tip: "Lie face down on an elevated surface (stacked books, firm cushions) or hinge forward to 90°. Let dumbbells hang, row them up to chest height, squeeze shoulder blades. Chest support removes lower back fatigue.",
        rest: 60,
        progression: "Week 4: 10–12 kg. Great exercise for volume on back day.",
        why: "Removes lower back from the equation — lets you focus purely on back contraction.",
      },
      {
        name: "Arnold Press",
        sets: 3, reps: "10", startWeight: "5–6 kg each",
        muscles: "All 3 Shoulder Heads, Triceps",
        type: "dumbbell",
        tip: "Start with dumbbells at chin level, palms facing you. As you press overhead, rotate palms forward. Reverse on the way down. Full rotation = full shoulder development. Don't rush it.",
        rest: 60,
        progression: "More complex than a standard press — prioritise movement quality.",
        why: "Hits all three deltoid heads in one exercise. More efficient than a standard press.",
      },
      {
        name: "Farmer Carry",
        sets: 3, reps: "30 steps", startWeight: "10–12 kg each",
        muscles: "Core, Grip, Traps, Entire Body",
        type: "dumbbell",
        tip: "Heavy dumbbells at sides. Walk tall — shoulders back and down, core braced. Take controlled steps. If you don't have space, march on the spot. Make it heavy enough that your grip is challenged.",
        rest: 60,
        progression: "One of the most underrated exercises. By week 6, go as heavy as you can hold for 30 steps.",
        why: "The world's most functional exercise. Builds grip, core stability, and full-body conditioning simultaneously.",
      },
      {
        name: "Mountain Climber",
        sets: 3, reps: "20 total (10 each)", startWeight: "Bodyweight",
        muscles: "Core, Shoulders, Cardio",
        type: "bodyweight",
        tip: "High plank position. Drive one knee toward chest, return, switch. Keep hips level — don't bounce them. Start slow and controlled. Speed up as fitness improves. 3 sets of 20 with 30s rest is genuinely hard.",
        rest: 45,
        progression: "Week 3: increase to 30 reps. Week 5: add a cross-body drive (knee to opposite elbow).",
        why: "Combines core training with cardio — efficient for fat loss. Also conditions your cardiovascular system without running.",
      },
      {
        name: "Hammer Curl",
        sets: 2, reps: "12", startWeight: "6–8 kg each",
        muscles: "Biceps, Brachialis, Forearms",
        type: "dumbbell",
        tip: "Palms facing each other throughout (thumbs up). Curl up, lower slowly. Trains the brachialis — the muscle under the bicep that makes arms look thicker.",
        rest: 45,
        progression: "Alternate arms to increase time under tension.",
        why: "Completes the arm training with a different angle from standard curls.",
      },
    ],
  },
};

/* ─────────────────────────────────────────────
   WEEK SCHEDULE
───────────────────────────────────────────── */
const SCHEDULE = [
  { day: "Mon", workoutId: "A", label: "Upper Push + Core" },
  { day: "Tue", workoutId: null, label: "Rest / Walk" },
  { day: "Wed", workoutId: "B", label: "Lower + Posture" },
  { day: "Thu", workoutId: null, label: "Rest / Stretch" },
  { day: "Fri", workoutId: "C", label: "Upper Pull + Core" },
  { day: "Sat", workoutId: "D", label: "Full Body + Burn" },
  { day: "Sun", workoutId: null, label: "Rest" },
];

/* ─────────────────────────────────────────────
   STORAGE
───────────────────────────────────────────── */
const getLS = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const setLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/* ─────────────────────────────────────────────
   REST TIMER
───────────────────────────────────────────── */
function RestTimer({ seconds: init, onClose }) {
  const [secs, setSecs] = useState(init);
  const [paused, setPaused] = useState(false);
  const [sel, setSel] = useState(init);
  const ref = useRef();
  useEffect(() => {
    if (!paused && secs > 0) { ref.current = setTimeout(() => setSecs(s => s - 1), 1000); }
    return () => clearTimeout(ref.current);
  }, [paused, secs]);
  const pct = secs / sel;
  const col = secs > sel * 0.5 ? "#5A8A6A" : secs > sel * 0.25 ? "#E8A44A" : "#C47A6E";
  const r = 46, circ = 2 * Math.PI * r, dash = circ * pct;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#FAFAF7", borderRadius: 28, padding: "32px 36px", textAlign: "center", minWidth: 280, boxShadow: "0 32px 80px rgba(0,0,0,0.25)" }}>
        <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#888", margin: "0 0 20px", textTransform: "uppercase", letterSpacing: "1px" }}>Rest</p>
        <svg width={110} height={110} style={{ display: "block", margin: "0 auto 16px" }}>
          <circle cx={55} cy={55} r={r} fill="none" stroke="#E8E4DC" strokeWidth={9} />
          <circle cx={55} cy={55} r={r} fill="none" stroke={col} strokeWidth={9}
            strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
            transform="rotate(-90 55 55)" style={{ transition: "stroke-dasharray 0.8s ease" }} />
          <text x="55" y="55" dominantBaseline="middle" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1A1A1A" fontFamily="'Sora', sans-serif">{secs}</text>
        </svg>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 16 }}>
          {[30, 45, 60, 90].map(s => (
            <button key={s} onClick={() => { setSel(s); setSecs(s); setPaused(false); }}
              style={{ padding: "5px 11px", borderRadius: 20, border: `2px solid ${sel === s ? col : "#DDD"}`, background: sel === s ? col + "22" : "transparent", color: sel === s ? col : "#888", fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
              {s}s
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <button onClick={() => setPaused(p => !p)} style={{ padding: "10px 22px", borderRadius: 24, background: col, color: "#fff", border: "none", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
            {paused ? "Resume" : "Pause"}
          </button>
          <button onClick={onClose} style={{ padding: "10px 22px", borderRadius: 24, background: "#EDE9E0", color: "#666", border: "none", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
            Done ✓
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   EXERCISE CARD
───────────────────────────────────────────── */
function ExCard({ ex, idx, done, onToggle, onTimer, accent }) {
  const [open, setOpen] = useState(false);
  const yt = YT[ex.name];
  return (
    <div style={{ background: done ? accent + "12" : "#fff", border: `1.5px solid ${done ? accent : "#EDEBE4"}`, borderRadius: 18, overflow: "hidden", transition: "all 0.2s" }}>
      <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setOpen(o => !o)}>
        <button onClick={e => { e.stopPropagation(); onToggle(idx); }}
          style={{ width: 28, height: 28, borderRadius: 9, border: `2px solid ${done ? accent : "#CCC"}`, background: done ? accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "all 0.15s" }}>
          {done && <span style={{ color: "#fff", fontSize: 14 }}>✓</span>}
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 14, color: "#1A1A1A" }}>{ex.name}</span>
            <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 20, background: ex.type === "dumbbell" ? "#E8F0FF" : "#E8F5EE", color: ex.type === "dumbbell" ? "#4A6FA5" : "#5A8A6A", textTransform: "uppercase", letterSpacing: "0.4px", fontFamily: "'Sora', sans-serif" }}>
              {ex.type === "dumbbell" ? "🏋️ DB" : "🤸 BW"}
            </span>
          </div>
          <span style={{ fontFamily: "'Sora', sans-serif", fontSize: 12, color: "#888" }}>{ex.sets} × {ex.reps} · {ex.startWeight}</span>
        </div>
        <span style={{ color: "#CCC", fontSize: 18, transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "none", flexShrink: 0 }}>⌄</span>
      </div>

      {open && (
        <div style={{ borderTop: "1px solid #F0EDE6", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ background: "#F7F5F0", borderRadius: 12, padding: "10px 13px" }}>
            <p style={{ margin: "0 0 4px", fontFamily: "'Sora', sans-serif", fontSize: 11, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.5px" }}>Muscles</p>
            <p style={{ margin: 0, fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#555" }}>{ex.muscles}</p>
          </div>
          <div style={{ background: "#FFF8EE", borderRadius: 12, padding: "10px 13px" }}>
            <p style={{ margin: "0 0 4px", fontFamily: "'Sora', sans-serif", fontSize: 11, fontWeight: 700, color: "#E8A44A", textTransform: "uppercase", letterSpacing: "0.5px" }}>💡 Form Tip</p>
            <p style={{ margin: 0, fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#555", lineHeight: 1.65 }}>{ex.tip}</p>
          </div>
          <div style={{ background: "#F0F5FF", borderRadius: 12, padding: "10px 13px" }}>
            <p style={{ margin: "0 0 4px", fontFamily: "'Sora', sans-serif", fontSize: 11, fontWeight: 700, color: "#4A6FA5", textTransform: "uppercase", letterSpacing: "0.5px" }}>📈 How to Progress</p>
            <p style={{ margin: 0, fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#555", lineHeight: 1.65 }}>{ex.progression}</p>
          </div>
          <div style={{ background: "#F5F0FF", borderRadius: 12, padding: "10px 13px" }}>
            <p style={{ margin: "0 0 4px", fontFamily: "'Sora', sans-serif", fontSize: 11, fontWeight: 700, color: "#7A5A9A", textTransform: "uppercase", letterSpacing: "0.5px" }}>🎯 Why This Exercise</p>
            <p style={{ margin: 0, fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#555", lineHeight: 1.65 }}>{ex.why}</p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button onClick={() => onTimer(ex.rest)}
              style={{ padding: "8px 16px", borderRadius: 20, background: accent, color: "#fff", border: "none", fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "'Sora', sans-serif" }}>
              ⏱ {ex.rest}s Rest
            </button>
            {yt && (
              <a href={yt} target="_blank" rel="noopener noreferrer"
                style={{ padding: "8px 16px", borderRadius: 20, background: "#FF0000", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 12, fontFamily: "'Sora', sans-serif", display: "inline-flex", alignItems: "center", gap: 5 }}>
                ▶ Watch on YouTube
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   WORKOUT PAGE
───────────────────────────────────────────── */
function WorkoutPage({ id, onBack }) {
  const wk = PROGRAM[id];
  const today = new Date().toDateString();
  const sk = `wk_${id}_${today}`;
  const [done, setDone] = useState(() => getLS(sk, []));
  const [timer, setTimer] = useState(null);
  const [phase, setPhase] = useState("main"); // warmup | main | cooldown

  const toggle = (i) => {
    const next = done.includes(i) ? done.filter(x => x !== i) : [...done, i];
    setDone(next); setLS(sk, next);
  };
  const pct = Math.round((done.length / wk.exercises.length) * 100);

  return (
    <div style={{ minHeight: "100vh", background: "#F7F5F0", fontFamily: "'Sora', sans-serif" }}>
      {timer !== null && <RestTimer seconds={timer} onClose={() => setTimer(null)} />}

      {/* Header */}
      <div style={{ background: wk.color, padding: "52px 20px 28px", color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "#fff", borderRadius: 20, padding: "6px 14px", cursor: "pointer", marginBottom: 18, fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.3px" }}>
          ← Back
        </button>
        <div style={{ display: "flex", justify: "space-between", alignItems: "flex-start", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <p style={{ margin: "0 0 3px", fontSize: 11, opacity: 0.75, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>{wk.tag}</p>
            <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 26, margin: "0 0 4px", lineHeight: 1.2 }}>{wk.name}</h1>
            <p style={{ margin: "0 0 12px", opacity: 0.8, fontSize: 12 }}>{wk.focus}</p>
            <p style={{ margin: 0, opacity: 0.75, fontSize: 12 }}>⏱ {wk.duration} · {wk.exercises.length} exercises</p>
          </div>
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            <svg width={72} height={72}>
              <circle cx={36} cy={36} r={30} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={7} />
              <circle cx={36} cy={36} r={30} fill="none" stroke="#fff" strokeWidth={7}
                strokeDasharray={`${188.5 * pct / 100} 188.5`} strokeLinecap="round"
                transform="rotate(-90 36 36)" style={{ transition: "stroke-dasharray 0.5s ease" }} />
              <text x="36" y="36" dominantBaseline="middle" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="'Sora', sans-serif">{pct}%</text>
            </svg>
          </div>
        </div>
      </div>

      {/* Phase Tabs */}
      <div style={{ padding: "12px 16px 0", maxWidth: 560, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 6, background: "#EDE9E0", borderRadius: 14, padding: 3 }}>
          {[["warmup", "🔆 Warm-up"], ["main", "💪 Workout"], ["cooldown", "❄️ Cool-down"]].map(([p, l]) => (
            <button key={p} onClick={() => setPhase(p)}
              style={{ flex: 1, padding: "7px 4px", borderRadius: 11, border: "none", background: phase === p ? "#fff" : "transparent", fontWeight: 700, fontSize: 11, color: phase === p ? "#1A1A1A" : "#999", cursor: "pointer", fontFamily: "'Sora', sans-serif", transition: "all 0.15s" }}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "14px 16px 32px", maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", gap: 10 }}>
        {phase === "warmup" && (
          <div style={{ background: "#fff", borderRadius: 18, padding: "18px" }}>
            <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 15, margin: "0 0 10px", color: "#1A1A1A" }}>Warm-up — Do this first</h3>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#666", lineHeight: 1.7, margin: 0 }}>{wk.warmup}</p>
            <button onClick={() => setPhase("main")}
              style={{ marginTop: 16, padding: "10px 20px", borderRadius: 20, background: wk.color, color: "#fff", border: "none", fontWeight: 700, cursor: "pointer", fontFamily: "'Sora', sans-serif", fontSize: 13 }}>
              Warm-up done → Start Workout
            </button>
          </div>
        )}

        {phase === "main" && wk.exercises.map((ex, i) => (
          <ExCard key={i} ex={ex} idx={i} done={done.includes(i)} onToggle={toggle} onTimer={setTimer} accent={wk.color} />
        ))}

        {phase === "main" && pct === 100 && (
          <div style={{ background: wk.color, borderRadius: 20, padding: "20px", textAlign: "center", color: "#fff" }}>
            <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 20, margin: "0 0 6px" }}>Workout done! 🎉</p>
            <p style={{ opacity: 0.85, fontSize: 13, margin: "0 0 14px" }}>Great work. Don't skip the cool-down.</p>
            <button onClick={() => setPhase("cooldown")}
              style={{ padding: "10px 20px", borderRadius: 20, background: "rgba(255,255,255,0.25)", border: "2px solid rgba(255,255,255,0.4)", color: "#fff", fontWeight: 700, cursor: "pointer", fontFamily: "'Sora', sans-serif", fontSize: 13 }}>
              Go to Cool-down →
            </button>
          </div>
        )}

        {phase === "cooldown" && (
          <div style={{ background: "#fff", borderRadius: 18, padding: "18px" }}>
            <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 15, margin: "0 0 10px", color: "#1A1A1A" }}>Cool-down — Don't skip this</h3>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#666", lineHeight: 1.7, margin: 0 }}>{wk.cooldown}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   WEIGHT LOG PAGE
───────────────────────────────────────────── */
function WeightLogPage({ onBack }) {
  const [entries, setEntries] = useState(() => getLS("weightlog", []));
  const [val, setVal] = useState("");

  const add = () => {
    if (!val || isNaN(+val)) return;
    const next = [...entries, { date: new Date().toLocaleDateString("en-GB"), w: +val, ts: Date.now() }];
    setEntries(next); setLS("weightlog", next);
    setVal("");
  };

  const first = entries[0]?.w || PROFILE.weight;
  const last = entries[entries.length - 1]?.w || PROFILE.weight;
  const change = (last - first).toFixed(1);

  return (
    <div style={{ minHeight: "100vh", background: "#F7F5F0", fontFamily: "'Sora', sans-serif" }}>
      <div style={{ background: "#3A3A3A", padding: "52px 20px 28px", color: "#fff" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "#fff", borderRadius: 20, padding: "6px 14px", cursor: "pointer", marginBottom: 18, fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 12 }}>← Back</button>
        <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 26, margin: "0 0 4px" }}>Weight Log</h1>
        <p style={{ opacity: 0.7, fontSize: 13, margin: 0 }}>Track once a week, same time, same conditions</p>
      </div>
      <div style={{ padding: "20px 16px", maxWidth: 540, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ flex: 1, background: "#fff", borderRadius: 18, padding: "16px", textAlign: "center" }}>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 11, color: "#888", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Start</p>
            <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 24, margin: 0, color: "#1A1A1A" }}>{first}<span style={{ fontSize: 13, fontWeight: 500 }}>kg</span></p>
          </div>
          <div style={{ flex: 1, background: "#fff", borderRadius: 18, padding: "16px", textAlign: "center" }}>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 11, color: "#888", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Now</p>
            <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 24, margin: 0, color: "#1A1A1A" }}>{last}<span style={{ fontSize: 13, fontWeight: 500 }}>kg</span></p>
          </div>
          <div style={{ flex: 1, background: +change < 0 ? "#E8F5EE" : "#FFF0F0", borderRadius: 18, padding: "16px", textAlign: "center" }}>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 11, color: "#888", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Change</p>
            <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 24, margin: 0, color: +change < 0 ? "#5A8A6A" : +change > 0 ? "#C47A6E" : "#888" }}>{+change > 0 ? "+" : ""}{change}<span style={{ fontSize: 13, fontWeight: 500 }}>kg</span></p>
          </div>
        </div>

        <div style={{ background: "#fff", borderRadius: 18, padding: "18px", display: "flex", gap: 10 }}>
          <input type="number" value={val} onChange={e => setVal(e.target.value)} placeholder="e.g. 86.5"
            style={{ flex: 1, padding: "10px 14px", borderRadius: 14, border: "1.5px solid #EDE9E0", fontFamily: "'Sora', sans-serif", fontSize: 14, outline: "none", color: "#1A1A1A" }} />
          <button onClick={add}
            style={{ padding: "10px 18px", borderRadius: 14, background: "#3A3A3A", color: "#fff", border: "none", fontWeight: 700, cursor: "pointer", fontFamily: "'Sora', sans-serif", fontSize: 13 }}>
            Log kg
          </button>
        </div>

        {entries.length > 0 && (
          <div style={{ background: "#fff", borderRadius: 18, padding: "18px" }}>
            <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 15, margin: "0 0 12px" }}>History</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[...entries].reverse().map((e, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #F0EDE6" }}>
                  <span style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#888" }}>{e.date}</span>
                  <span style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 14, color: "#1A1A1A" }}>{e.w} kg</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ background: "#FFF8EE", borderRadius: 18, padding: "16px" }}>
          <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#888", margin: "0 0 6px", fontWeight: 700 }}>💡 Weight Tip</p>
          <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, color: "#666", margin: 0, lineHeight: 1.65 }}>
            Weigh yourself once a week, on the same day, first thing in the morning, after using the bathroom. Daily fluctuations of ±1.5kg are normal — water, food, and sleep affect the number. Look at the monthly trend, not the daily number.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   HOME
───────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("home");
  const [wkId, setWkId] = useState(null);
  const [timerSecs, setTimerSecs] = useState(null);

  const today = new Date().toDateString();
  const weekKey = `week_${new Date().toISOString().slice(0, 7)}`;
  const [weekDone, setWeekDone] = useState(() => getLS(weekKey, {}));
  const [streak, setStreak] = useState(() => getLS("streak_v2", 0));

  const dow = new Date().getDay(); // 0=Sun
  const schedIdx = dow === 0 ? 6 : dow - 1;
  const todaySched = SCHEDULE[schedIdx];

  const markDay = (id) => {
    const next = { ...weekDone, [id]: !weekDone[id] };
    setWeekDone(next); setLS(weekKey, next);
    setStreak(Object.values(next).filter(Boolean).length);
    setLS("streak_v2", Object.values(next).filter(Boolean).length);
  };

  const wk = todaySched.workoutId ? PROGRAM[todaySched.workoutId] : null;

  const tips = [
    "Fat loss is 80% nutrition, 20% training. Log what you eat even roughly — awareness is the first step.",
    "Muscle soreness (DOMS) 24–48 hours after a workout is normal and means you're adapting. It reduces after 2–3 weeks.",
    "Progressive overload is the only rule that matters. Add a little weight or a rep each week — that's all it takes.",
    "Protein is your best friend for fat loss. It keeps you full and preserves muscle while in a calorie deficit.",
    "Sleep is when your body actually builds the muscle. 7–8 hours is part of the programme.",
    "The first 4 weeks are about learning movements. Don't judge your fitness from week 1.",
    "A 500-calorie daily deficit = 0.5kg of fat loss per week. Slow and steady is real and sustainable.",
  ];

  if (page === "workout" && wkId) return <WorkoutPage id={wkId} onBack={() => setPage("home")} />;
  if (page === "weightlog") return <WeightLogPage onBack={() => setPage("home")} />;

  return (
    <div style={{ background: "#F7F5F0", minHeight: "100vh", fontFamily: "'Sora', sans-serif" }}>
      {timerSecs !== null && <RestTimer seconds={timerSecs} onClose={() => setTimerSecs(null)} />}

      {/* Header */}
      <div style={{ background: "#1A1A1A", padding: "52px 20px 28px", color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, right: -60, width: 260, height: 260, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
        <div style={{ position: "absolute", bottom: -50, left: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.03)" }} />
        <div style={{ position: "relative" }}>
          <p style={{ margin: "0 0 6px", fontSize: 12, opacity: 0.5, letterSpacing: "1px", textTransform: "uppercase" }}>
            {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 28, margin: "0 0 4px", lineHeight: 1.15 }}>
            Hey, {PROFILE.name} 👋
          </h1>
          <p style={{ margin: "0 0 20px", opacity: 0.55, fontSize: 13 }}>Week streak: {streak} day{streak !== 1 ? "s" : ""} · {PROFILE.goal}</p>

          {/* Stats row */}
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { l: "Weight", v: `${PROFILE.weight}kg`, c: "#4A6FA5" },
              { l: "BMI", v: PROFILE.bmi, c: "#8A5A6A" },
              { l: "Protein Goal", v: `${PROFILE.protein}g/day`, c: "#5A8A6A" },
              { l: "Cal Target", v: `${PROFILE.target}`, c: "#A05A3A" },
            ].map(s => (
              <div key={s.l} style={{ flex: 1, background: "rgba(255,255,255,0.07)", borderRadius: 14, padding: "10px 8px", textAlign: "center" }}>
                <p style={{ margin: "0 0 2px", fontSize: 9, opacity: 0.55, textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.l}</p>
                <p style={{ margin: 0, fontWeight: 800, fontSize: 12, color: s.c }}>{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "18px 16px", maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>

        {/* Today Card */}
        <div style={{ background: wk ? wk.color : "#B0A89A", borderRadius: 22, padding: "20px", color: "#fff", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -40, right: -30, width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
          <p style={{ margin: "0 0 3px", fontSize: 11, opacity: 0.75, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px" }}>Today · {todaySched.day}</p>
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 22, margin: "0 0 4px" }}>
            {wk ? wk.emoji : todaySched.workoutId === null ? "😴" : "🚶"} {todaySched.label}
          </h2>
          {wk && <p style={{ margin: "0 0 14px", opacity: 0.8, fontSize: 12 }}>{wk.focus} · {wk.duration}</p>}
          {!wk && (
            <p style={{ margin: "0 0 14px", opacity: 0.85, fontSize: 13, lineHeight: 1.6 }}>
              {todaySched.day === "Tue" ? "20–30 min walk + hip flexor stretches, shoulder rolls, cat-cows. Low intensity, let your body recover." :
               todaySched.day === "Thu" ? "10 min yoga: child's pose, pigeon, seated twist, supine figure-4. Focus on breathing." :
               "Complete rest. Eat well, hydrate, sleep 8 hours. This is when your body gets stronger."}
            </p>
          )}
          {wk && (
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => { setWkId(todaySched.workoutId); setPage("workout"); }}
                style={{ padding: "10px 20px", borderRadius: 22, background: "rgba(255,255,255,0.22)", border: "2px solid rgba(255,255,255,0.35)", color: "#fff", fontWeight: 800, cursor: "pointer", fontFamily: "'Sora', sans-serif", fontSize: 13 }}>
                Start →
              </button>
              <button onClick={() => setTimerSecs(60)}
                style={{ padding: "10px 16px", borderRadius: 22, background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.2)", color: "#fff", fontWeight: 700, cursor: "pointer", fontFamily: "'Sora', sans-serif", fontSize: 12 }}>
                ⏱ Timer
              </button>
            </div>
          )}
        </div>

        {/* Weekly Schedule */}
        <div style={{ background: "#fff", borderRadius: 20, padding: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 16, margin: 0, color: "#1A1A1A" }}>This Week</h3>
            <span style={{ fontSize: 12, color: "#888" }}>{streak} / 7</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5 }}>
            {SCHEDULE.map((s, i) => {
              const isToday = i === schedIdx;
              const isDone = weekDone[s.day];
              const hasWk = !!s.workoutId;
              const col = s.workoutId ? PROGRAM[s.workoutId].color : "#B0A89A";
              return (
                <div key={s.day} onClick={() => markDay(s.day)} style={{ cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: isToday ? col : "#BBB", textTransform: "uppercase", letterSpacing: "0.3px" }}>{s.day}</span>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: isDone ? col : isToday ? col + "20" : "#F5F2EC", border: `2px solid ${isToday ? col : "transparent"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, transition: "all 0.15s" }}>
                    {isDone ? <span style={{ color: "#fff", fontWeight: 800, fontSize: 12 }}>✓</span> : hasWk ? "💪" : "○"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* All Workouts */}
        <div>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 16, margin: "0 0 10px", color: "#1A1A1A" }}>Your 4-Day Programme</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Object.entries(PROGRAM).map(([id, wk]) => (
              <button key={id} onClick={() => { setWkId(id); setPage("workout"); }}
                style={{ background: "#fff", border: "none", borderRadius: 18, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", textAlign: "left", transition: "all 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "none"}>
                <div style={{ width: 44, height: 44, borderRadius: 13, background: wk.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{wk.emoji}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: "0 0 1px", fontWeight: 800, fontSize: 14, color: "#1A1A1A", fontFamily: "'Sora', sans-serif" }}>{wk.tag} — {wk.name}</p>
                  <p style={{ margin: 0, fontSize: 11, color: "#888", fontFamily: "'Sora', sans-serif" }}>{wk.focus} · {wk.duration}</p>
                </div>
                <span style={{ color: "#CCC", fontSize: 20, flexShrink: 0 }}>›</span>
              </button>
            ))}
          </div>
        </div>

        {/* Weight Log Button */}
        <button onClick={() => setPage("weightlog")}
          style={{ background: "#fff", border: "none", borderRadius: 18, padding: "16px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", textAlign: "left" }}>
          <div style={{ width: 44, height: 44, borderRadius: 13, background: "#3A3A3A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>⚖️</div>
          <div style={{ flex: 1 }}>
            <p style={{ margin: "0 0 1px", fontWeight: 800, fontSize: 14, color: "#1A1A1A", fontFamily: "'Sora', sans-serif" }}>Weight Log</p>
            <p style={{ margin: 0, fontSize: 11, color: "#888", fontFamily: "'Sora', sans-serif" }}>Track progress weekly — started at {PROFILE.weight}kg</p>
          </div>
          <span style={{ color: "#CCC", fontSize: 20 }}>›</span>
        </button>

        {/* Nutrition Summary */}
        <div style={{ background: "#fff", borderRadius: 20, padding: "18px" }}>
          <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 16, margin: "0 0 12px", color: "#1A1A1A" }}>📊 Your Numbers</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Daily Calorie Target", value: `~${PROFILE.target} kcal`, sub: `${PROFILE.tdee} maintenance − 500`, color: "#A05A3A" },
              { label: "Daily Protein", value: `${PROFILE.protein}g`, sub: "~1.6g per kg bodyweight", color: "#5A8A6A" },
              { label: "BMI", value: PROFILE.bmi, sub: "Healthy range: 18.5–24.9", color: "#8A5A6A" },
              { label: "Target Range", value: "76–80 kg", sub: "Healthy for 180cm", color: "#4A6FA5" },
            ].map(n => (
              <div key={n.label} style={{ background: "#F7F5F0", borderRadius: 14, padding: "12px" }}>
                <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 10, color: "#888", margin: "0 0 3px", textTransform: "uppercase", letterSpacing: "0.5px" }}>{n.label}</p>
                <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 18, margin: "0 0 2px", color: n.color }}>{n.value}</p>
                <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 10, color: "#AAA", margin: 0, lineHeight: 1.4 }}>{n.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tip */}
        <div style={{ background: "#1A1A1A", borderRadius: 20, padding: "18px" }}>
          <p style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 13, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>Today's Principle</p>
          <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: "#F0EDE6", margin: 0, lineHeight: 1.7 }}>
            {tips[new Date().getDay()]}
          </p>
        </div>

        <p style={{ textAlign: "center", fontSize: 10, color: "#CCC", paddingBottom: 24, fontFamily: "'Sora', sans-serif" }}>
          All data saved locally · Built for {PROFILE.name}
        </p>
      </div>
    </div>
  );
}
