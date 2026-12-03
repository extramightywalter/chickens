import assert from "node:assert/strict";
import test from "node:test";
import { ABILITY_COOLDOWN, createGame, DIVE_SPEED_MULTIPLIER } from "../js/lobby.js";
import { createLanGame } from "../js/lan-game.js";
import { MINIGAMES } from "../js/pillows.js";
import {
  DOOR_HALF_WIDTH, DOOR_LEAF_OFFSET, DOOR_XS, FINISH_Z, GATE_HALF_DEPTH,
} from "../js/doors.js";
import {
  FINISH_LANDING, LAN_BUTTON, LAPS_TO_WIN, R, SPEED, START, checkpoints,
  isTrackSupported, lobbyStructures,
} from "../js/track.js";

const finishContact = {
  x: FINISH_LANDING.x - FINISH_LANDING.halfWidth - 0.2, z: FINISH_LANDING.z,
};

function round(minigame, count = 8) {
  return createLanGame(minigame, Array.from({ length: count }, (_, n) => `player-${n}`), () => 0.1);
}

test("LAN places use progress, keep simultaneous winners tied, and record eliminations", () => {
  const game = round("doors", 4);
  game.update(3);
  const [first, second, third, fourth] = game.racers;
  Object.assign(fourth, { eliminated: true });
  game.update(0);
  Object.assign(first, { z: FINISH_Z });
  Object.assign(second, { z: FINISH_Z - 5 });
  Object.assign(third, { z: FINISH_Z - 10 });
  game.update(0);
  assert.deepEqual(game.state.places, [
    { id: first.id, place: 1 }, { id: second.id, place: 2 },
    { id: third.id, place: 3 }, { id: fourth.id, place: 4 },
  ]);
  const tied = round("doors", 4);
  tied.update(3);
  tied.racers[0].z = FINISH_Z;
  tied.racers[1].z = FINISH_Z + 1;
  tied.update(0);
  assert.deepEqual(tied.state.places.slice(0, 2).map(entry => entry.place), [1, 1]);
});

test("the LAN button is inside the right side of the LAN building and reachable", () => {
  const building = lobbyStructures.find(({ type }) => type === "laness");
  assert.ok(LAN_BUTTON.x > building.x);
  assert.ok(LAN_BUTTON.x + R < building.x + building.width / 2);
  assert.equal(LAN_BUTTON.z, building.z);
  const game = createGame();
  assert.equal(game.nearLanButton(), false);
  game.returnToLan();
  assert.equal(game.nearLanButton(), true);
  const x = game.state.x;
  game.update(0.05, 0.05, { w: true });
  assert.ok(Math.abs(game.state.x - x) < 1e-10);
  assert.ok(game.state.z < LAN_BUTTON.z);
  game.enterTrack();
  assert.equal(game.nearLanButton(), false);
});

test("all minigames support every slot count with distinct spawns and no AI movement", () => {
  for (const minigame of MINIGAMES) {
    for (let count = 2; count <= 8; count++) {
      const game = round(minigame, count);
      assert.equal(game.racers.length, count);
      assert.equal(new Set(game.racers.map(racer => racer.color)).size, count);
      assert.equal(new Set(game.racers.map(racer => `${racer.x},${racer.z}`)).size, count);
      if (minigame === "track") {
        for (const racer of game.racers) assert.equal(isTrackSupported(racer.x, racer.z), true);
      }
      const before = structuredClone(game.racers);
      game.update(2, new Map(game.racers.map(racer => [racer.id, { w: true }])));
      assert.deepEqual(game.racers, before);
      game.update(1);
      assert.equal(game.state.scene, minigame);
      assert.deepEqual(game.racers, before);
      game.update(0.05);
      assert.deepEqual(game.racers, before);
    }
  }
});

test("LAN rounds reject invalid games and slot counts", () => {
  assert.throws(() => round("missing"));
  assert.throws(() => round("track", 1));
  assert.throws(() => round("track", 9));
  assert.throws(() => createLanGame("track", ["same", "same"]));
});

test("only each human's own controls move their chicken at the normal speed", () => {
  for (const minigame of MINIGAMES) {
    const game = round(minigame);
    game.update(3);
    const before = structuredClone(game.racers);
    game.update(0.05, new Map([[game.racers[7].id, { w: true }]]));
    for (let n = 0; n < 7; n++) assert.deepEqual(game.racers[n], before[n]);
    assert.ok(Math.abs(Math.hypot(game.racers[7].x - before[7].x,
      game.racers[7].z - before[7].z) - SPEED * 0.05) < 1e-10);
  }
});

