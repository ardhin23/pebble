export const tabs = ["Feelings", "Needs"],
  answers = ["Yes", "No", "Not sure", "Stop"];
export const groups = [
  {
    Everyday:
      "😊I’m happy|😢I’m sad|😠I’m angry|😨I’m scared|😟I’m worried|😴I’m tired|😌I’m calm|😵Too much",
    "Good feelings":
      "🤩Excited|🥰Loved|😎Proud|🥳Playful|😃Glad|🤗Thankful|😇Safe|😅Relieved",
    "Hard feelings":
      "😤Frustrated|😡Still angry|😞Disappointed|💔Hurt feelings|😭Very sad|😒Jealous|🙁Left out|😔Lonely",
    Worries:
      "😰Nervous|😱Terrified|😳Embarrassed|🙈Shy|😬Uncomfortable|😧Startled|😣Stressed|🥺I miss someone",
    "My mind":
      "🤔Thinking|😕Confused|😲Surprised|🥱Bored|🧐Curious|🤯Overwhelmed|😶I feel stuck|🤷I don’t know",
    "My body":
      "🥵Too hot|🥶Too cold|🤒I feel sick|🤕Something hurts|🤢I feel sick to my stomach|😵‍💫Dizzy|😋Hungry|💧Thirsty",
  },
  {
    Everyday:
      "🆘Help me|⏸I need a break|🚽Toilet|🥛Water|🍎Food|⏳More time|🤫Quiet please|🫂Stay with me",
    Comfort:
      "🤗A hug|🛑Don’t touch me|↔I need space|🧸My favourite toy|🛏Lie down|🧣My blanket|🪑Sit with me|🏠Go home",
    Senses:
      "🎧Headphones|🔇Too loud|😎Less light|💡More light|🌀A fan|🪟Fresh air|👃That smell bothers me|👕Change clothes",
    "My body":
      "🩹Help with pain|🧊Something cold|🔥Something warm|🧻Tissue|🧼Wash my hands|🚿A shower|🪥Brush my teeth|🩺I need a doctor",
    Talking:
      "💬Talking is hard|🤐I can’t speak|👀Show me|🐢Say it slowly|❓I don’t understand|🔁Say it again|🔕No talking|✏I want to draw",
    Choices:
      "🙋My turn|🕐Wait for me|👂Listen to me|🎯Let me try|🔀Something else|➕More please|✅All done|👍I’m ready",
    Activities:
      "⚽Play|📖Read|🎵Music|🌳Go outside|🚶Walk|🤸Move around|🧩A puzzle|🛌Sleep",
  },
];
export function cards(t, g) {
  return Object.values(groups[t])
    [g].split("|")
    .map((s) => {
      let [, symbol, label] = s.match(/^([^A-Za-z]+)(.+)$/u);
      return {
        label,
        icon: [...symbol].map((c) => c.codePointAt(0).toString(16)).join("-"),
      };
    });
}
export const palettes = [
  [
    "Lilac",
    "#5342ae",
    "#f7f7fc",
    "#eaeaf5",
    "#fff0ca",
    "#ebe4ff",
    "#deefff",
    "#d7f4ec",
    "#ffe3db",
  ],
  [
    "Ocean",
    "#005879",
    "#f2f9ff",
    "#d6eefa",
    "#dcf6ff",
    "#cbe6ff",
    "#e3e8ff",
    "#c9f1eb",
    "#cce5ed",
  ],
  [
    "Forest",
    "#146049",
    "#f4faf5",
    "#d9ede2",
    "#e5f3c8",
    "#d1ebda",
    "#f5edcc",
    "#cbf1e6",
    "#daebc1",
  ],
  [
    "Sunset",
    "#983e30",
    "#fff7f1",
    "#ffe4d8",
    "#ffe5c2",
    "#ffdcd8",
    "#ffeeba",
    "#f6deea",
    "#ffdecc",
  ],
  [
    "Paper",
    "#1c2635",
    "#f3f3f3",
    "#dedede",
    "#ffffff",
    "#ffffff",
    "#ffffff",
    "#ffffff",
    "#ffffff",
  ],
];
export const defaults = { palette: 0, plan: ["Play", "Snack"] };
export const schema =
  "CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY CHECK(id=1), config TEXT NOT NULL)";
export function save(db, config) {
  db.run("INSERT OR REPLACE INTO settings VALUES(1,?)", [
    JSON.stringify(config),
  ]);
  return db.export();
}
export function read(db) {
  db.run(schema);
  let r = db.exec("SELECT config FROM settings");
  return r.length ? JSON.parse(r[0].values[0][0]) : defaults;
}
