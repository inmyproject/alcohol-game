import test from "node:test";
import assert from "node:assert/strict";

import { GameEngine, MAX_HEARTS, createInitialState, escapeText, replaceTokens } from "../game-engine.js";
import { COMPOUNDS, ITEMS, SCENES, TUTORIAL_STEPS } from "../game-data.js";

function atScene(id, { dismissModals = true } = {}) {
  const engine = new GameEngine(createInitialState());
  engine.state.screen = "game";
  engine.state.sceneIndex = SCENES.findIndex((scene) => scene.id === id);
  engine.enterScene();
  if (dismissModals && engine.state.modal === "tutorial") {
    while (engine.state.modal === "tutorial") engine.advanceTutorial(TUTORIAL_STEPS.length);
  }
  if (dismissModals && engine.state.modal === "bossIntro") engine.dismissBossIntro();
  return engine;
}

function wrongOption(engine) {
  const question = engine.state.battle.question;
  return question.options.find((option) => option !== question.answer);
}

function answerCorrect(engine) {
  return engine.answer(engine.state.battle.question.answer);
}

test("V3 starts with five hearts and expanded state", () => {
  const state = createInitialState();
  assert.equal(MAX_HEARTS, 5);
  assert.equal(state.hearts, 5);
  assert.equal(state.equipment.weaponLevel, 0);
  assert.equal(state.flags.mischief, 0);
  assert.equal(COMPOUNDS.length, 60);
});

test("monster battles only ask for a full IUPAC name", () => {
  for (const scene of SCENES.filter((item) => item.type === "battle" && !item.training)) {
    const engine = atScene(scene.id);
    assert.equal(engine.state.battle.question.kind, "fullIupacName");
    assert.equal(engine.state.battle.question.options.length, 4);
    assert.ok(engine.state.battle.question.options.includes(engine.state.battle.question.answer));
  }
});

test("lesson exercises keep analysis question types outside monster battles", () => {
  const engine = atScene("jadecrest-training");
  assert.equal(engine.scene.training, true);
  assert.equal(engine.state.battle.question.kind, "parentLength");
});

test("battle presentation uses roughly one condensed formula for four skeletal structures", () => {
  const engine = atScene("breeze-slime");
  const presentations = [engine.state.battle.question.presentation];
  for (let index = 1; index < 10; index += 1) {
    engine.loadQuestion();
    presentations.push(engine.state.battle.question.presentation);
  }
  assert.equal(presentations.filter((mode) => mode === "condensed").length, 2);
  assert.equal(presentations.filter((mode) => mode === "skeletal").length, 8);
  assert.ok(engine.state.battle.question.condensed);
});

test("Arc 1 teaches and exercises condensed structural formulas", () => {
  const lesson = SCENES.find((scene) => scene.id === "lesson-identify");
  assert.ok(lesson.messages.some((message) => message.text.includes("สูตรโครงสร้างแบบย่อ")));

  const engine = atScene("train-identify");
  answerCorrect(engine);
  engine.continueBattle();
  answerCorrect(engine);
  engine.continueBattle();
  assert.equal(engine.state.battle.question.presentation, "condensed");
  assert.equal(engine.state.battle.question.condensed, "CH3CH2CH2OH");
});

test("Archive Inkwing repeats a wrong full-name question without damage", () => {
  const engine = atScene("archive-inkwing");
  const questionId = engine.state.battle.question.id;
  const result = engine.answer(wrongOption(engine));
  assert.equal(result.retry, true);
  assert.equal(engine.state.hearts, 5);
  engine.clearTrainingRetry();
  assert.equal(engine.state.battle.question.id, questionId);
  assert.equal(engine.state.battle.locked, false);
});

test("events grant rewards once and can raise the mischief flag", () => {
  const rewardEngine = atScene("pip-satchel");
  const reward = rewardEngine.resolveEvent("find-oh");
  assert.equal(reward.ok, true);
  assert.equal(rewardEngine.state.inventory.food, 1);
  assert.equal(rewardEngine.resolveEvent("find-oh").ok, false);
  assert.equal(rewardEngine.state.inventory.food, 1);

  const mischiefEngine = atScene("customs-desk");
  mischiefEngine.resolveEvent("challenge-teapot");
  assert.equal(mischiefEngine.state.flags.mischief, 1);
});

