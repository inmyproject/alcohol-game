import {
  COMPOUNDS,
  COMPOUND_MAP,
  CONCEPT_EXAMPLES,
  ITEMS,
  SCENE_ART,
  SCENES,
  TUTORIAL_STEPS,
} from "./game-data.js";
import { GameEngine, escapeText, replaceTokens } from "./game-engine.js";

const app = document.querySelector("#app");
const modalRoot = document.querySelector("#modal-root");
const engine = new GameEngine();
let transitionTimer = 0;
let toastMessage = "";
let timerLoop = 0;

const ICONS = {
  heart: "♥",
  coin: "●",
  backpack: "▣",
  sparkles: "✦",
  cookie: "◉",
  shield: "◆",
  search: "⌕",
  coins: "◎",
  sword: "†",
  "shield-check": "◇",
  swords: "⚔",
  close: "×",
  expand: "⛶",
  clock: "◷",
  check: "✓",
  retry: "↻",
  cleanse: "◈",
};

function render({ preservePlayScroll = false } = {}) {
  clearTimeout(transitionTimer);
  const previousPane = preservePlayScroll
    ? document.querySelector("#play-pane")
    : null;
  const previousScrollTop = previousPane?.scrollTop ?? null;
  document.body.dataset.screen = engine.state.screen;

  if (engine.state.screen === "home") renderHome();
  else if (engine.state.screen === "game") renderGame({ previousScrollTop });
  else if (engine.state.screen === "gameover") renderGameOver();
  else renderSummary();

  renderModal();
  bindModalFocus();
  updateTimerLoop();
}

function renderHome() {
  app.innerHTML = `
    <main class="home-screen" style="--home-scene:url('${SCENE_ART.home}')">
      <div class="home-scene-scrim"></div>
      <div class="home-inner">
        <img class="school-logo" src="assets/branding/saard-logo.png" alt="โลโก้โรงเรียนสตรีอ่างทอง" />
        <div class="title-lockup">
          <p class="eyebrow">IUPAC Naming Quest</p>
          <h1>Alcohol IUPAC<br />Adventure</h1>
          <p class="home-subtitle">Five arcs. One Name Archive.</p>
        </div>
        <nav class="home-menu" aria-label="เมนูหลัก">
          <button class="menu-button menu-button-primary" data-action="start">
            <span>${ICONS.swords}</span><strong>เริ่มเกม</strong>
          </button>
          <button class="menu-button" data-modal="how">
            <span>?</span><strong>วิธีเล่น</strong>
          </button>
          <button class="menu-button" data-modal="data">
            <span>${ICONS.search}</span><strong>คลัง PubChem</strong>
          </button>
          <button class="menu-button" data-modal="credits">
            <span>${ICONS.sparkles}</span><strong>เครดิต</strong>
          </button>
        </nav>
      </div>
    </main>
  `;
}

function renderGame({ previousScrollTop = null } = {}) {
  const scene = engine.scene;
  const art = SCENE_ART[scene.art];
  app.innerHTML = `
    <main class="game-shell ${scene.type === "battle" ? "is-battle" : ""}">
      <section class="scene-pane" style="--scene:url('${art}')">
        <div class="scene-scrim"></div>
        <div class="scene-meta">
          <span>ARC ${scene.arc}</span>
          <strong>${escapeText(scene.title)}</strong>
        </div>
        ${renderEnemyHud(scene)}
      </section>
      <section class="play-pane" id="play-pane">
        ${renderSceneContent(scene)}
      </section>
      ${renderStatusBar()}
    </main>
  `;
  requestAnimationFrame(() => {
    const pane = document.querySelector("#play-pane");
    if (!pane || scene.type === "battle") return;
    pane.scrollTop = previousScrollTop === null
      ? pane.scrollHeight
      : previousScrollTop;
  });
}

function renderSceneContent(scene) {
  if (scene.type === "battle") return renderBattle(scene);
  if (scene.type === "shop") return renderShop(scene);
  if (scene.type === "event") return renderEvent(scene);
  return renderNarrative(scene);
}

function renderEvent(scene) {
  const result = engine.state.eventResults[scene.id];
  const messages = scene.messages.map(renderMessage).join("");
  if (result) {
    return `
      <div class="chat-feed">
        ${messages}
        ${renderMessage({ side: "right", speaker: engine.state.playerName || "ผู้เล่น", text: result.label })}
        ${renderMessage({ side: "left", speaker: scene.messages.at(-1)?.speaker || "ผู้บรรยาย", text: result.response })}
        ${result.rewardText ? `
          <div class="event-reward">
            <span>${ICONS.sparkles}</span>
            <strong>ได้รับ ${escapeText(result.rewardText)}</strong>
          </div>
        ` : ""}
      </div>
      <div class="play-actions">
        <button class="primary-action" data-action="event-next">เดินทางต่อ <span>›</span></button>
      </div>
    `;
  }
  return `
    <div class="chat-feed">
      ${messages}
      <div class="event-prompt">
        <span>${ICONS.sparkles} Story Event</span>
        <strong>${escapeText(scene.prompt)}</strong>
      </div>
    </div>
    <div class="story-choices event-choices">
      ${scene.options.map((option) => `
        <button data-event-option="${escapeText(option.id)}">${escapeText(option.label)}</button>
      `).join("")}
    </div>
  `;
}