test("LAN directional movement strafes and faces the camera-relative heading", () => {
  const game = round("pillows", 2);
  game.update(3);
  const player = game.racers[0];
  player.yaw = 0;
  const before = { x: player.x, z: player.z };
  game.update(0.05, new Map([[player.id, { a: true, cameraYawOffset: -Math.PI / 2 }]]));
  assert.ok(Math.abs(player.x - before.x) < 1e-10);
  assert.ok(player.z > before.z);
  assert.ok(Math.abs(player.yaw) < 1e-10);
});

test("arrow keys do not move LAN chickens in any minigame", () => {
  for (const minigame of MINIGAMES) {
    const game = round(minigame, 2);
    game.update(3);
    const player = game.racers[0];
    for (const key of ["arrowleft", "arrowright", "arrowup", "arrowdown"]) {
      const before = { x: player.x, z: player.z, yaw: player.yaw };
      game.update(0.01, new Map([[player.id, { [key]: true }]]));
      assert.deepEqual({ x: player.x, z: player.z, yaw: player.yaw }, before, `${minigame}: ${key}`);
    }
    if (minigame === "cannon-race") {
      player.cannonPhase = "aim";
      const before = { x: player.cannonAimX, y: player.cannonAimY };
      game.update(0.1, new Map([[player.id, { arrowleft: true, arrowup: true }]]));
      assert.deepEqual({ x: player.cannonAimX, y: player.cannonAimY }, before);
    }
  }
});

test("LAN players can independently spin and dive using E and Space", () => {
  const game = round("pillows");
  game.update(3);
  const [player, other] = game.racers;
  const before = { x: player.x, z: player.z };
  const otherBefore = { x: other.x, z: other.z };
  game.update(0.1, new Map([[player.id, { e: true, w: true, " ": true }]]));
  assert.ok(player.spinTimer > 0);
  assert.ok(player.diveTimer > 0);
  assert.ok(Math.abs(Math.hypot(player.x - before.x, player.z - before.z) -
    SPEED * 0.1 * DIVE_SPEED_MULTIPLIER * 0.5) < 1e-10);
  assert.equal(other.spinTimer, 0);
  assert.equal(other.diveTimer, 0);
  assert.ok(player.spinCooldown > 0);
  assert.ok(player.diveCooldown > 0);
  assert.deepEqual({ x: other.x, z: other.z }, otherBefore);
  game.update(ABILITY_COOLDOWN, new Map());
  assert.equal(player.spinCooldown, 0);
  assert.equal(player.diveCooldown, 0);
});

test("LAN dives follow the player's facing instead of camera or movement input", () => {
  const game = round("pillows", 2);
  game.update(3);
  const player = game.racers[0];
  Object.assign(player, { x: 0, z: 0, yaw: Math.PI / 2 });
  const start = { x: player.x, z: player.z };

  game.update(0.1, new Map([[player.id, {
    " ": true, d: true, cameraYawOffset: -Math.PI / 2,
  }]]));
  assert.ok(player.x > start.x);
  assert.ok(Math.abs(player.z - start.z) < 1e-10);
  const duringDive = { x: player.x, z: player.z };

  game.update(0.1, new Map([[player.id, { a: true, cameraYawOffset: Math.PI / 2 }]]));
  assert.ok(player.x > duringDive.x);
  assert.ok(Math.abs(player.z - duringDive.z) < 1e-10);
  assert.equal(player.yaw, Math.PI / 2);
});

test("one forward tick from any LAN track spawn cannot win the race", () => {
  for (let count = 2; count <= 8; count++) {
    for (let index = 0; index < count; index++) {
      const game = round("track", count);
      game.update(3);
      const racer = game.racers[index];
      const before = { x: racer.x, z: racer.z };
      game.update(0.1, new Map([[racer.id, { w: true }]]));
      assert.equal(game.state.scene, "track");
      assert.deepEqual(game.state.winnerIds, []);
      assert.equal(racer.laps, 0);
      assert.equal(racer.eliminated, false);
      assert.ok(Math.hypot(racer.x - before.x, racer.z - before.z) <= SPEED * 0.1);
    }
  }
});

test("any of eight human racers can win the race with a real finish-line crossing", () => {
  for (let winner = 0; winner < 8; winner++) {
    const game = round("track");
    game.update(3);
    const racer = game.racers[winner];
    Object.assign(racer, {
      ...finishContact, laps: 0, nextCheckpoint: checkpoints.length - 1,
    });
    game.update(0.05);
    assert.equal(game.state.scene, "finished");
    assert.deepEqual(game.state.winnerIds, [racer.id]);
    const before = structuredClone(game.racers);
    game.update(1, new Map(game.racers.map(r => [r.id, { w: true }])));
    assert.deepEqual(game.racers, before);
  }
});