test("enemy shield takes the same damage as the equipped weapon", () => {
  const engine = atScene("cliffscale");
  engine.state.equipment.weaponLevel = 1;
  const result = answerCorrect(engine);
  assert.equal(result.attack, 0);
  assert.equal(result.shieldDamage, 2);
  assert.equal(engine.state.battle.shield, 0);
  assert.equal(engine.state.battle.enemyHp, 5);
});

test("weapon and armor levels modify combat", () => {
  const engine = atScene("thunderhound");
  engine.state.equipment.weaponLevel = 2;
  engine.state.equipment.armorLevel = 1;
  const wrong = engine.answer(wrongOption(engine));
  assert.equal(wrong.damage, 1);
  engine.continueBattle();
  const correct = answerCorrect(engine);
  assert.equal(correct.attack, 3);
});

test("parry blocks every third correct attack", () => {
  const engine = atScene("reed-duelist");
  for (let index = 0; index < 2; index += 1) {
    assert.equal(answerCorrect(engine).attack, 1);
    engine.continueBattle();
  }
  assert.equal(answerCorrect(engine).attack, 0);
  assert.equal(engine.state.battle.enemyHp, 4);
});

test("combo enemies require consecutive correct answers", () => {
  const engine = atScene("furnace-champion");
  assert.equal(answerCorrect(engine).attack, 0);
  engine.continueBattle();
  assert.equal(answerCorrect(engine).attack, 1);
  assert.equal(engine.state.battle.combo, 0);
});

test("boss phase changes timer, shield and combo rules", () => {
  const engine = atScene("veyron");
  engine.state.battle.enemyHp = 13;
  answerCorrect(engine);
  assert.equal(engine.state.battle.phaseIndex, 1);
  assert.equal(engine.state.battle.timerBase, 16);
  assert.equal(engine.state.battle.shield, 2);

  engine.state.battle.shield = 0;
  engine.state.battle.enemyHp = 7;
  engine.continueBattle();
  answerCorrect(engine);
  assert.equal(engine.state.battle.phaseIndex, 2);
  assert.equal(engine.state.battle.timerBase, 12);
  assert.equal(engine.state.battle.comboRequired, 2);
  assert.equal(engine.state.battle.healOnWrong, 1);
});

test("time penalty applies to the next question and Cleanse removes it", () => {
  const engine = atScene("relic-hunter");
  engine.answer(wrongOption(engine));
  assert.equal(engine.state.statuses.timePenalty, 5);
  engine.continueBattle();
  assert.equal(engine.state.battle.appliedTimePenalty, 5);
  const penalizedTime = engine.state.battle.remaining;
  engine.state.inventory.cleanse = 1;
  assert.equal(engine.useItem("cleanse").ok, true);
  assert.equal(engine.state.statuses.timePenalty, 0);
  assert.equal(engine.state.battle.remaining, penalizedTime + 5);
});

test("Null Totem seals Hint and Lens until its shield breaks", () => {
  const engine = atScene("null-totem");
  engine.state.inventory.hint = 1;
  assert.equal(engine.useItem("hint").ok, false);
  engine.state.battle.shield = 0;
  assert.equal(engine.useItem("hint").ok, true);
});

test("shop stocks and revised item economy are enforced", () => {
  const engine = atScene("shop-two");
  engine.state.coins = 100;
  assert.equal(ITEMS.hint.price, 10);
  assert.equal(ITEMS.hint.stock, 6);
  assert.equal(ITEMS.food.price, 30);
  assert.equal(ITEMS.food.stock, 3);
  assert.equal(ITEMS.time.stock, 3);
  assert.equal(ITEMS.double.stock, 2);
  assert.equal(engine.buyItem("double").ok, true);
  assert.equal(engine.state.coins, 100 - ITEMS.double.price);
  assert.equal(engine.shopStock("double"), 1);
  assert.equal(engine.buyItem("double").ok, true);
  assert.equal(engine.shopStock("double"), 0);
  assert.equal(engine.buyItem("double").ok, false);
});