function renderNarrative(scene) {
  const state = engine.state;
  const visible = scene.messages.slice(0, state.dialogueIndex);
  const messages = visible.map(renderMessage).join("");
  const lessonFocus = scene.type === "lesson" && state.dialogueIndex >= scene.messages.length
    ? `
      <div class="narrator-card lesson-focus">
        <span class="focus-label">${ICONS.sparkles} สรุปขั้นตอน</span>
        ${scene.focus.map((item) => `<p>${ICONS.check} ${escapeText(item)}</p>`).join("")}
      </div>
    `
    : "";
  const choiceResult = state.choice
    ? `
      ${renderMessage({ side: "right", speaker: state.playerName || "ผู้เล่น", text: state.choice })}
      ${renderMessage({ side: "left", speaker: "Professor Mira", text: state.choiceResponse })}
    `
    : "";

  let actions = "";
  if (state.dialogueIndex < scene.messages.length) {
    actions = `<button class="primary-action" data-action="reveal">อ่านต่อ <span>›</span></button>`;
  } else if (scene.choices && !state.choice) {
    actions = `
      <div class="story-choices">
        ${scene.choices.map((choice, index) => `
          <button data-choice="${index}">${escapeText(choice.label)}</button>
        `).join("")}
      </div>
    `;
  } else {
    const label = scene.askName && !state.playerName
      ? "บอกชื่อของฉัน"
      : scene.ending
        ? "ดูผลการเดินทาง"
        : scene.type === "lesson"
          ? "เริ่มแบบฝึก"
          : "เดินทางต่อ";
    actions = `<button class="primary-action" data-action="reveal">${label} <span>›</span></button>`;
  }

  return `
    <div class="chat-feed" aria-live="polite">
      ${messages}
      ${lessonFocus}
      ${choiceResult}
    </div>
    <div class="play-actions">${actions}</div>
  `;
}

function renderMessage(message) {
  const speaker = message.speaker === "ผู้เล่น"
    ? engine.state.playerName || "Apprentice"
    : message.speaker;
  const name = replaceTokens(speaker, engine.state.playerName);
  const text = replaceTokens(message.text, engine.state.playerName);
  if (message.side === "center") {
    return `
      <div class="narrator-card chat-enter">
        <span>${name}</span>
        <p>${text}</p>
      </div>
    `;
  }
  return `
    <article class="chat-row chat-row-${message.side} chat-enter">
      <div class="chat-bubble">
        <span>${name}</span>
        <p>${text}</p>
      </div>
    </article>
  `;
}

function renderEnemyHud(scene) {
  if (scene.type !== "battle" || scene.training || !engine.state.battle) return "";
  const battle = engine.state.battle;
  const effectiveDamage = Math.max(0, scene.enemy.damage - (engine.state.equipment.armorLevel >= 1 ? 1 : 0));
  const hpPercent = Math.max(0, (battle.enemyHp / battle.enemyMaxHp) * 100);
  const shieldPercent = battle.shieldMax
    ? Math.max(0, (battle.shield / battle.shieldMax) * 100)
    : 0;
  return `
    <div class="enemy-hud ${scene.enemy.boss ? "boss-hud" : ""}">
      <div class="enemy-title-row">
        <strong>${escapeText(scene.enemy.name)}</strong>
        <span>HP ${battle.enemyHp}/${battle.enemyMaxHp}</span>
      </div>
      <div class="enemy-hp" aria-label="HP ศัตรู ${battle.enemyHp} จาก ${battle.enemyMaxHp}">
        <i style="width:${hpPercent}%"></i>
      </div>
      ${battle.shieldMax ? `
        <div class="enemy-shield" aria-label="Shield ศัตรู ${battle.shield} จาก ${battle.shieldMax}">
          <i style="width:${shieldPercent}%"></i>
        </div>
      ` : ""}
      <div class="enemy-tags">
        ${battle.shieldMax ? `<span>Shield ${battle.shield}/${battle.shieldMax}</span>` : ""}
        ${battle.phaseIndex ? `<span>Phase ${battle.phaseIndex + 1}</span>` : ""}
        <span>ดาเมจ ${scene.enemy.damage}${effectiveDamage !== scene.enemy.damage ? ` → ${effectiveDamage}` : ""}</span>
      </div>
      <small>${escapeText(scene.enemy.traitText || "ไม่มี trait พิเศษ")}</small>
    </div>
  `;
}

