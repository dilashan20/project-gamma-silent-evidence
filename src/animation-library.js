// THE LAST CLUE — 55 lightweight procedural animation actions.
// Rigged GLBs receive bone motion; unrigged models receive restrained root motion.
export const ANIMATION_LIBRARY = {
  player: ["idle","idle_breathe","idle_shift_weight","walk","walk_tired","run","sprint","turn_left","turn_right","start_walk","stop_walk","jump","land","crouch","sneak","look_left","look_right","look_back","inspect_object","pick_up","check_phone","talk","point","wave","hurt","fall","get_up","sit_down","stand_up","push","pull","climb","swim","celebrate","surrender"],
  npc: ["npc_idle","npc_breathe","npc_shift_weight","npc_walk","npc_slow_walk","npc_run","npc_talk","npc_listen","npc_explain","npc_point","npc_wave","npc_laugh","npc_argue","npc_look_around","npc_sit","npc_stand","npc_sweep","npc_carry","npc_pray","npc_sleep"],
  animals: ["graze","drink","peck","scratch","tail_wag","sniff","trot","gallop","hop","flap_wings","fly","bask"]
};

const PROFILE = {
  idle:[.012,.018,.018,1.2], idle_breathe:[.018,.012,.01,1.7], idle_shift_weight:[.025,.035,.02,.8],
  walk:[.38,.3,.08,7], walk_tired:[.22,.22,.12,3.8], run:[.62,.48,.13,10], sprint:[.78,.6,.18,13],
  turn_left:[.08,.3,.05,2.4], turn_right:[.08,-.3,.05,2.4], start_walk:[.28,.22,.1,5],
  stop_walk:[.16,.12,.06,3], jump:[.12,.08,.34,4], land:[.08,.18,.06,5],
  crouch:[.05,.1,-.18,1.8], sneak:[.18,.2,.03,3], look_left:[.02,.12,.01,1.4], look_right:[.02,-.12,.01,1.4],
  look_back:[.03,.22,.02,.9], inspect_object:[.06,.16,-.04,1.5], pick_up:[.12,.2,-.12,2],
  check_phone:[.025,.08,-.03,1.1], talk:[.045,.08,.02,3], point:[.04,.18,.01,1.7],
  wave:[.06,.16,.025,4], hurt:[.16,.28,-.12,5], fall:[.08,.38,-.2,4], get_up:[.08,.24,.12,2],
  sit_down:[.05,.2,-.16,2], stand_up:[.06,.2,.15,2], push:[.16,.32,-.04,2.5], pull:[.14,.3,.03,2.5],
  climb:[.3,.25,.12,4], swim:[.2,.28,.04,2.8], celebrate:[.18,.2,.18,3],
  surrender:[.04,.12,.02,1],
  npc_idle:[.01,.02,.01,1.1], npc_breathe:[.018,.015,.01,1.5], npc_shift_weight:[.02,.04,.015,.7],
  npc_walk:[.32,.26,.06,5.5], npc_slow_walk:[.18,.2,.04,3], npc_run:[.52,.4,.1,8],
  npc_talk:[.04,.09,.02,2.8], npc_listen:[.02,.05,.01,1.2], npc_explain:[.05,.14,.02,2],
  npc_point:[.04,.18,.01,1.5], npc_wave:[.05,.16,.02,3.5], npc_laugh:[.07,.08,.05,4],
  npc_argue:[.08,.2,.02,3], npc_look_around:[.02,.1,.01,1.8], npc_sit:[.015,.04,-.1,1],
  npc_stand:[.01,.02,.01,1], npc_sweep:[.16,.22,.02,2.5], npc_carry:[.05,.12,-.03,1.8],
  npc_pray:[.025,.06,-.02,1.1], npc_sleep:[.012,.02,-.06,.45],
  graze:[.035,.08,-.04,1.2], drink:[.03,.1,-.08,.8], peck:[.05,.06,-.04,3],
  scratch:[.08,.08,.02,2.4], tail_wag:[.02,.05,.02,5], sniff:[.04,.1,-.025,2],
  trot:[.24,.22,.06,5], gallop:[.42,.36,.1,8], hop:[.08,.08,.18,3],
  flap_wings:[.18,.1,.05,7], fly:[.12,.16,.04,4], bask:[.008,.015,.005,.5]
};

export const ANIMATION_COUNT = Object.values(ANIMATION_LIBRARY).reduce((n, list) => n + list.length, 0);

export function updateCharacterAnimation(root, action, time, phase = 0) {
  if (!root) return;
  const p = PROFILE[action] || PROFILE.idle;
  const t = time * p[3] + phase;
  const wave = Math.sin(t);
  const bones = [];
  root.traverse?.(node => { if (node.isBone) bones.push(node); });
  if (bones.length) {
    for (const bone of bones) {
      const n = bone.name.toLowerCase();
      if (/upperarm|arm|shoulder|clavicle/.test(n)) bone.rotation.x = Math.sin(t + (n.includes("left") ? 0 : Math.PI)) * p[0];
      else if (/forearm|lowerarm|elbow/.test(n)) bone.rotation.x = Math.sin(t * 1.15 + phase) * p[0] * .45;
      else if (/thigh|upleg|upperleg|calf|shin|foot|leg/.test(n)) bone.rotation.x = Math.sin(t + (n.includes("left") ? 0 : Math.PI)) * p[1];
      else if (/spine|chest|hips|pelvis/.test(n)) { bone.rotation.x = p[2] + wave * p[2] * .25; bone.rotation.z = Math.sin(t * .5) * p[0] * .2; }
      else if (/neck|head/.test(n)) { bone.rotation.x = Math.sin(t * .6) * p[0] * .35; bone.rotation.y = Math.sin(t * .4 + phase) * p[1] * .2; }
      else if (/tail/.test(n)) bone.rotation.y = wave * p[1] * 1.4;
      else if (/wing/.test(n)) bone.rotation.z = wave * p[0] * 3;
    }
  } else {
    // Safe fallback for static, non-rigged GLBs: visible but deliberately restrained motion.
    root.rotation.z = wave * p[0] * .12;
    root.position.y = Math.abs(Math.sin(t * 2)) * p[2] * .08;
  }
}