test("the red landing finish works in LAN races like the red-button race", () => {
  for (let winner = 0; winner < 8; winner++) {
    const game = round("track");
    game.update(3);
    Object.assign(game.racers[winner], finishContact);
    game.update(0.05);
    assert.equal(game.state.scene, "finished");
    assert.deepEqual(game.state.winnerIds, [game.racers[winner].id]);
  }
});

test("track checkpoint order cannot be skipped by returning straight to the finish", () => {
  const game = round("track");
  game.update(3);
  Object.assign(game.racers[0], { ...checkpoints[3], nextCheckpoint: 1 });
  game.update(0.05);
  assert.equal(game.racers[0].laps, 0);
  assert.equal(game.racers[0].nextCheckpoint, 1);
  assert.ok(checkpoints.length > 1);
});

test("falling off the race structure eliminates the racer and awards the survivor", () => {
  const game = round("track", 2);
  game.update(3);
  Object.assign(game.racers[0], { x: -1, yaw: Math.PI });
  game.update(0.05, new Map([[game.racers[0].id, { w: true }]]));
  assert.equal(game.racers[0].eliminated, true);
  assert.equal(game.state.scene, "finished");
  assert.deepEqual(game.state.winnerIds, [game.racers[1].id]);
});

test("pillow eliminations continue until the last survivor, including simultaneous draws", () => {
  for (const draw of [false, true]) {
    const game = round("pillows");
    game.update(3);
    function hit(racer, index) {
      racer.lives = 1;
      return { id: 100 + index, x: racer.x, z: racer.z, vx: 0, vz: 0 };
    }
    game.state.pillows = game.racers.slice(0, 6).map(hit);
    game.update(0.05);
    assert.equal(game.state.scene, "pillows");
    assert.equal(game.racers.filter(racer => racer.eliminated).length, 6);
    const eliminated = structuredClone(game.racers[0]);
    game.state.pillows = (draw ? game.racers.slice(6) : [game.racers[6]]).map(hit);
    game.update(0.05, new Map([[eliminated.id, { w: true }]]));
    assert.deepEqual(game.racers[0], eliminated);
    assert.equal(game.state.scene, "finished");
    assert.deepEqual(game.state.winnerIds, draw ? [] : [game.racers[7].id]);
  }
});

test("Door Dash gives alternating players opposite locked doors for every slot", () => {
  for (let index = 0; index < 8; index++) {
    for (const locked of [false, true]) {
      const game = round("doors");
      game.update(3);
      game.state.monster.z = -1000;
      const gate = game.state.doors[0];
      const racer = game.racers[index];
      const ownSide = racer.doorTeam === 0 ? gate.playerSide : 1 - gate.playerSide;
      const side = locked ? 1 - ownSide : ownSide;
      Object.assign(racer, {
        x: DOOR_XS[side], z: gate.z + DOOR_LEAF_OFFSET - R - 0.01,
      });
      for (let tick = 0; tick < 15; tick++) {
        game.update(0.05, new Map([[racer.id, { w: true }]]));
      }
      if (locked) assert.ok(racer.z < gate.z + DOOR_LEAF_OFFSET - R + 0.01);
      else assert.ok(racer.z > gate.z + GATE_HALF_DEPTH);
      assert.ok(DOOR_HALF_WIDTH > R);
    }
  }
});

test("Door Dash eliminates caught players without ending an eight-player round early", () => {
  const game = round("doors");
  game.update(3);
  Object.assign(game.state.monster, { x: game.racers[7].x, z: game.racers[7].z });
  game.update(0.001);
  assert.equal(game.racers[7].eliminated, true);
  assert.equal(game.state.scene, "doors");
  Object.assign(game.racers[6], { z: FINISH_Z });
  game.update(0.01);
  assert.equal(game.state.scene, "finished");
  assert.deepEqual(game.state.winnerIds, [game.racers[6].id]);
});

test("returning to the LAN button clears network state for normal single-player games", () => {
  const game = createGame();
  Object.assign(game.state, { multiplayer: true, racers: [{ id: "p1" }], eliminated: true });
  game.returnToLan();
  assert.equal(game.state.multiplayer, false);
  assert.equal(game.state.eliminated, false);
  assert.deepEqual(game.state.racers, []);
  game.enterPillows();
  game.update(0.05, 3);
  assert.equal(game.state.multiplayer, false);
});