function renderBattle(scene) {
  const battle = engine.state.battle;
  const question = battle.question;
  const compound = COMPOUND_MAP[question.imageId];
  const rotatedStructure = scene.id === "jade-wisp" && battle.questionCursor % 2 === 1;
  const lens = battle.lens && compound
    ? `<div class="lens-result">${escapeText(lensHint(compound))}</div>`
    : "";
  const options = question.options.map((option) => {
    const removed = battle.removed.includes(option);
    return `
      <button
        class="answer-button ${removed ? "is-removed" : ""}"
        data-answer="${escapeText(option)}"
        ${removed || battle.locked ? "disabled" : ""}
      >${removed ? "ตัดตัวเลือกนี้แล้ว" : escapeText(option)}</button>
    `;
  }).join("");
  const structure = question.presentation === "condensed"
    ? `
      <div
        class="condensed-formula-scroll"
        role="img"
        aria-label="สูตรโครงสร้างแบบย่อ ${escapeText(question.condensed)}"
        tabindex="0"
      >
        <span class="condensed-formula">${formatChemicalFormula(question.condensed)}</span>
      </div>
    `
    : `<img class="${rotatedStructure ? "is-rotated" : ""}" src="${question.image}" alt="โครงสร้างสารสำหรับตั้งชื่อ" />`;

  return `
    <div class="battle-panel ${engine.state.feedback?.type ? "feedback-" + engine.state.feedback.type : ""}">
      ${scene.training ? `
        <div class="training-head">
          <span>บทฝึกของ Professor Mira</span>
          <strong>${escapeText(question.prompt)}</strong>
        </div>
      ` : ""}
      ${battle.timerBase ? `
        <div class="timer-row">
          <span>${ICONS.clock}</span>
          <div class="timer-track"><i id="timer-fill" style="width:${timerPercent(battle)}%"></i></div>
          <strong id="timer-value">${Math.ceil(battle.remaining)}</strong>
        </div>
      ` : ""}
      <div class="structure-stage ${question.presentation === "condensed" ? "is-condensed" : ""}">
        ${structure}
        <button class="icon-button expand-button" data-modal="structure" aria-label="ขยายรูปโครงสร้าง" title="ขยายรูป">
          ${ICONS.expand}
        </button>
      </div>
      ${lens}
      <div class="answer-grid">${options}</div>
      ${engine.state.quickFeedback ? `
        <div class="quick-feedback ${engine.state.quickFeedback.type}" role="status">
          ${escapeText(engine.state.quickFeedback.text)}
        </div>
      ` : ""}
      ${engine.state.feedback ? `
        <div class="battle-feedback ${engine.state.feedback.type}" role="status">
          <span>${engine.state.feedback.type === "correct" ? ICONS.check : ICONS.retry}</span>
          <strong>${escapeText(engine.state.feedback.text)}</strong>
        </div>
      ` : ""}
    </div>
  `;
}

function formatChemicalFormula(formula = "") {
  return escapeText(formula).replace(/(\d+)/g, "<sub>$1</sub>");
}

function lensHint(compound) {
  if (compound.tag === "multi") return "ตรวจจำนวนกิ่งซ้ำและ locant ทุกตัวก่อนเลือกชื่อ";
  if (compound.tag === "branch") return "ตรวจว่าโซ่หลักมี -OH และแยกกิ่งออกจากโซ่แล้ว";
  if (compound.tag === "position") return "ตรวจทิศนับที่ทำให้ -OH ได้เลขต่ำที่สุด";
  return "ตรวจหมู่ -OH และคำลงท้าย -ol";
}

