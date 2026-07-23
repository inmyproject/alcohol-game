import { COMPOUNDS, COMPOUND_MAP, ITEMS, SCENES } from "./game-data.js";

export const MAX_HEARTS = 5;

const CONSUMABLE_KEYS = Object.entries(ITEMS)
  .filter(([, item]) => !item.equipment)
  .map(([key]) => key);

export function createInitialState() {
  return {
    screen: "home",
    sceneIndex: 0,
    playerName: "",
    hearts: MAX_HEARTS,
    coins: 0,
    inventory: Object.fromEntries(CONSUMABLE_KEYS.map((key) => [key, 0])),
    equipment: { weaponLevel: 0, armorLevel: 0, chrono: false },
    buffs: { guard: false, double: false, archiveWard: false },
    statuses: { timePenalty: 0, damageBoost: 0 },
    shopPurchases: {},
    eventResults: {},
    flags: { mischief: 0 },
    questionDecks: {},
    lastQuestionId: "",
    battleQuestionSerial: 0,
    arcCheckpoint: null,
    dialogueIndex: 1,
    choice: null,
    choiceResponse: "",
    battle: null,
    feedback: null,
    modal: null,
    tutorialIndex: 0,
    tutorialSeen: false,
    quickTrial: null,
    quickFeedback: null,
    score: {
      correct: 0,
      attempted: 0,
      timeouts: 0,
      damageTaken: 0,
      eventsCorrect: 0,
      bossesDefeated: 0,
      startedAt: 0,
      finishedAt: 0,
    },
  };
}

export class GameEngine {
  constructor(state = createInitialState()) {
    this.state = state;
  }

  get scene() {
    return SCENES[this.state.sceneIndex];
  }

  startGame(now = Date.now()) {
    this.state = createInitialState();
    this.state.screen = "game";
    this.state.score.startedAt = now;
    this.enterScene();
    return this.state;
  }

  goHome() {
    this.state.screen = "home";
    this.state.modal = null;
    this.state.battle = null;
  }

  setName(rawName) {
    const name = String(rawName || "").trim().slice(0, 20);
    if (!name) return { ok: false, message: "กรุณาใส่ชื่อเล่นก่อนเริ่มภารกิจ" };
    this.state.playerName = name;
    this.state.modal = null;
    this.nextScene();
    return { ok: true, name };
  }

  enterScene() {
    const scene = this.scene;
    this.state.dialogueIndex = 1;
    this.state.choice = null;
    this.state.choiceResponse = "";
    this.state.feedback = null;
    this.state.battle = null;
    this.state.quickTrial = null;
    this.state.quickFeedback = null;
    this.state.statuses = { timePenalty: 0, damageBoost: 0 };

    if (scene?.intro && this.state.arcCheckpoint?.arc !== scene.arc) {
      this.saveArcCheckpoint(scene.arc);
    }
    if (scene?.type === "battle") {
      this.startBattle(scene);
      if (scene.tutorial && !this.state.tutorialSeen) {
        this.state.modal = "tutorial";
        this.state.tutorialIndex = 0;
      } else if (scene.enemy.boss) {
        this.state.modal = "bossIntro";
      }
    }
  }

  saveArcCheckpoint(arc) {
    const snapshot = {
      arc,
      sceneIndex: this.state.sceneIndex,
      playerName: this.state.playerName,
      coins: this.state.coins,
      inventory: clone(this.state.inventory),
      equipment: clone(this.state.equipment),
      buffs: clone(this.state.buffs),
      shopPurchases: clone(this.state.shopPurchases),
      eventResults: clone(this.state.eventResults),
      flags: clone(this.state.flags),
      questionDecks: clone(this.state.questionDecks),
      lastQuestionId: this.state.lastQuestionId,
      battleQuestionSerial: this.state.battleQuestionSerial,
      tutorialSeen: this.state.tutorialSeen,
      score: clone(this.state.score),
    };
    this.state.arcCheckpoint = snapshot;
  }