test("equipment upgrades enforce unlocks and prerequisites", () => {
  assert.equal(ITEMS.weapon1.price, 130);
  assert.equal(ITEMS.weapon2.price, 190);
  assert.equal(ITEMS.armor1.price, 140);
  assert.equal(ITEMS.armor2.price, 180);
  assert.equal(ITEMS.chrono.price, 110);
  const shopTwo = atScene("shop-two");
  shopTwo.state.coins = 500;
  assert.equal(shopTwo.buyItem("weapon1").ok, true);
  assert.equal(shopTwo.state.equipment.weaponLevel, 1);
  assert.equal(shopTwo.buyItem("weapon2").ok, false);

  const shopFour = atScene("shop-four");
  shopFour.state.coins = 500;
  assert.equal(shopFour.buyItem("weapon2").ok, false);
  shopFour.state.equipment.weaponLevel = 1;
  assert.equal(shopFour.buyItem("weapon2").ok, true);
  assert.equal(shopFour.state.equipment.weaponLevel, 2);
});

test("Reset Sigil changes the structure without counting an attempt", () => {
  const engine = atScene("jade-wisp");
  engine.state.inventory.reset = 1;
  const before = engine.state.battle.question.imageId;
  const attempted = engine.state.score.attempted;
  assert.equal(engine.useItem("reset").ok, true);
  assert.notEqual(engine.state.battle.question.imageId, before);
  assert.equal(engine.state.score.attempted, attempted);
});

test("game over restores the beginning-of-arc checkpoint", () => {
  const engine = new GameEngine();
  engine.startGame(1000);
  engine.state.playerName = "Nira";
  engine.state.sceneIndex = SCENES.findIndex((scene) => scene.id === "arc3-intro");
  engine.enterScene();
  const checkpointCoins = engine.state.coins;
  engine.state.coins += 99;
  engine.state.hearts = 1;
  engine.state.sceneIndex = SCENES.findIndex((scene) => scene.id === "aureline");
  engine.enterScene();
  engine.dismissBossIntro();
  engine.answer(wrongOption(engine));
  assert.equal(engine.state.screen, "gameover");
  engine.retryArc();
  assert.equal(engine.scene.id, "arc3-intro");
  assert.equal(engine.state.coins, checkpointCoins);
  assert.equal(engine.state.hearts, 5);
  assert.equal(engine.state.playerName, "Nira");
});

test("secret boss is skipped or entered from mischief flags", () => {
  const noSecret = atScene("shop-four");
  noSecret.nextScene();
  assert.equal(noSecret.scene.id, "arc5-intro");

  const secret = atScene("shop-four");
  secret.state.flags.mischief = 2;
  secret.nextScene();
  assert.equal(secret.scene.id, "teapot");
});

test("question decks avoid immediate repeats", () => {
  const engine = atScene("breeze-slime");
  const seen = [engine.state.battle.question.imageId];
  for (let index = 0; index < 5; index += 1) {
    answerCorrect(engine);
    if (engine.state.battle.won) break;
    engine.continueBattle();
    seen.push(engine.state.battle.question.imageId);
  }
  for (let index = 1; index < seen.length; index += 1) {
    assert.notEqual(seen[index], seen[index - 1]);
  }
});

test("timer pauses for modals and timeout applies damage", () => {
  const engine = atScene("jade-wisp");
  const before = engine.state.battle.remaining;
  engine.openModal("inventory");
  assert.equal(engine.tickTimer(1), null);
  assert.equal(engine.state.battle.remaining, before);
  engine.closeModal();
  engine.state.battle.remaining = 1;
  const result = engine.tickTimer(1);
  assert.equal(result.timeout, true);
  assert.equal(engine.state.hearts, 4);
});

test("system tutorial moved to Archive Inkwing and chains into boss intro", () => {
  const arcTwo = atScene("arc2-intro", { dismissModals: false });
  assert.equal(arcTwo.state.modal, null);

  const engine = atScene("archive-inkwing", { dismissModals: false });
  assert.equal(engine.state.modal, "tutorial");
  for (let index = 0; index < TUTORIAL_STEPS.length; index += 1) {
    engine.advanceTutorial(TUTORIAL_STEPS.length);
  }
  assert.equal(engine.state.modal, "bossIntro");
  assert.equal(engine.dismissBossIntro(), true);
  assert.equal(engine.state.modal, null);
});