function renderShop(scene) {
  const cards = Object.entries(ITEMS).map(([key, item]) => {
    const locked = item.unlockArc && scene.arc < item.unlockArc;
    const owned = item.equipment && engine.ownsEquipment(key);
    const missingRequirement = item.requires && !engine.ownsEquipment(item.requires);
    const stock = engine.shopStock(key);
    return `
      <article class="shop-item ${locked || missingRequirement ? "locked" : ""}">
        <div class="shop-icon">${ICONS[item.icon] || ICONS.sparkles}</div>
        <div class="shop-copy">
          <span>${escapeText(item.thai)}</span>
          <strong>${escapeText(item.name)}</strong>
          <p>${escapeText(item.description)}</p>
          <small>เหลือ ${stock}/${item.stock} ชิ้นในร้านนี้</small>
        </div>
        <button data-buy="${key}" ${locked || owned || missingRequirement || stock === 0 ? "disabled" : ""}>
          ${locked
            ? `Shop ${item.unlockArc}`
            : missingRequirement
              ? `ต้องมี ${escapeText(ITEMS[item.requires].name)}`
              : owned
                ? "มีแล้ว"
                : stock === 0
                  ? "หมด"
                  : `${ICONS.coin} ${item.price}`}
        </button>
      </article>
    `;
  }).join("");
  return `
    <div class="shop-header">
      <div>
        <span>KIRAN'S TRAVELING SHOP</span>
        <h2>${escapeText(scene.title)}</h2>
      </div>
      <strong>${ICONS.coin} ${engine.state.coins}</strong>
    </div>
    <p class="shop-intro">${escapeText(scene.body)}</p>
    <div class="shop-list">${cards}</div>
    ${toastMessage ? `<p class="shop-toast">${escapeText(toastMessage)}</p>` : ""}
    <div class="play-actions">
      <button class="primary-action" data-action="leave-shop">ออกจากร้าน <span>›</span></button>
    </div>
  `;
}

function renderStatusBar() {
  const state = engine.state;
  return `
    <footer class="status-bar">
      <div class="player-hearts" aria-label="หัวใจ ${state.hearts} จาก 5">
        ${Array.from({ length: 5 }, (_, index) => `
          <span class="${index < state.hearts ? "filled" : ""}">${ICONS.heart}</span>
        `).join("")}
      </div>
      <div class="coin-count"><span>${ICONS.coin}</span><strong>${state.coins}</strong></div>
      <button class="inventory-trigger" data-modal="inventory">
        <span>${ICONS.backpack}</span><strong>ดูไอเทม</strong>
        ${inventoryTotal() ? `<i>${inventoryTotal()}</i>` : ""}
      </button>
    </footer>
  `;
}

function renderGameOver() {
  const arc = engine.state.arcCheckpoint?.arc || engine.scene?.arc || 1;
  app.innerHTML = `
    <main class="result-screen gameover-screen">
      <div class="result-inner">
        <span class="result-symbol">${ICONS.heart}</span>
        <p class="eyebrow">Name Archive Faded</p>
        <h1>หัวใจหมดแล้ว</h1>
        <p>ย้อนกลับไปต้น Arc ${arc} โดยคืนเงิน ไอเทม อุปกรณ์ และคะแนนเป็นสถานะก่อนเข้า Arc นี้</p>
        <button class="menu-button menu-button-primary" data-action="retry-arc">
          <span>${ICONS.retry}</span><strong>ลอง Arc ${arc} ใหม่</strong>
        </button>
        <button class="text-button" data-action="home">กลับหน้าแรก</button>
      </div>
    </main>
  `;
}

function renderSummary() {
  const score = engine.state.score;
  const accuracy = score.attempted ? Math.round((score.correct / score.attempted) * 100) : 0;
  const elapsed = score.finishedAt && score.startedAt
    ? Math.max(1, Math.round((score.finishedAt - score.startedAt) / 60000))
    : 0;
  app.innerHTML = `
    <main class="summary-screen" style="--scene:url('${SCENE_ART.ending}')">
      <div class="summary-scrim"></div>
      <section class="summary-panel">
        <p class="eyebrow">Happy Ending</p>
        <h1>Name Archive<br />Restored</h1>
        <p><strong>${escapeText(engine.state.playerName || "Apprentice")}</strong> คืนชื่อ alcohol ให้ Etheria สำเร็จแล้ว</p>
        <div class="score-grid">
          <div><span>ตอบถูก</span><strong>${score.correct}</strong></div>
          <div><span>Accuracy</span><strong>${accuracy}%</strong></div>
          <div><span>เวลา</span><strong>${elapsed} นาที</strong></div>
          <div><span>เหรียญ</span><strong>${engine.state.coins}</strong></div>
        </div>
        <div class="equipment-summary">
          <span>${engine.state.equipment.weaponLevel ? `${ICONS.sword} Nomen Blade Lv.${engine.state.equipment.weaponLevel}` : "ไม่มีอาวุธถาวร"}</span>
          <span>${engine.state.equipment.armorLevel ? `${ICONS["shield-check"]} Hydroxyl Armor Lv.${engine.state.equipment.armorLevel}` : "ไม่มีเกราะถาวร"}</span>
          <span>${engine.state.equipment.chrono ? `${ICONS.clock} Chrono Compass` : "ไม่มีเข็มทิศเวลา"}</span>
        </div>
        <button class="menu-button menu-button-primary" data-action="start">
          <span>${ICONS.retry}</span><strong>เล่นใหม่</strong>
        </button>
        <button class="text-button light" data-action="home">กลับหน้าแรก</button>
      </section>
    </main>
  `;
}