  retryArc() {
    const checkpoint = this.state.arcCheckpoint;
    if (!checkpoint) return this.startGame();
    const restored = createInitialState();
    restored.screen = "game";
    restored.sceneIndex = checkpoint.sceneIndex;
    restored.playerName = checkpoint.playerName;
    restored.coins = checkpoint.coins;
    restored.inventory = clone(checkpoint.inventory);
    restored.equipment = clone(checkpoint.equipment);
    restored.buffs = clone(checkpoint.buffs);
    restored.shopPurchases = clone(checkpoint.shopPurchases);
    restored.eventResults = clone(checkpoint.eventResults);
    restored.flags = clone(checkpoint.flags);
    restored.questionDecks = clone(checkpoint.questionDecks);
    restored.lastQuestionId = checkpoint.lastQuestionId;
    restored.battleQuestionSerial = checkpoint.battleQuestionSerial || 0;
    restored.tutorialSeen = checkpoint.tutorialSeen;
    restored.score = clone(checkpoint.score);
    restored.arcCheckpoint = clone(checkpoint);
    this.state = restored;
    this.enterScene();
    return this.state;
  }

  nextScene(now = Date.now()) {
    let nextIndex = this.state.sceneIndex + 1;
    while (nextIndex < SCENES.length && !this.sceneAvailable(SCENES[nextIndex])) nextIndex += 1;
    if (nextIndex >= SCENES.length) {
      this.state.screen = "summary";
      this.state.score.finishedAt = now;
      return;
    }
    this.state.sceneIndex = nextIndex;
    this.enterScene();
  }

  sceneAvailable(scene) {
    if (!scene?.condition) return true;
    const value = Number(this.state.flags[scene.condition.flag] || 0);
    return value >= Number(scene.condition.min || 1);
  }

  revealDialogue() {
    const scene = this.scene;
    if (!scene || !["dialogue", "lesson"].includes(scene.type)) return {};
    if (this.state.dialogueIndex < scene.messages.length) {
      this.state.dialogueIndex += 1;
      return { revealed: true };
    }
    if (scene.choices && !this.state.choice) return { needsChoice: true };
    if (scene.askName && !this.state.playerName) {
      this.state.modal = "name";
      return { askName: true };
    }
    if (scene.ending) {
      this.state.screen = "summary";
      this.state.score.finishedAt = Date.now();
      return { ending: true };
    }
    this.nextScene();
    return { advanced: true };
  }

  chooseStory(index) {
    const choice = this.scene?.choices?.[index];
    if (!choice) return false;
    this.state.choice = choice.label;
    this.state.choiceResponse = choice.response;
    return true;
  }

  resolveEvent(optionId) {
    const scene = this.scene;
    if (scene?.type !== "event") return { ok: false, message: "ไม่ใช่ฉาก event" };
    if (this.state.eventResults[scene.id]) return { ok: false, message: "ตอบ event นี้แล้ว" };
    const option = scene.options.find((item) => item.id === optionId);
    if (!option) return { ok: false, message: "ไม่พบตัวเลือก" };

    const result = {
      optionId,
      label: option.label,
      response: option.response,
      correct: Boolean(option.correct),
      rewardText: "",
    };
    if (option.correct) this.state.score.eventsCorrect += 1;
    if (option.mischief) this.state.flags.mischief += option.mischief;
    if (option.reward) result.rewardText = this.grantReward(option.reward);
    this.state.eventResults[scene.id] = result;
    return { ok: true, ...result };
  }

  grantReward(reward) {
    const messages = [];
    if (reward.coins) {
      this.state.coins += reward.coins;
      messages.push(`+${reward.coins} เหรียญ`);
    }
    if (reward.item && reward.amount) {
      this.state.inventory[reward.item] = (this.state.inventory[reward.item] || 0) + reward.amount;
      messages.push(`${ITEMS[reward.item]?.name || reward.item} x${reward.amount}`);
    }
    if (reward.buff) {
      this.state.buffs[reward.buff] = true;
      messages.push(reward.buff === "archiveWard" ? "Archive Ward" : reward.buff);
    }
    return messages.join(" • ");
  }