test("every boss opens an ability modal before combat", () => {
  const bosses = SCENES.filter((scene) => scene.type === "battle" && scene.enemy.boss);
  for (const scene of bosses) {
    const engine = atScene(scene.id, { dismissModals: false });
    if (engine.state.modal === "tutorial") {
      while (engine.state.modal === "tutorial") engine.advanceTutorial(TUTORIAL_STEPS.length);
    }
    assert.equal(engine.state.modal, "bossIntro", scene.id);
    const before = engine.state.battle.remaining;
    assert.equal(engine.tickTimer(1), null);
    assert.equal(engine.state.battle.remaining, before);
  }
});

test("Raika starts a five-second Tempest Trial at four HP after every answer", () => {
  const engine = atScene("raika");
  engine.state.battle.enemyHp = 5;
  engine.state.battle.shield = 0;
  const result = answerCorrect(engine);
  assert.equal(engine.state.battle.enemyHp, 4);
  assert.equal(result.quickTrialQueued, true);
  engine.continueBattle();
  assert.equal(engine.state.modal, "quickTrial");
  assert.equal(engine.state.quickTrial.remaining, 5);
  const hearts = engine.state.hearts;
  const wrong = engine.state.quickTrial.options.find((option) => option !== engine.state.quickTrial.answer);
  const trialResult = engine.resolveQuickTrial(wrong);
  assert.equal(trialResult.damage, 2);
  assert.equal(engine.state.hearts, hearts - 2);
  assert.equal(engine.state.modal, null);

  answerCorrect(engine);
  engine.continueBattle();
  assert.equal(engine.state.modal, "quickTrial");
  const correctResult = engine.resolveQuickTrial(engine.state.quickTrial.answer);
  assert.equal(correctResult.damage, 0);
});

test("final emergency shop appears immediately before Veyron", () => {
  const shopIndex = SCENES.findIndex((scene) => scene.id === "shop-final");
  assert.ok(shopIndex > 0);
  assert.equal(SCENES[shopIndex - 1].id, "veyron-confrontation");
  assert.equal(SCENES[shopIndex + 1].id, "veyron");
});

test("name escaping and tokens remain safe", () => {
  const named = new GameEngine();
  named.startGame();
  assert.equal(named.setName("  <Nira & Team>  ").name, "<Nira & Team>");
  assert.equal(replaceTokens("สวัสดี {playerName}", named.state.playerName), "สวัสดี &lt;Nira &amp; Team&gt;");
  assert.equal(escapeText("\"OH\""), "&quot;OH&quot;");
});

test("a perfect normal route reaches the happy-ending summary", () => {
  const engine = new GameEngine();
  engine.startGame(1000);

  for (let step = 0; step < 2500 && engine.state.screen === "game"; step += 1) {
    const scene = engine.scene;
    if (engine.state.modal === "tutorial") {
      engine.advanceTutorial(TUTORIAL_STEPS.length);
      continue;
    }
    if (engine.state.modal === "bossIntro") {
      engine.dismissBossIntro();
      continue;
    }
    if (engine.state.modal === "quickTrial") {
      engine.resolveQuickTrial(engine.state.quickTrial.answer);
      continue;
    }
    if (engine.state.modal === "name") {
      engine.setName("Nira");
      continue;
    }
    if (scene.type === "event") {
      const option = scene.options.find((item) => item.correct) || scene.options[0];
      if (!engine.state.eventResults[scene.id]) engine.resolveEvent(option.id);
      engine.nextScene();
      continue;
    }
    if (["dialogue", "lesson"].includes(scene.type)) {
      if (scene.choices && !engine.state.choice && engine.state.dialogueIndex >= scene.messages.length) {
        engine.chooseStory(0);
      }
      engine.revealDialogue();
      continue;
    }
    if (scene.type === "battle") {
      answerCorrect(engine);
      engine.continueBattle();
      continue;
    }
    if (scene.type === "shop") {
      if (scene.id === "shop-two" && engine.state.coins >= ITEMS.weapon1.price) engine.buyItem("weapon1");
      if (scene.id === "shop-three" && engine.state.coins >= ITEMS.armor1.price) engine.buyItem("armor1");
      if (scene.id === "shop-four" && engine.state.coins >= ITEMS.weapon2.price) engine.buyItem("weapon2");
      engine.nextScene();
    }
  }

  assert.equal(engine.state.screen, "summary");
  assert.equal(engine.state.playerName, "Nira");
  assert.ok(engine.state.score.correct > 60);
  assert.equal(engine.state.flags.mischief, 0);
});
