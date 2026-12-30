import { updateCharacterAnimation } from "./animation-library.js";
// THE LAST CLUE — narrative campaign and mission runtime.
// Sinhala-first dialogue with English subtitles. Voice acting can be added as licensed audio assets later.
export function createStorySystem({ THREE, scene, player, evidence, toast }) {
  const missions = [
    {
      title: "01 · නැවත පැමිණීම",
      objective: "පියාගේ පැරණි දුරකථනය පරීක්ෂා කරන්න.",
      target: "phone",
      intro: [
        ["කවිඳු", "අවුරුදු ගණනකට පස්සේ... මේ ගෙදර තවමත් ඒ විදිහමයි.", "After all these years... this house still feels the same."],
        ["කවිඳු", "තාත්තේ, ඔයාගේ මරණය ගැන මට තවමත් උත්තරයක් නැහැ.", "Father, I still have no answers about your death."]
      ],
      outro: [
        ["කවිඳු", "මේ දුරකථනයේ අන්තිමට සටහන් වෙලා තියෙන්නේ දිනුකගේ නම.", "The last saved name on this phone is Dinuka."],
        ["කවිඳු", "අවුරුදු අටකට කලින් අතුරුදහන් වුණු මගේ යාළුවා...", "My friend who disappeared eight years ago..."]
      ]
    },
    {
      title: "02 · නිහඬ සාක්ෂිකාරිය",
      objective: "අම්මාගෙන් පියාගේ අවසන් දින ගැන අහන්න.",
      target: "mother",
      intro: [["කවිඳු", "අම්මේ, තාත්තා නැතිවෙන්න කලින් කවුරුහරි හමුවුණාද?", "Mother, did Father meet anyone before he died?"]],
      outro: [
        ["අම්මා", "එයා නිතරම ඉඩම් ලේඛන ගැන කතා කළා. කාටවත් විශ්වාස කරන්න එපා කිව්වා.", "He kept talking about land records. He told me not to trust anyone."],
        ["අම්මා", "පරණ තේ කඩේ මුදලාලිට ඒ ගැන වැඩි විස්තර දන්නවා ඇති.", "The old tea shop owner may know more."]
      ]
    },
    {
      title: "03 · තේ කඩයේ රහස",
      objective: "පරණ තේ කඩයේ ගිණුම් පොත පරීක්ෂා කරන්න.",
      target: "ledger",
      intro: [["කවිඳු", "මේ ගිණුම් පොතේ තාත්තාගේ නමත් තියෙනවා...", "Father's name is in this ledger too..."]],
      outro: [
        ["මුදලාලි", "අරුණසිරිගේ මිනිස්සු ගමේ ඉඩම් අඩු මිලට ගන්න ලේඛන හදලා.", "Arunasiri's men forged papers to acquire village land cheaply."],
        ["මුදලාලි", "දිනුක ඒ ගැන හොයන්න ගිහින් තමයි අතුරුදහන් වුණේ.", "Dinuka disappeared after he started investigating."]
      ]
    },
    {
      title: "04 · අතහැර දැමූ මඩුව",
      objective: "මඩුවේ සැඟවුණු ලේඛනය සොයන්න.",
      target: "shed",
      intro: [["කවිඳු", "දිනුකගේ සටහන් මෙතැන තිබුණා නම්...", "If Dinuka's notes are still here..."]],
      outro: [
        ["කවිඳු", "මේක ඉඩම් මැනුම් සිතියමක්. තාත්තාගේ අත්සනත් තියෙනවා.", "It's a land survey map. Father's signature is here."],
        ["කවිඳු", "ඒත් මේ ලකුණ තියෙන්නේ කුඹුර අයිනේ.", "But this mark points to the paddy fields."]
      ]
    },
    {
      title: "05 · මැකූ සීමා",
      objective: "කුඹුර අසල ඇති මැනුම් කණුව පරීක්ෂා කරන්න.",
      target: "paddy",
      intro: [["කවිඳු", "සිතියමේ සීමාව මෙතැනින් වෙනස් කරලා.", "The boundary on the map was altered here."]],
      outro: [
        ["කවිඳු", "කණුව ඇතුළේ මතක කාඩ්පතක්...", "A memory card hidden inside the marker..."],
        ["කවිඳු", "මේක පොලිසියේ හිටපු විජේට පෙන්වන්න ඕනේ.", "I need to show this to Wijeya, the retired officer."]
      ]
    },
    {
      title: "06 · පැරණි නිලධාරියා",
      objective: "විශ්‍රාමික නිලධාරී විජේ හමුවන්න.",
      target: "wijeya",
      intro: [["විජේ", "මම මේ ගොනුව වසර ගණනක් හංගගෙන හිටියා.", "I've kept this file hidden for years."]],
      outro: [
        ["විජේ", "ඔයාගේ තාත්තා සාක්ෂි එකතු කළා. ගබඩාවේ මුල් ලේඛන තියෙනවා.", "Your father collected evidence. The original records are in the warehouse."],
        ["විජේ", "ඒවා එළියට ගන්න කලින් පරිස්සම් වෙන්න. අරුණසිරි තවමත් බලවත්.", "Be careful. Arunasiri is still powerful."]
      ]
    },
    {
      title: "07 · ගබඩාවේ සත්‍යය",
      objective: "පැරණි ගබඩාවේ මුල් ලේඛන සොයාගන්න.",
      target: "warehouse",
      intro: [["කවිඳු", "මේ ලේඛන වලින් ඉඩම් වංචාව ඔප්පු කරන්න පුළුවන්.", "These records can prove the land fraud."]],
      outro: [
        ["කවිඳු", "දිනුක ජීවතුන් අතර ඉන්නවා කියලා මේ හඬ පටයෙන් කියවෙනවා.", "This recording proves Dinuka may still be alive."],
        ["කවිඳු", "අන්තිම හෝඩුවාව පාලම ළඟ.", "The final clue is near the bridge."]
      ]
    },
    {
      title: "08 · අවසන් හෝඩුවාව",
      objective: "පාලම අසල දිනුකගේ අවසන් පණිවිඩය සොයාගන්න.",
      target: "final",
      intro: [["කවිඳු", "දිනුක... මම ආවා. මේ පාර සත්‍යය හංගන්න දෙන්නේ නැහැ.", "Dinuka... I'm here. This time, the truth won't be buried."]],
      outro: [
        ["දිනුක", "කවිඳු... මම හිතුවේ ඔයා ආයෙත් එන්නේ නැහැ කියලා.", "Kavindu... I thought you'd never come back."],
        ["කවිඳු", "අපි දෙන්නම මේක ඉවරයක් කරමු.", "Let's finish this together."],
        ["කථකයා", "මීදුම්ගම නිහඬ වුණත්, සත්‍යය තවදුරටත් සැඟවී නැත.", "Meedumgama falls silent, but the truth can no longer be hidden."],
        ["THE LAST CLUE", "අවසන් හෝඩුවාව — කතාවේ පළමු අවසානය.", "THE LAST CLUE — The first ending."]
      ]
    }
  ];

  const targets = {
    phone: { position: null, label: "පැරණි දුරකථනය" },
    mother: { position: [-23, 0, -5], label: "අම්මා" },
    ledger: { position: [24, 0, -32], label: "ගිණුම් පොත" },
    shed: { position: [-31, 0, -51], label: "සැඟවුණු ලේඛනය" },
    paddy: { position: [-68, 0, -65], label: "මැනුම් කණුව" },
    wijeya: { position: [32, 0, 13], label: "විජේ" },
    warehouse: { position: [49, 0, -46], label: "ගබඩාවේ ලේඛන" },
    final: { position: [60, 0, -78], label: "දිනුකගේ පණිවිඩය" }
  };

  const style = document.createElement("style");
  style.textContent = `
    #story-cutscene{position:fixed;inset:0;z-index:30;display:none;align-items:center;justify-content:center;background:linear-gradient(180deg,#050806c9,#050806ed);color:#fff;padding:24px;font-family:system-ui,"Noto Sans Sinhala",sans-serif}
    #story-cutscene.active{display:flex}
    #story-cutscene .story-frame{width:min(760px,94vw);border:1px solid #d6c18a66;background:#101713ed;padding:clamp(18px,4vw,36px);box-shadow:0 20px 80px #0009}
    #story-cutscene .story-kicker{font-size:10px;letter-spacing:.24em;color:#d6c18a}
    #story-cutscene .story-speaker{font-size:12px;color:#d6c18a;margin-top:24px;letter-spacing:.12em}
    #story-cutscene .story-si{font-size:clamp(17px,3vw,23px);line-height:1.8;margin-top:8px}
    #story-cutscene .story-en{font-size:13px;line-height:1.7;color:#c2c9c2;margin-top:10px}
    #story-cutscene .story-actions{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:24px}
    #story-cutscene button{margin:0;padding:10px 18px}
    #story-cutscene .story-skip{background:transparent;color:#ddd;border-color:#ffffff55}
    #story-cutscene .story-bars:before,#story-cutscene .story-bars:after{content:"";position:fixed;left:0;right:0;height:6vh;background:#000;pointer-events:none}
    #story-cutscene .story-bars:before{top:0}#story-cutscene .story-bars:after{bottom:0}
    #mission small{display:block}
    #mission .mission-count{display:block;color:#d6c18a;font-size:9px;margin-top:5px;letter-spacing:.12em}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.id = "story-cutscene";
  overlay.innerHTML = `<div class="story-bars"></div><div class="story-frame"><div class="story-kicker">THE LAST CLUE · CINEMATIC STORY</div><div class="story-speaker"></div><div class="story-si"></div><div class="story-en"></div><div class="story-actions"><button class="story-skip" type="button">SKIP</button><button class="story-next" type="button">ඊළඟට →</button></div></div>`;
  document.body.appendChild(overlay);

  const speaker = overlay.querySelector(".story-speaker");
  const sinhala = overlay.querySelector(".story-si");
  const english = overlay.querySelector(".story-en");
  const nextButton = overlay.querySelector(".story-next");
  const skipButton = overlay.querySelector(".story-skip");
  const objective = document.getElementById("objective");
  const missionPanel = document.getElementById("mission");
  const count = document.createElement("span");
  count.className = "mission-count";
  missionPanel.appendChild(count);

  // Case journal: lightweight DOM overlay, usable on desktop and touch screens.
  const journalStyle = document.createElement("style");
  journalStyle.textContent = `
    #case-journal{position:fixed;z-index:25;inset:0;display:none;align-items:center;justify-content:center;padding:18px;background:#050806d9;color:#f5f2e9;font-family:system-ui,"Noto Sans Sinhala",sans-serif}
    #case-journal.open{display:flex}
    #case-journal .journal-card{width:min(620px,94vw);max-height:82vh;overflow:auto;background:#101713;border:1px solid #d6c18a88;padding:22px;box-shadow:0 18px 70px #000b}
    #case-journal h2{margin:0 0 5px;color:#d6c18a;font-size:18px;letter-spacing:.12em}
    #case-journal .journal-sub{color:#b9b7aa;font-size:11px;margin-bottom:18px}
    #case-journal .journal-entry{display:flex;gap:12px;padding:11px 0;border-top:1px solid #ffffff18;font-size:13px;line-height:1.6}
    #case-journal .journal-state{flex:0 0 22px;color:#d6c18a;font-weight:800}
    #case-journal .journal-entry.done{color:#aeb9a9}
    #case-journal .journal-entry.current{color:#fff}
    #case-journal .journal-close{display:block;margin:18px 0 0 auto}
    #journal-open{position:fixed;z-index:6;right:24px;top:164px;pointer-events:auto;background:#101713e8;color:#f5f2e9;border:1px solid #d6c18a88;padding:8px 11px;border-radius:6px;font-size:11px}
    @media(max-width:800px){#journal-open{right:12px;top:205px;padding:7px 9px}}
  `;
  document.head.appendChild(journalStyle);
  const journal = document.createElement("div");
  journal.id = "case-journal";
  journal.innerHTML = `<section class="journal-card" role="dialog" aria-modal="true" aria-label="Case journal"><h2>CASE FILE · මීදුම්ගම</h2><div class="journal-sub">කවිඳුගේ විමර්ශන සටහන් · CASE PROGRESS</div><div class="journal-list"></div><button class="journal-close" type="button">වසා දමන්න</button></section>`;
  document.body.appendChild(journal);
  const journalList = journal.querySelector(".journal-list");
  const journalButton = document.createElement("button");
  journalButton.id = "journal-open";
  journalButton.type = "button";
  journalButton.textContent = "CASE FILE · J";
  journalButton.style.display = "none";
  document.body.appendChild(journalButton);
  let campaignStarted = false;
  const closeJournal = () => journal.classList.remove("open");
  const toggleJournal = () => { if (campaignStarted && !cutsceneOpen) journal.classList.toggle("open"); };
  journalButton.addEventListener("click", toggleJournal);
  journal.querySelector(".journal-close").addEventListener("click", closeJournal);
  journal.addEventListener("click", event => { if (event.target === journal) closeJournal(); });
  window.addEventListener("keydown", event => {
    if (event.key.toLowerCase() === "j" && !event.repeat) toggleJournal();
    if (event.key === "Escape") closeJournal();
  });
  function renderJournal() {
    journalList.innerHTML = missions.map((mission, index) => {
      const done = completed || index < missionIndex;
      const current = !completed && index === missionIndex;
      const state = done ? "✓" : current ? "●" : "—";
      const status = done ? "done" : current ? "current" : "";
      const label = done ? "සම්පූර්ණයි" : current ? "දැනට ක්‍රියාත්මකයි" : "තවම විවෘත නැත";
      return `<div class="journal-entry ${status}"><span class="journal-state">${state}</span><div><strong>${mission.title}</strong><br>${mission.objective}<br><small>${label}</small></div></div>`;
    }).join("");
  }

  let missionIndex = Math.max(0, Math.min(missions.length - 1, Number(localStorage.getItem("tlc-mission") || 0)));
  let lineIndex = 0;
  let activeLines = [];
  let afterCutscene = null;
  let cutsceneOpen = false;
  let completed = localStorage.getItem("tlc-complete") === "true";
  const markerObjects = [];
  const npcObjects = [];
  const npcModelTargets = {};

  function makeNpc(name, position, shirtColor, modelKey) {
    const group = new THREE.Group();
    // Stable per-character seed drives distinct imported-model appearance variants.
    const seedText = name + position.join(",");
    group.userData.appearanceSeed = Array.from(seedText).reduce((hash, ch) => ((hash * 31) + ch.charCodeAt(0)) >>> 0, 7);
    const skin = new THREE.MeshStandardMaterial({ color: 0x986747, roughness: .9 });
    const shirt = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: .95 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.34, .68, 4, 7), shirt);
    body.position.y = 1.05; group.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.24, 10, 8), skin);
    head.position.y = 1.78; group.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(.245, 9, 7), new THREE.MeshStandardMaterial({ color: 0x171816 }));
    hair.scale.y = .48; hair.position.set(0, 1.91, 0); group.add(hair);
    const nameCanvas = document.createElement("canvas");
    nameCanvas.width = 256; nameCanvas.height = 64;
    const ctx = nameCanvas.getContext("2d");
    ctx.fillStyle = "#101713dd"; ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = "#f3e7c8"; ctx.font = "bold 24px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(name, 128, 41);
    const texture = new THREE.CanvasTexture(nameCanvas);
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
    label.position.y = 2.35; label.scale.set(2.3, .58, 1); group.add(label);
    group.position.set(...position); scene.add(group); npcObjects.push(group);
    if (modelKey) npcModelTargets[modelKey] = group;
    return group;
  }

  makeNpc("අම්මා", targets.mother.position, 0x76564a, "npcMother");
  makeNpc("මුදලාලි", targets.ledger.position, 0x52604b, "npcMerchant");
  makeNpc("විජේ", targets.wijeya.position, 0x4c5961, "npcWijeya");
  makeNpc("දිනුක", targets.final.position, 0x66533e, "npcDinuka");

  // Low-cost ambient villagers: deterministic idle/wander loops, no physics or pathfinding.
  // Sixteen ambient villagers + four named story characters = twenty NPC characters.
  // Positions are spread around the village; low-speed bounded wandering avoids costly pathfinding.
  const villagerSpawns = [
    { p: [-8, 0, 14], c: 0x59634c, r: 2.8, s: .20, ph: .4 },
    { p: [17, 0, 9], c: 0x6b5146, r: 2.1, s: .16, ph: 2.2 },
    { p: [-42, 0, -18], c: 0x485b60, r: 2.5, s: .18, ph: 4.1 },
    { p: [8, 0, -18], c: 0x756044, r: 2.2, s: .14, ph: 1.1 },
    { p: [34, 0, -18], c: 0x4d6258, r: 2.6, s: .17, ph: 3.2 },
    { p: [-18, 0, -32], c: 0x66534a, r: 2.0, s: .13, ph: 5.1 },
    { p: [-52, 0, -38], c: 0x58644d, r: 2.4, s: .15, ph: 2.7 },
    { p: [5, 0, 26], c: 0x6b5842, r: 2.2, s: .16, ph: .9 },
    { p: [42, 0, 22], c: 0x4e5964, r: 2.5, s: .14, ph: 4.7 },
    { p: [-32, 0, 16], c: 0x73564d, r: 2.0, s: .18, ph: 1.8 },
    { p: [54, 0, -8], c: 0x5c6348, r: 2.3, s: .15, ph: 3.8 },
    { p: [-60, 0, -12], c: 0x665d50, r: 2.1, s: .13, ph: 5.7 },
    { p: [18, 0, -58], c: 0x4c625b, r: 2.4, s: .16, ph: 2.5 },
    { p: [-36, 0, -72], c: 0x705b45, r: 2.0, s: .14, ph: .2 },
    { p: [70, 0, -34], c: 0x58604e, r: 2.3, s: .17, ph: 4.4 },
    { p: [72, 0, 12], c: 0x66534b, r: 2.2, s: .15, ph: 3.5 },
    { p: [-82, 0, 24], c: 0x66584a, r: 2.1, s: .14, ph: 1.2 },
    { p: [84, 0, -62], c: 0x52634f, r: 2.4, s: .16, ph: 2.2 },
    { p: [-12, 0, -88], c: 0x73594c, r: 2.0, s: .13, ph: 3.1 },
    { p: [38, 0, 58], c: 0x596354, r: 2.2, s: .15, ph: 4.1 },
    { p: [-74, 0, 68], c: 0x705c49, r: 2.3, s: .14, ph: 5.2 },
    { p: [8, 0, 72], c: 0x4f625d, r: 2.0, s: .17, ph: .8 },
    { p: [92, 0, 42], c: 0x66534b, r: 2.1, s: .15, ph: 2.7 },
    { p: [-92, 0, -48], c: 0x625b4d, r: 2.4, s: .13, ph: 4.8 },
    { p: [56, 0, -92], c: 0x53604d, r: 2.0, s: .16, ph: 1.7 },
    { p: [-48, 0, 88], c: 0x765e4b, r: 2.2, s: .14, ph: 3.7 }
  ];
  const ambientActors = villagerSpawns.map((spawn, index) => {
    const isFemale = index % 2 === 1;
    const modelKey = isFemale ? "npcFemaleVillagers" : "npcVillagers";
    const label = isFemale ? "ගම්වැසි කාන්තාව" : "ගම්වැසි පුද්ගලයා";
    const object = makeNpc(label, spawn.p, spawn.c, modelKey);
    object.userData.isAmbientVillager = true;
    const npcActions = ["npc_idle","npc_shift_weight","npc_talk","npc_look_around","npc_listen","npc_explain","npc_wave","npc_laugh","npc_sweep","npc_carry"];
    return {
      object,
      animationAction: npcActions[index % npcActions.length],
      animationPhase: spawn.ph,
      home: [spawn.p[0], spawn.p[2]],
      radius: spawn.r,
      speed: spawn.s,
      phase: spawn.ph,
      baseScale: .94 + (index % 5) * .03
    };
  });
  ambientActors.forEach(actor => actor.object.scale.setScalar(actor.baseScale));
  npcModelTargets.npcVillagers = ambientActors.filter((actor, index) => index % 2 === 0).map(actor => actor.object);
  npcModelTargets.npcFemaleVillagers = ambientActors.filter((actor, index) => index % 2 === 1).map(actor => actor.object);

  function makeMarker(id) {
    if (id === "phone") {
      targets.phone.position = evidence.position.toArray();
      markerObjects.push(evidence);
      return;
    }
    const group = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.72, .045, 7, 22), new THREE.MeshBasicMaterial({ color: 0xe8c77b }));
    ring.rotation.x = Math.PI / 2; ring.position.y = .08; group.add(ring);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.4, 6), new THREE.MeshBasicMaterial({ color: 0xe8c77b, transparent: true, opacity: .42 }));
    beam.position.y = .8; group.add(beam);
    const light = new THREE.PointLight(0xe9c77c, 1.2, 5); light.position.y = 1.1; group.add(light);
    group.position.set(...targets[id].position); scene.add(group); markerObjects.push(group);
    targets[id].object = group;
  }
  Object.keys(targets).forEach(makeMarker);

  function setObjective() {
    const mission = missions[missionIndex];
    renderJournal();
    document.querySelector("#mission small").textContent = mission.title;
    objective.textContent = completed ? "ප්‍රධාන කතාව සම්පූර්ණයි. මීදුම්ගම තවදුරටත් ගවේෂණය කරන්න." : mission.objective;
    count.textContent = completed ? "CAMPAIGN COMPLETE" : `MISSION ${missionIndex + 1} / ${missions.length}`;
    markerObjects.forEach((object, index) => { object.visible = !completed && index === missionIndex; });
  }

  function showLine() {
    const line = activeLines[lineIndex];
    if (!line) return closeCutscene();
    speaker.textContent = line[0];
    sinhala.textContent = line[1];
    english.textContent = line[2];
    nextButton.textContent = lineIndex === activeLines.length - 1 ? "ඉදිරියට →" : "ඊළඟට →";
  }

  function openCutscene(lines, callback) {
    if (!lines?.length) { callback?.(); return; }
    activeLines = lines; lineIndex = 0; afterCutscene = callback; cutsceneOpen = true;
    overlay.classList.add("active"); showLine();
  }
  function closeCutscene() {
    overlay.classList.remove("active"); cutsceneOpen = false;
    const callback = afterCutscene; afterCutscene = null; callback?.();
  }
  nextButton.addEventListener("click", () => {
    if (lineIndex < activeLines.length - 1) { lineIndex++; showLine(); }
    else closeCutscene();
  });
  skipButton.addEventListener("click", closeCutscene);
  addEventListener("keydown", event => {
    if (cutsceneOpen && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      if (lineIndex < activeLines.length - 1) { lineIndex++; showLine(); } else closeCutscene();
    }
  });

  function start() {
    campaignStarted = true;
    journalButton.style.display = "block";
    if (localStorage.getItem("tlc-intro-seen") !== "true") {
      openCutscene([
        ["කථකයා", "මීදුම්ගම. කවිඳුගේ ළමා කාලය ගෙවුණු ගම. පියාගේ හදිසි මරණයෙන් පසු ඔහු නැවත පැමිණෙයි.", "Meedumgama. The village where Kavindu grew up. After his father's sudden death, he returns."],
        ["කවිඳු", "මට ඕනේ එකම දෙයයි. ඇත්තටම මොකද වුණේ කියලා දැනගන්න.", "I want just one thing. To know what really happened."]
      ], () => {
        localStorage.setItem("tlc-intro-seen", "true");
        openCutscene(missions[missionIndex].intro, setObjective);
      });
    } else setObjective();
  }

  function interact() {
    if (cutsceneOpen || completed) return false;
    const mission = missions[missionIndex];
    const target = targets[mission.target];
    const position = new THREE.Vector3(...target.position);
    if (player.position.distanceTo(position) > 4.2) return false;
    markerObjects[missionIndex].visible = false;
    openCutscene(mission.outro, () => {
      missionIndex++;
      if (missionIndex >= missions.length) {
        missionIndex = missions.length - 1; completed = true;
        localStorage.setItem("tlc-complete", "true");
      } else {
        localStorage.setItem("tlc-mission", String(missionIndex));
      }
      setObjective();
      if (completed) {
        toast.innerHTML = "<b>THE LAST CLUE · CAMPAIGN COMPLETE</b><br>මීදුම්ගමගේ රහස හෙළි විය.";
        toast.classList.add("show");
      } else {
        toast.innerHTML = "<b>MISSION UPDATED</b><br>" + missions[missionIndex].objective;
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 3500);
        openCutscene(missions[missionIndex].intro, setObjective);
      }
    });
    return true;
  }

  function update(time) {
    if (cutsceneOpen) return;
    // Slow, bounded village wandering keeps the scene alive while remaining cheap on Intel HD 4400.
    for (const actor of ambientActors) {
      const angle = time * actor.speed + actor.phase;
      const x = actor.home[0] + Math.cos(angle) * actor.radius;
      const z = actor.home[1] + Math.sin(angle * .72) * actor.radius * .62;
      const dx = -Math.sin(angle) * actor.radius * actor.speed;
      const dz = Math.cos(angle * .72) * actor.radius * actor.speed * .62 * .72;
      actor.object.position.set(x, 0, z);
      if (Math.abs(dx) + Math.abs(dz) > .001) actor.object.rotation.y = Math.atan2(dx, dz);
      // Visible locomotion cue for static GLBs; rigged GLBs also play their walk clip.
      const gait = time * (actor.speed > .17 ? 8 : 6) + actor.phase;
      const imported = actor.object.children.find(child => child.userData?.isImportedHumanModel);
      updateCharacterAnimation(imported || actor.object, actor.animationAction, time, actor.animationPhase);
      const fallbackBody = actor.object.children.find(child => child.isMesh && child.geometry?.type === "CapsuleGeometry");
      if (fallbackBody) fallbackBody.position.y = 1.05 + Math.abs(Math.sin(gait * 2)) * .035;
      // Keep distant villagers out of the render pass; they reappear as the player approaches.
      const vx = x - player.position.x;
      const vz = z - player.position.z;
      actor.object.visible = (vx * vx + vz * vz) < 90 * 90;
    }
    markerObjects.forEach((object, index) => {
      if (object.visible && index === missionIndex && object !== evidence) {
        object.rotation.y += .006;
        const ring = object.children[0];
        if (ring) ring.scale.setScalar(1 + Math.sin(time * 2.5) * .08);
      }
    });
    if (!completed) {
      const target = new THREE.Vector3(...targets[missions[missionIndex].target].position);
      const near = player.position.distanceTo(target) < 4.2;
      document.getElementById("prompt").style.opacity = near ? "1" : "0";
      document.getElementById("prompt").innerHTML = near ? '<kbd>E</kbd> ' + targets[missions[missionIndex].target].label + ' · අන්තර්ක්‍රියා කරන්න' : "";
    }
  }

  setObjective();
  return { start, interact, update, npcModelTargets, get cutsceneOpen() { return cutsceneOpen; } };
}