  startBattle(scene = this.scene) {
    const chronoBonus = this.state.equipment.chrono ? 3 : 0;
    this.state.battle = {
      sceneId: scene.id,
      enemyHp: scene.enemy.hp,
      enemyMaxHp: scene.enemy.hp,
      shield: scene.enemy.shield || 0,
      shieldMax: scene.enemy.shield || 0,
      phaseIndex: 0,
      timerBase: (scene.timer || 0) + chronoBonus,
      questionCursor: 0,
      question: null,
      removed: [],
      lens: false,
      remaining: 0,
      locked: false,
      won: false,
      wrongCount: 0,
      correctHits: 0,
      combo: 0,
      comboRequired: scene.enemy.comboRequired || 1,
      healOnWrong: 0,
      playerBarrier: this.state.equipment.armorLevel >= 2 ? 1 : 0,
      clearRewardGranted: false,
      pendingQuickTrial: false,
    };
    this.loadQuestion();
  }

  loadQuestion({ reroll = false } = {}) {
    const scene = this.scene;
    const battle = this.state.battle;
    if (!scene || !battle) return null;

    if (scene.training) {
      const index = Math.min(battle.questionCursor, scene.trainingQuestions.length - 1);
      const source = scene.trainingQuestions[index];
      const compound = COMPOUND_MAP[source.imageId];
      battle.question = {
        ...source,
        presentation: source.presentation || "skeletal",
        image: compound?.image,
        condensed: compound?.condensed,
        options: rotate(source.options, this.state.score.attempted),
      };
    } else {
      const answerId = this.drawQuestion(scene.fullNamePool);
      const compound = COMPOUND_MAP[answerId];
      const presentation = this.state.battleQuestionSerial % 5 === 2
        ? "condensed"
        : "skeletal";
      this.state.battleQuestionSerial += 1;
      battle.question = {
        id: `${scene.id}-${answerId}-${battle.questionCursor}`,
        kind: "fullIupacName",
        imageId: answerId,
        presentation,
        image: compound.image,
        condensed: compound.condensed,
        answer: compound.name,
        options: buildNameOptions(compound, this.state.score.attempted),
      };
    }

    battle.removed = [];
    battle.lens = false;
    const penalty = this.state.statuses.timePenalty;
    battle.remaining = Math.max(1, battle.timerBase - penalty);
    battle.appliedTimePenalty = penalty;
    this.state.statuses.timePenalty = 0;
    battle.locked = false;
    if (!reroll) this.state.feedback = null;
    return battle.question;
  }

  drawQuestion(pool) {
    const key = `arc${this.scene.arc}`;
    let deck = this.state.questionDecks[key] || [];
    if (!deck.length) {
      const offset = (this.state.score.attempted + this.state.sceneIndex) % pool.length;
      deck = rotate(pool, offset);
      if (deck[0] === this.state.lastQuestionId && deck.length > 1) deck = rotate(deck, 1);
    }
    const answerId = deck.shift();
    this.state.questionDecks[key] = deck;
    this.state.lastQuestionId = answerId;
    return answerId;
  }

  answer(value) {
    const scene = this.scene;
    const battle = this.state.battle;
    if (!scene || !battle || this.state.modal || battle.locked || battle.won) return { ignored: true };
    if (battle.removed.includes(value)) return { ignored: true };

    const correct = value === battle.question.answer;
    this.state.score.attempted += 1;
    battle.locked = true;

    this.state.quickFeedback = null;
    let result;
    if (correct) {
      result = this.handleCorrectAnswer(scene, battle);
    } else if (scene.training || scene.retryOnWrong) {
      this.state.feedback = {
        type: "wrong",
        text: scene.training
          ? "ยังไม่ถูก ลองตรวจตามขั้นตอนของผู้สอนอีกครั้ง"
          : "ยังไม่ใช่ชื่อเต็มที่ถูกต้อง ลองตรวจโครงสร้างเดิมอีกครั้ง",
        damage: 0,
      };
      result = { correct: false, retry: true, damage: 0 };
    } else {
      result = this.handleWrongAnswer(scene, battle, "ผิด");
    }
    if (!result.retry && !result.gameover && !battle.won) {
      result.quickTrialQueued = this.queueQuickTrial(scene, battle);
    }
    return result;
  }