function renderModal() {
  const modal = engine.state.modal;
  if (!modal) {
    modalRoot.innerHTML = "";
    modalRoot.hidden = true;
    return;
  }
  modalRoot.hidden = false;
  let content = "";
  if (modal === "how") content = renderHowModal();
  if (modal === "data") content = renderDataModal();
  if (modal === "credits") content = renderCreditsModal();
  if (modal === "inventory") content = renderInventoryModal();
  if (modal === "name") content = renderNameModal();
  if (modal === "tutorial") content = renderTutorialModal();
  if (modal === "bossIntro") content = renderBossIntroModal();
  if (modal === "quickTrial") content = renderQuickTrialModal();
  if (modal === "structure") content = renderStructureModal();
  const required = ["name", "tutorial", "bossIntro", "quickTrial"].includes(modal);
  modalRoot.innerHTML = `
    <div class="modal-backdrop" ${required ? "" : 'data-action="close-modal"'}></div>
    <section class="modal-sheet modal-${modal}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      ${required ? "" : `
        <button class="modal-close" data-action="close-modal" aria-label="ปิด">${ICONS.close}</button>
      `}
      ${content}
    </section>
  `;
}

function renderHowModal() {
  return `
    <div class="modal-head">
      <p class="eyebrow">Game Mechanics</p>
      <h2 id="modal-title">วิธีเล่น</h2>
    </div>
    <div class="how-list">
      <article><span>01</span><div><strong>อ่านเรื่องและบทเรียน</strong><p>แตะอ่านบทสนทนา Professor Mira แล้วทำแบบฝึกทีละขั้นใน Arc 1</p></div></article>
      <article><span>02</span><div><strong>ตั้งชื่อเต็มจากโครงสร้าง</strong><p>ทุก battle ให้ดูสูตรเส้นพันธะแล้วเลือกชื่อ IUPAC เต็มเท่านั้น</p></div></article>
      <article><span>03</span><div><strong>อ่าน Trait และ Phase</strong><p>ศัตรูทุกตัวมีกติกาเฉพาะ และบอสจะเปลี่ยน phase เมื่อ HP ลดลง</p></div></article>
      <article><span>04</span><div><strong>บริหารร้านค้า</strong><p>สินค้าแต่ละชนิดมีสต็อกจำกัดต่อร้าน อาวุธและเกราะอัปเกรดได้สองระดับ</p></div></article>
      <article><span>05</span><div><strong>Checkpoint ต้น Arc</strong><p>หัวใจมี 5 ดวง หากหมดจะย้อนกลับต้น Arc และเสียรางวัลที่หาใน Arc นั้น</p></div></article>
    </div>
  `;
}

