import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";

const [html, story, manifestText] = await Promise.all([
  readFile("index.html", "utf8"),
  readFile("src/story.js", "utf8"),
  readFile("assets/models/manifest.json", "utf8")
]);
const manifest = JSON.parse(manifestText);
const moduleScripts = [...html.matchAll(/<script\\s+type=["']module["'][^>]*>([\\s\\S]*?)<\\/script>/gi)];
assert.equal(moduleScripts.length, 1, "Expected one inline game module script");
function syntaxCheck(label, source) {
  const result = spawnSync(process.execPath, ["--check", "--input-type=module"], { input: source, encoding: "utf8" });
  assert.equal(result.status, 0, `${label} syntax check failed:\\n${result.stderr}`);
}
syntaxCheck("index.html module", moduleScripts[0][1]);
syntaxCheck("story.js", story);

const missionCount = [...story.matchAll(/title:\\s*["']0[1-8]\\s*·/g)].length;
assert.equal(missionCount, 8, "The main campaign must contain eight missions");

const spawnBlock = story.match(/const villagerSpawns\\s*=\\s*\\[([\\s\\S]*?)\\n\\s*\\];/);
assert.ok(spawnBlock, "Village NPC spawn list was not found");
const villagerCount = [...spawnBlock[1].matchAll(/\\{\\s*p:\\s*\\[/g)].length;
assert.equal(villagerCount, 20, "Expected 20 ambient village NPCs");

const required = [
  "player", "house", "tree", "palm", "npcMother", "npcWijeya",
  "npcVillagers", "npcFemaleVillagers", "realCar",
  "vehicle_van", "vehicle_tuk", "vehicle_motorcycle", "vehicle_bicycle",
  "vehicle_bus", "vehicle_pickup", "vehicle_tractor", "vehicle_lorry", "vehicle_scooter"
];
for (const key of required) assert.ok(manifest.models[key], `Missing model manifest entry: ${key}`);
const animalKeys = Object.keys(manifest.models).filter(key => key.startsWith("animal_"));
assert.equal(animalKeys.length, 30, "Expected 30 animal model entries");

console.log("THE LAST CLUE validation passed");
console.log(`Campaign: ${missionCount} missions | Ambient NPCs: ${villagerCount} | Animal model entries: ${animalKeys.length}`);