  handleCorrectAnswer(scene, battle) {
    this.state.score.correct += 1;
    const multiplier = this.state.buffs.double ? 2 : 1;
    const reward = scene.reward * multiplier;
    this.state.coins += reward;
    this.state.buffs.double = false;
    this.state.statuses.damageBoost = 0;
    battle.combo += 1;
    battle.correctHits += 1;

    const attackPower = Math.max(1, 1 + this.state.equipment.weaponLevel - (scene.enemy.armor || 0));
    let attack = 0;
    let shieldDamage = 0;
    let note = "";
    if (battle.shield > 0) {
      shieldDamage = Math.min(battle.shield, attackPower);
      battle.shield = Math.max(0, battle.shield - attackPower);
      note = `shield -${shieldDamage} เหลือ ${battle.shield}`;
    } else if (battle.combo < battle.comboRequired) {
      note = `Combo ${battle.combo}/${battle.comboRequired}`;
    } else if (scene.enemy.parryEvery && battle.correctHits % scene.enemy.parryEvery === 0) {
      note = "ศัตรู Parry การโจมตีครั้งนี้";
      battle.combo = 0;
    } else {
      attack = attackPower;
      battle.enemyHp = Math.max(0, battle.enemyHp - attack);
      battle.combo = 0;
    }

    battle.won = battle.enemyHp === 0;
    const phaseChanged = !battle.won && this.applyPendingPhases(scene, battle);
    this.state.feedback = {
      type: "correct",
      text: scene.training
        ? `ถูกต้อง ${battle.question.explanation}`
        : `ถูกต้อง +${reward} เหรียญ${attack ? ` • ${attack} ดาเมจ` : ` • ${note}`}${phaseChanged ? " • เปลี่ยน Phase" : ""}`,
      reward,
      attack,
      shieldDamage,
    };
    battle.questionCursor += 1;
    return { correct: true, reward, attack, shieldDamage, won: battle.won, phaseChanged };
  }

  handleWrongAnswer(scene, battle, prefix) {
    battle.combo = 0;
    battle.wrongCount += 1;
    let healed = 0;
    const healAmount = battle.healOnWrong
      || (scene.enemy.healEveryWrong && battle.wrongCount % scene.enemy.healEveryWrong === 0 ? 1 : 0);
    if (healAmount) {
      const before = battle.enemyHp;
      battle.enemyHp = Math.min(battle.enemyMaxHp, battle.enemyHp + healAmount);
      healed = battle.enemyHp - before;
    }

    const boostedDamage = scene.enemy.damage + this.state.statuses.damageBoost;
    const damage = this.applyDamage(boostedDamage);
    if (scene.enemy.wrongDamageBoost) {
      this.state.statuses.damageBoost = Math.min(
        scene.enemy.wrongDamageBoost,
        this.state.statuses.damageBoost + scene.enemy.wrongDamageBoost,
      );
    }
    if (scene.enemy.timePenalty) {
      this.state.statuses.timePenalty = Math.max(this.state.statuses.timePenalty, scene.enemy.timePenalty);
    }
    const blocked = damage === 0;
    this.state.feedback = {
      type: "wrong",
      text: `${prefix}${blocked ? " • ป้องกันดาเมจไว้" : ` -${damage} HP`}${healed ? ` • ศัตรูฟื้น ${healed} HP` : ""}`,
      damage,
      healed,
    };
    battle.questionCursor += 1;
    if (this.state.hearts <= 0) {
      this.state.screen = "gameover";
      return { correct: false, damage, healed, gameover: true };
    }
    return { correct: false, damage, healed };
  }

  timeout() {
    const battle = this.state.battle;
    const scene = this.scene;
    if (!battle || battle.locked || !battle.timerBase) return { ignored: true };
    this.state.score.attempted += 1;
    this.state.score.timeouts += 1;
    battle.locked = true;
    return { timeout: true, ...this.handleWrongAnswer(scene, battle, "หมดเวลา") };
  }

  applyDamage(baseDamage) {
    let damage = Math.max(0, baseDamage - (this.state.equipment.armorLevel >= 1 ? 1 : 0));
    if (this.state.buffs.archiveWard && this.scene?.id === "veyron") {
      this.state.buffs.archiveWard = false;
      damage = 0;
    } else if (this.state.buffs.guard) {
      this.state.buffs.guard = false;
      damage = 0;
    } else if (this.state.battle?.playerBarrier > 0) {
      this.state.battle.playerBarrier -= 1;
      damage = Math.max(0, damage - 1);
    }
    this.state.hearts = Math.max(0, this.state.hearts - damage);
    this.state.score.damageTaken += damage;
    return damage;
  }