function renderDataModal() {
  const rows = COMPOUNDS.map((item) => `
    <tr>
      <td>
        <button class="table-image-button" data-structure="${escapeText(item.id)}" aria-label="ขยาย ${escapeText(item.name)}">
          <img src="${item.image}" alt="" />
        </button>
      </td>
      <td><strong>${escapeText(item.name)}</strong>${item.common ? `<small>${escapeText(item.common)}</small>` : ""}</td>
      <td>${escapeText(item.formula)}</td>
      <td>${escapeText(item.condensed)}</td>
      <td><a href="${item.sourceUrl}" target="_blank" rel="noreferrer">CID ${item.cid}</a><small>ตรวจ ${item.verified}</small></td>
    </tr>
  `).join("");
  return `
    <div class="modal-head">
      <p class="eyebrow">Double Fact-check</p>
      <h2 id="modal-title">คลัง Alcohol จาก PubChem</h2>
      <p>สาร ${COMPOUNDS.length} ตัวตรวจชื่อ IUPAC สูตรโมเลกุล และ CID ผ่าน PubChem API พร้อมลิงก์เปิดเทียบรายตัว</p>
    </div>
    <div class="fact-table-wrap">
      <table>
        <thead><tr><th>Structure</th><th>IUPAC</th><th>Formula</th><th>Condensed</th><th>Source</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderCreditsModal() {
  return `
    <div class="modal-head">
      <p class="eyebrow">AI Ethics & Transparency</p>
      <h2 id="modal-title">เครดิตและ Prompt Logs</h2>
    </div>
    <div class="credit-sections">
      <article>
        <span>AI Tools Inventory</span>
        <p>ใช้ ChatGPT/Codex ช่วยออกแบบระบบเกม เขียน HTML/CSS/JavaScript ตรวจตรรกะ และสร้าง Prompt Logs ใช้ OpenAI Image Generation สร้างภาพฉากแฟนตาซีต้นฉบับ</p>
      </article>
      <article>
        <span>Core Logic Prompt</span>
        <p>สร้างเกมตั้งชื่อ alcohol ตาม IUPAC แบบ 5 arc มี event, trait, boss phase, checkpoint, ร้านจำกัดสต็อก และ battle ที่ถามชื่อ IUPAC เต็มเท่านั้น</p>
      </article>
      <article>
        <span>Creative UI Prompt</span>
        <p>สร้างภาพ hand-painted 2D console RPG landscape โดยรวม NPC หรือมอนสเตอร์ไว้ในฉากเดียว เว้นพื้นที่บนสำหรับ HUD ไม่มีข้อความ สูตร โลโก้ หรืองานเลียนแบบทรัพย์สินของเกมอื่น</p>
      </article>
      <article>
        <span>Copyright & Privacy</span>
        <p>ตัวละคร เมือง และมอนสเตอร์เป็นงานออกแบบใหม่ ชื่อเล่นผู้เล่นเก็บเฉพาะ session ในอุปกรณ์และไม่ส่งออกจากเกม</p>
      </article>
      <article>
        <span>Chemical Sources</span>
        <p>โครงสร้าง ชื่อ สูตร และ CID มาจาก PubChem ผู้จัดทำต้องเปิดตรวจซ้ำกับ PubChem หรือตำรา สสวท. ก่อนส่งรายงานฉบับสุดท้าย</p>
      </article>
    </div>
  `;
}

function renderInventoryModal() {
  const battleActive = engine.scene?.type === "battle" && engine.state.battle && !engine.state.battle.locked;
  const itemCards = Object.entries(ITEMS).map(([key, item]) => {
    if (item.equipment) {
      const owned = engine.ownsEquipment(key);
      return `
        <article class="inventory-item equipment-item ${owned ? "owned" : ""}">
          <div class="inventory-icon">${ICONS[item.icon] || ICONS.sparkles}</div>
          <div><strong>${escapeText(item.name)}</strong><p>${escapeText(item.description)}</p></div>
          <span>${owned ? "ติดตั้งแล้ว" : "ยังไม่มี"}</span>
        </article>
      `;
    }
    const count = engine.state.inventory[key];
    const canUse = count > 0 && (
      ["food", "guard"].includes(key) || battleActive
    );
    return `
      <article class="inventory-item">
        <div class="inventory-icon">${ICONS[item.icon] || ICONS.sparkles}</div>
        <div><strong>${escapeText(item.name)}</strong><p>${escapeText(item.description)}</p></div>
        <button data-use="${key}" ${canUse ? "" : "disabled"}>ใช้ <span>${count}</span></button>
      </article>
    `;
  }).join("");
  return `
    <div class="modal-head">
      <p class="eyebrow">Inventory</p>
      <h2 id="modal-title">ไอเทมของ ${escapeText(engine.state.playerName || "Apprentice")}</h2>
    </div>
    <div class="inventory-list">${itemCards}</div>
    ${toastMessage ? `<p class="inventory-toast">${escapeText(toastMessage)}</p>` : ""}
  `;
}

function renderNameModal() {
  return `
    <div class="name-symbol">OH</div>
    <div class="modal-head centered">
      <p class="eyebrow">Apprentice Registration</p>
      <h2 id="modal-title">ให้ Mira เรียกคุณว่าอะไร?</h2>
      <p>ใช้ชื่อเล่น 1–20 ตัวอักษร ชื่อนี้เก็บเฉพาะใน session ของอุปกรณ์และไม่ถูกส่งออกไปที่ใด</p>
    </div>
    <form id="name-form" class="name-form">
      <label for="player-name">ชื่อเล่น</label>
      <input id="player-name" name="playerName" maxlength="20" autocomplete="off" placeholder="เช่น Nira" required />
      <p id="name-error" class="form-error" aria-live="polite"></p>
      <button class="primary-action" type="submit">ยืนยันชื่อ <span>›</span></button>
    </form>
  `;
}

function renderTutorialModal() {
  const index = engine.state.tutorialIndex;
  const step = TUTORIAL_STEPS[index];
  return `
    <div class="tutorial-progress">
      ${TUTORIAL_STEPS.map((_, itemIndex) => `<i class="${itemIndex <= index ? "active" : ""}"></i>`).join("")}
    </div>
    <div class="tutorial-icon">${ICONS[step.icon] || ICONS.sparkles}</div>
    <div class="modal-head centered">
      <p class="eyebrow">ก่อนพบ Archive Inkwing ${index + 1}/${TUTORIAL_STEPS.length}</p>
      <h2 id="modal-title">${escapeText(step.title)}</h2>
      <p>${escapeText(step.body)}</p>
    </div>
    <button class="primary-action" data-action="tutorial-next">
      ${index === TUTORIAL_STEPS.length - 1 ? "เริ่มต่อสู้" : "ถัดไป"} <span>›</span>
    </button>
  `;
}

function renderBossIntroModal() {
  const scene = engine.scene;
  const enemy = scene.enemy;
  const timer = scene.timer ? `${scene.timer} วินาทีต่อข้อ` : "ไม่มีเวลาจำกัด";
  return `
    <div class="boss-warning">BOSS ENCOUNTER</div>
    <div class="modal-head centered boss-intro-head">
      <p class="eyebrow">Arc ${scene.arc} Guardian</p>
      <h2 id="modal-title">${escapeText(enemy.name)}</h2>
      <p>${escapeText(enemy.traitText)}</p>
    </div>
    <div class="boss-stat-grid">
      <div><span>HP</span><strong>${enemy.hp}</strong></div>
      <div><span>Damage</span><strong>${enemy.damage}</strong></div>
      <div><span>Timer</span><strong>${timer}</strong></div>
    </div>
    <div class="boss-ability">
      <span>${ICONS.sparkles} ความสามารถ</span>
      <p>${escapeText(enemy.traitText)}</p>
    </div>
    <button class="primary-action boss-start-button" data-action="boss-start">
      เริ่มการต่อสู้ <span>›</span>
    </button>
  `;
}

function renderQuickTrialModal() {
  const trial = engine.state.quickTrial;
  if (!trial) return "";
  return `
    <div class="quick-trial-mark">${ICONS.sparkles}</div>
    <div class="modal-head centered quick-trial-head">
      <p class="eyebrow">Tempest Trial</p>
      <h2 id="modal-title">ตอบภายใน 5 วินาที</h2>
      <p>${escapeText(trial.prompt)}</p>
    </div>
    <div class="quick-timer" aria-label="เหลือเวลา ${Math.ceil(trial.remaining)} วินาที">
      <i id="quick-timer-fill" style="width:${Math.max(0, (trial.remaining / trial.timerBase) * 100)}%"></i>
      <strong id="quick-timer-value">${Math.ceil(trial.remaining)}</strong>
    </div>
    <div class="quick-answer-grid">
      ${trial.options.map((option) => `
        <button data-quick-answer="${escapeText(option)}">${escapeText(option)}</button>
      `).join("")}
    </div>
    <p class="quick-trial-rule">ตอบถูกไม่มีรางวัล • ตอบผิดหรือหมดเวลาเสีย HP</p>
  `;
}

function renderStructureModal() {
  const selectedId = modalRoot.dataset.structureId;
  const item = selectedId
    ? COMPOUND_MAP[selectedId]
    : engine.state.battle?.question && COMPOUND_MAP[engine.state.battle.question.imageId];
  const image = item?.image || engine.state.battle?.question?.image;
  const question = engine.state.battle?.question;
  const showCondensed = !selectedId && question?.presentation === "condensed";
  return `
    <div class="modal-head">
      <p class="eyebrow">Structure Viewer</p>
      <h2 id="modal-title">ขยายโครงสร้าง</h2>
    </div>
    <div class="structure-zoom ${showCondensed ? "is-condensed" : ""}">
      ${showCondensed ? `
        <div
          class="condensed-formula-scroll"
          role="img"
          aria-label="สูตรโครงสร้างแบบย่อ ${escapeText(question.condensed)}"
          tabindex="0"
        >
          <span class="condensed-formula">${formatChemicalFormula(question.condensed)}</span>
        </div>
      ` : `<img src="${image}" alt="โครงสร้างสารแบบขยาย" />`}
    </div>
    ${selectedId && item ? `<p class="zoom-caption">${escapeText(item.name)}</p>` : ""}
  `;
}

function handleClick(event) {
  const target = event.target.closest("button, [data-action], [data-modal]");
  if (!target) return;

  if (target.dataset.action === "start") {
    toastMessage = "";
    engine.startGame();
    sessionStorage.removeItem("alcohol-player-name");
    render();
    return;
  }
  if (target.dataset.action === "home") {
    engine.goHome();
    render();
    return;
  }
  if (target.dataset.action === "retry-arc") {
    engine.retryArc();
    render();
    return;
  }
  if (target.dataset.action === "reveal") {
    engine.revealDialogue();
    render();
    return;
  }
  if (target.dataset.action === "leave-shop") {
    toastMessage = "";
    engine.nextScene();
    render();
    return;
  }
  if (target.dataset.action === "event-next") {
    toastMessage = "";
    engine.nextScene();
    render();
    return;
  }
  if (target.dataset.action === "close-modal") {
    modalRoot.dataset.structureId = "";
    engine.closeModal();
    render();
    return;
  }
  if (target.dataset.action === "tutorial-next") {
    engine.advanceTutorial(TUTORIAL_STEPS.length);
    render();
    return;
  }
  if (target.dataset.action === "boss-start") {
    engine.dismissBossIntro();
    render();
    return;
  }
  if (target.dataset.modal) {
    toastMessage = "";
    engine.openModal(target.dataset.modal);
    renderModal();
    bindModalFocus();
    return;
  }
  if (target.dataset.structure) {
    modalRoot.dataset.structureId = target.dataset.structure;
    engine.openModal("structure");
    renderModal();
    bindModalFocus();
    return;
  }
  if (target.dataset.choice != null) {
    engine.chooseStory(Number(target.dataset.choice));
    render();
    return;
  }
  if (target.dataset.eventOption) {
    engine.resolveEvent(target.dataset.eventOption);
    render();
    return;
  }
  if (target.dataset.answer) {
    const result = engine.answer(target.dataset.answer);
    render();
    if (result.gameover) return;
    scheduleBattleContinuation(result);
    return;
  }
  if (target.dataset.quickAnswer) {
    engine.resolveQuickTrial(target.dataset.quickAnswer);
    render();
    return;
  }
  if (target.dataset.buy) {
    const result = engine.buyItem(target.dataset.buy);
    toastMessage = result.message;
    render({ preservePlayScroll: true });
    return;
  }
  if (target.dataset.use) {
    const result = engine.useItem(target.dataset.use);
    toastMessage = result.message;
    render();
  }
}

function handleSubmit(event) {
  if (event.target.id !== "name-form") return;
  event.preventDefault();
  const form = new FormData(event.target);
  const result = engine.setName(form.get("playerName"));
  if (!result.ok) {
    document.querySelector("#name-error").textContent = result.message;
    return;
  }
  sessionStorage.setItem("alcohol-player-name", result.name);
  render();
}

function scheduleBattleContinuation(result) {
  const delay = result.retry ? 720 : result.won ? 1100 : 850;
  transitionTimer = window.setTimeout(() => {
    if (result.retry) engine.clearTrainingRetry();
    else engine.continueBattle();
    render();
  }, delay);
}

function updateTimerLoop() {
  const shouldRun = engine.state.screen === "game"
    && engine.scene?.type === "battle"
    && (engine.state.battle?.timerBase || engine.state.quickTrial);
  if (shouldRun && !timerLoop) {
    timerLoop = window.setInterval(() => {
      if (engine.state.modal === "quickTrial") {
        const result = engine.tickQuickTrial(1);
        updateQuickTrialDom();
        if (result?.timeout) render();
        return;
      }
      const result = engine.tickTimer(1);
      updateTimerDom();
      if (result?.timeout) {
        render();
        if (!result.gameover) scheduleBattleContinuation(result);
      }
    }, 1000);
  }
  if (!shouldRun && timerLoop) {
    clearInterval(timerLoop);
    timerLoop = 0;
  }
}

function updateQuickTrialDom() {
  const trial = engine.state.quickTrial;
  const value = document.querySelector("#quick-timer-value");
  const fill = document.querySelector("#quick-timer-fill");
  if (!trial || !value || !fill) return;
  value.textContent = Math.ceil(trial.remaining);
  fill.style.width = `${Math.max(0, (trial.remaining / trial.timerBase) * 100)}%`;
}

function updateTimerDom() {
  const value = document.querySelector("#timer-value");
  const fill = document.querySelector("#timer-fill");
  const battle = engine.state.battle;
  if (!value || !fill || !battle || !battle.timerBase) return;
  value.textContent = Math.ceil(battle.remaining);
  fill.style.width = `${timerPercent(battle)}%`;
  fill.classList.toggle("urgent", battle.remaining <= 6);
}

function timerPercent(battle) {
  return Math.max(0, Math.min(100, (battle.remaining / battle.timerBase) * 100));
}

function inventoryTotal() {
  return Object.values(engine.state.inventory).reduce((sum, value) => sum + value, 0);
}

function bindModalFocus() {
  if (modalRoot.hidden) return;
  requestAnimationFrame(() => {
    const focusable = modalRoot.querySelector("input, button:not([disabled]), a[href]");
    focusable?.focus({ preventScroll: true });
  });
}

function handleKeydown(event) {
  if (event.key === "Escape" && engine.state.modal && !["name", "tutorial", "bossIntro", "quickTrial"].includes(engine.state.modal)) {
    engine.closeModal();
    modalRoot.dataset.structureId = "";
    render();
    return;
  }
  if (event.key !== "Tab" || modalRoot.hidden) return;
  const focusable = [...modalRoot.querySelectorAll("input, button:not([disabled]), a[href]")]
    .filter((element) => element.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

app.addEventListener("click", handleClick);
modalRoot.addEventListener("click", handleClick);
modalRoot.addEventListener("submit", handleSubmit);
document.addEventListener("keydown", handleKeydown);
document.addEventListener("visibilitychange", updateTimerLoop);

render();