  applyPendingPhases(scene, battle) {
    const phases = scene.enemy.phases || [];
    let changed = false;
    while (battle.phaseIndex < phases.length) {
      const phase = phases[battle.phaseIndex];
      if (battle.enemyHp > phase.threshold) break;
      battle.phaseIndex += 1;
      if (phase.timer) battle.timerBase = phase.timer + (this.state.equipment.chrono ? 3 : 0);
      if (phase.shield) {
        battle.shield += phase.shield;
        battle.shieldMax = Math.max(battle.shieldMax, battle.shield);
      }
      if (phase.comboRequired) battle.comboRequired = phase.comboRequired;
      if (phase.healOnWrong) battle.healOnWrong = phase.healOnWrong;
      changed = true;
    }
    return changed;
  }

  continueBattle() {
    const battle = this.state.battle;
    if (!battle) return;
    this.state.feedback = null;
    if (battle.won) {
      if (!battle.clearRewardGranted && this.scene.clearReward) {
        this.grantReward(this.scene.clearReward);
        battle.clearRewardGranted = true;
      }
      if (this.scene.enemy.boss) this.state.score.bossesDefeated += 1;
      this.nextScene();
      return;
    }
    if (this.scene.training && battle.questionCursor >= this.scene.trainingQuestions.length) {
      this.nextScene();
      return;
    }
    if (battle.pendingQuickTrial) {
      this.startQuickTrial();
      return;
    }
    this.loadQuestion();
  }

  queueQuickTrial(scene, battle) {
    const config = scene.enemy.quickTrial;
    if (!config || battle.enemyHp > config.threshold) return false;
    battle.pendingQuickTrial = true;
    return true;
  }

  startQuickTrial() {
    const battle = this.state.battle;
    const config = this.scene?.enemy.quickTrial;
    if (!battle?.pendingQuickTrial || !config) return false;
    battle.pendingQuickTrial = false;
    const index = battle.questionCursor % config.questions.length;
    const question = config.questions[index];
    this.state.quickTrial = {
      ...question,
      options: rotate(question.options, battle.questionCursor),
      remaining: config.timer,
      timerBase: config.timer,
      damage: config.damage,
      locked: false,
    };
    this.state.feedback = null;
    this.state.modal = "quickTrial";
    return true;
  }

  resolveQuickTrial(value, { timeout = false } = {}) {
    const trial = this.state.quickTrial;
    if (!trial || trial.locked) return { ignored: true };
    trial.locked = true;
    const correct = !timeout && value === trial.answer;
    let damage = 0;
    if (!correct) damage = this.applyDamage(trial.damage);
    this.state.modal = null;
    this.state.quickTrial = null;
    if (this.state.hearts <= 0) {
      this.state.screen = "gameover";
      return { correct: false, timeout, damage, gameover: true };
    }
    this.loadQuestion();
    this.state.quickFeedback = {
      type: correct ? "correct" : "wrong",
      text: correct ? "ผ่าน Tempest Trial" : `${timeout ? "หมดเวลา" : "ตอบผิด"} -${damage} HP`,
    };
    return { correct, timeout, damage };
  }

  tickQuickTrial(seconds = 1) {
    const trial = this.state.quickTrial;
    if (!trial || this.state.modal !== "quickTrial" || trial.locked || documentIsHidden()) return null;
    trial.remaining = Math.max(0, trial.remaining - seconds);
    if (trial.remaining === 0) return this.resolveQuickTrial(null, { timeout: true });
    return { remaining: trial.remaining };
  }

  clearTrainingRetry() {
    if ((!this.scene?.training && !this.scene?.retryOnWrong) || !this.state.battle) return;
    this.state.feedback = null;
    this.state.battle.locked = false;
  }

  tickTimer(seconds = 1) {
    const battle = this.state.battle;
    if (!battle || !battle.timerBase || battle.locked || this.state.modal || documentIsHidden()) return null;
    battle.remaining = Math.max(0, battle.remaining - seconds);
    if (battle.remaining === 0) return this.timeout();
    return { remaining: battle.remaining };
  }

  useItem(key) {
    if (!(key in this.state.inventory) || this.state.inventory[key] <= 0) {
      return { ok: false, message: "ยังไม่มีไอเทมนี้" };
    }
    const battle = this.state.battle;
    const scene = this.scene;

    if (key === "food") {
      if (this.state.hearts >= MAX_HEARTS) return { ok: false, message: "หัวใจเต็มแล้ว" };
      this.state.inventory.food -= 1;
      this.state.hearts += 1;
      return { ok: true, message: "ฟื้นหัวใจ 1 ดวง" };
    }
    if (key === "guard") {
      if (this.state.buffs.guard) return { ok: false, message: "เครื่องรางพร้อมทำงานอยู่แล้ว" };
      this.state.inventory.guard -= 1;
      this.state.buffs.guard = true;
      return { ok: true, message: "ดาเมจครั้งถัดไปจะถูกป้องกัน" };
    }
    if (!battle || battle.locked) return { ok: false, message: "ใช้ไอเทมนี้ระหว่างโจทย์" };
    if (battle.shield > 0 && scene.enemy.sealItems.includes(key)) {
      return { ok: false, message: "Null Field ปิดไอเทมนี้จนกว่า shield จะแตก" };
    }

    if (key === "hint") {
      const wrong = battle.question.options.find(
        (option) => option !== battle.question.answer && !battle.removed.includes(option),
      );
      if (!wrong) return { ok: false, message: "ไม่มีช้อยส์ให้ตัดแล้ว" };
      this.state.inventory.hint -= 1;
      battle.removed.push(wrong);
      return { ok: true, message: "ตัดชื่อผิดออก 1 ข้อแล้ว" };
    }
    if (key === "lens") {
      if (battle.lens) return { ok: false, message: "เลนส์กำลังทำงาน" };
      this.state.inventory.lens -= 1;
      battle.lens = true;
      return { ok: true, message: "เลนส์แสดงกฎที่ควรตรวจแล้ว" };
    }
    if (key === "double") {
      if (this.state.buffs.double) return { ok: false, message: "Double Coin พร้อมทำงานอยู่แล้ว" };
      this.state.inventory.double -= 1;
      this.state.buffs.double = true;
      return { ok: true, message: "คำตอบถูกครั้งถัดไปได้รับเหรียญ x2" };
    }
    if (key === "time") {
      if (!battle.timerBase) return { ok: false, message: "ด่านนี้ไม่มีตัวจับเวลา" };
      this.state.inventory.time -= 1;
      battle.remaining += 8;
      return { ok: true, message: "เพิ่มเวลา 8 วินาที" };
    }
    if (key === "cleanse") {
      this.state.inventory.cleanse -= 1;
      if (battle.appliedTimePenalty) {
        battle.remaining += battle.appliedTimePenalty;
        battle.appliedTimePenalty = 0;
      }
      this.state.statuses = { timePenalty: 0, damageBoost: 0 };
      return { ok: true, message: "ล้าง Shock และดาเมจสะสมแล้ว" };
    }
    if (key === "reset") {
      this.state.inventory.reset -= 1;
      battle.questionCursor += 1;
      this.loadQuestion({ reroll: true });
      return { ok: true, message: "เปลี่ยนเป็นโครงสร้างใหม่แล้ว" };
    }
    return { ok: false, message: "ไอเทมนี้ใช้ไม่ได้" };
  }

  buyItem(key) {
    const item = ITEMS[key];
    const scene = this.scene;
    if (!item || scene?.type !== "shop") return { ok: false, message: "ซื้อได้เฉพาะในร้านค้า" };
    if (item.unlockArc && scene.arc < item.unlockArc) return { ok: false, message: `ปลดล็อกที่ Shop ${item.unlockArc}` };
    if (item.requires && !this.ownsEquipment(item.requires)) return { ok: false, message: `ต้องมี ${ITEMS[item.requires].name} ก่อน` };
    if (item.equipment && this.ownsEquipment(key)) return { ok: false, message: "มีอุปกรณ์ระดับนี้แล้ว" };

    const purchases = this.state.shopPurchases[scene.id] || {};
    const bought = purchases[key] || 0;
    if (bought >= item.stock) return { ok: false, message: "สินค้าชนิดนี้หมดสำหรับร้านรอบนี้" };
    if (this.state.coins < item.price) return { ok: false, message: "เหรียญไม่พอ" };

    this.state.coins -= item.price;
    purchases[key] = bought + 1;
    this.state.shopPurchases[scene.id] = purchases;
    if (item.equipment) {
      if (item.slot === "weapon") this.state.equipment.weaponLevel = item.level;
      if (item.slot === "armor") this.state.equipment.armorLevel = item.level;
      if (item.slot === "chrono") this.state.equipment.chrono = true;
    } else {
      this.state.inventory[key] += 1;
    }
    return { ok: true, message: `ซื้อ ${item.name} แล้ว` };
  }

  ownsEquipment(key) {
    const item = ITEMS[key];
    if (!item?.equipment) return false;
    if (item.slot === "weapon") return this.state.equipment.weaponLevel >= item.level;
    if (item.slot === "armor") return this.state.equipment.armorLevel >= item.level;
    if (item.slot === "chrono") return this.state.equipment.chrono;
    return false;
  }

  shopStock(key) {
    const item = ITEMS[key];
    const bought = this.state.shopPurchases[this.scene?.id]?.[key] || 0;
    return Math.max(0, (item?.stock || 0) - bought);
  }

  openModal(name) {
    this.state.modal = name;
  }

  closeModal() {
    if (["name", "tutorial", "bossIntro", "quickTrial"].includes(this.state.modal)) return false;
    this.state.modal = null;
    return true;
  }

  advanceTutorial(total) {
    if (this.state.tutorialIndex < total - 1) {
      this.state.tutorialIndex += 1;
      return false;
    }
    this.state.tutorialSeen = true;
    this.state.modal = this.scene?.enemy?.boss ? "bossIntro" : null;
    return true;
  }

  dismissBossIntro() {
    if (this.state.modal !== "bossIntro") return false;
    this.state.modal = null;
    return true;
  }

  progress() {
    return Math.round((this.state.sceneIndex / Math.max(1, SCENES.length - 1)) * 100);
  }
}

export function replaceTokens(value, playerName) {
  return String(value || "").replaceAll("{playerName}", escapeText(playerName || "Apprentice"));
}

export function escapeText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function buildNameOptions(answer, offset) {
  const generated = generateDistractors(answer.name);
  const similar = COMPOUNDS
    .filter((item) => item.id !== answer.id)
    .map((item) => ({
      name: item.name,
      score:
        (item.formula === answer.formula ? 6 : 0)
        + (item.tag === answer.tag ? 4 : 0)
        + (item.carbons === answer.carbons ? 3 : 0)
        + (item.ohPosition === answer.ohPosition ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .map((item) => item.name);
  return rotate(unique([answer.name, ...generated, ...similar]).slice(0, 4), offset + answer.cid);
}

function generateDistractors(name) {
  const values = [];
  const ohMatch = name.match(/-(\d+)-ol$/);
  if (ohMatch) {
    const value = Number(ohMatch[1]);
    values.push(name.replace(/-(\d+)-ol$/, `-${Math.max(1, value + 1)}-ol`));
    if (value > 1) values.push(name.replace(/-(\d+)-ol$/, `-${value - 1}-ol`));
  }
  if (/^\d/.test(name)) {
    values.push(name.replace(/^(\d+)/, (match) => String(Number(match) + 1)));
  }
  if (name.includes("dimethyl")) values.push(name.replace("dimethyl", "methyl"));
  else if (name.includes("methyl")) values.push(name.replace("methyl", "ethyl"));
  if (name.includes("ethyl")) values.push(name.replace("ethyl", "methyl"));

  const parents = ["propan", "butan", "pentan", "hexan", "heptan", "octan", "nonan"];
  const parentIndex = parents.findIndex((parent) => name.includes(parent));
  if (parentIndex >= 0) {
    const replacement = parents[Math.min(parents.length - 1, parentIndex + 1)];
    values.push(name.replace(parents[parentIndex], replacement));
  }
  return unique(values.filter((value) => value !== name));
}

function rotate(values, offset) {
  const items = [...values];
  if (!items.length) return items;
  const amount = Math.abs(Number(offset) || 0) % items.length;
  return [...items.slice(amount), ...items.slice(0, amount)];
}

function unique(values) {
  return [...new Set(values)];
}

function clone(value) {
  return typeof structuredClone === "function"
    ? structuredClone(value)
    : JSON.parse(JSON.stringify(value));
}

function documentIsHidden() {
  return typeof document !== "undefined" && document.hidden;
}
