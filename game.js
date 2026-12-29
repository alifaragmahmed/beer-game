"use strict";

const RULES = {
    matchTime: 90_000, questionTime: 6_000, freeze: 2_000, feedback: 850,
    finalStretch: 15_000, ropeLimit: 12,
    ai: {
        Easy: { minDelay: 3_000, maxDelay: 5_000, accuracy: 0.60 },
        Medium: { minDelay: 2_000, maxDelay: 4_000, accuracy: 0.75 },
    },
};
const SKILLS = { vocabulary: "Vocabulary", listening: "Listening", sentence: "Sentence" };
const ART = {
    player: {
        idle: "assets/Player_Bear/01_bear_normal.gif",
        pulling: "assets/Player_Bear/02_bear_pulling.gif",
        fallen: "assets/Player_Bear/03_bear_fallen_in_honey.gif",
        win: "assets/Player_Bear/04_bear_celebrating.gif",
    },
    ai: {
        idle: "assets/AI_Bear/01_idle.gif",
        thinking: "assets/AI_Bear/02_thinking.gif",
        ready: "assets/AI_Bear/03_ready.gif",
        countdown: "assets/AI_Bear/04_countdown.gif",
        pulling: "assets/AI_Bear/05_pulling.gif",
        win: "assets/AI_Bear/06_winning.gif",
        fallen: "assets/AI_Bear/08_falling_in_honey.gif",
    },
};
const vocabulary = {
    A1: [
        ["🍎", "apple", "orange", "banana", "grape"], ["📘", "book", "bag", "pen", "door"],
        ["🐱", "cat", "dog", "bird", "fish"], ["🚗", "car", "bus", "bike", "boat"],
        ["🌙", "moon", "sun", "star", "cloud"], ["🔑", "key", "coin", "clock", "phone"],
        ["👟", "shoe", "sock", "hat", "shirt"], ["🐟", "fish", "frog", "duck", "cow"],
        ["✏️", "pencil", "ruler", "paper", "book"], ["🧢", "cap", "coat", "shoe", "glove"],
        ["🐝", "bee", "ant", "fly", "spider"], ["🥛", "milk", "juice", "water", "tea"],
        ["🎈", "balloon", "ball", "kite", "box"], ["📷", "camera", "radio", "clock", "phone"],
        ["🚲", "bike", "bus", "car", "train"], ["🌧️", "rain", "wind", "snow", "sun"],
        ["🍌", "banana", "pear", "apple", "peach"], ["🐸", "frog", "bear", "mouse", "rabbit"],
        ["🧦", "socks", "shoes", "gloves", "shorts"], ["🕰️", "clock", "lamp", "door", "desk"],
        ["🪥", "toothbrush", "spoon", "pencil", "comb"], ["🍇", "grapes", "apples", "carrots", "berries"],
        ["🐢", "turtle", "snake", "frog", "fish"], ["☂️", "umbrella", "jacket", "hat", "boots"],
    ],
    A2: [
        ["Opposite of “big”", "small", "tall", "long", "old"], ["Opposite of “quiet”", "loud", "soft", "slow", "late"],
        ["Opposite of “empty”", "full", "cold", "deep", "dry"], ["Opposite of “early”", "late", "soon", "near", "fast"],
        ["Opposite of “wide”", "narrow", "heavy", "long", "round"], ["Opposite of “safe”", "dangerous", "careful", "friendly", "easy"],
        ["Opposite of “smooth”", "rough", "soft", "clean", "light"], ["Opposite of “arrive”", "leave", "enter", "visit", "travel"],
        ["A person who fixes teeth", "dentist", "driver", "farmer", "pilot"], ["A place to borrow books", "library", "station", "market", "factory"],
        ["A person who flies a plane", "pilot", "sailor", "baker", "nurse"], ["A place to catch a train", "station", "museum", "theater", "stadium"],
        ["Something you use to cut paper", "scissors", "spoon", "ruler", "pencil"], ["Something you wear around your neck", "scarf", "belt", "glove", "sock"],
        ["A bag you carry on your back", "backpack", "wallet", "basket", "box"], ["A place that sells bread", "bakery", "garage", "library", "school"],
        ["What you use to dry your hands", "towel", "soap", "brush", "cup"], ["Something you use to see in the dark", "flashlight", "calendar", "mirror", "whistle"],
        ["A person who takes care of sick animals", "vet", "cook", "teacher", "builder"], ["A place where people watch movies", "cinema", "clinic", "pool", "office"],
        ["The meal you eat in the morning", "breakfast", "lunch", "dinner", "dessert"], ["A very large area of salt water", "ocean", "lake", "river", "pond"],
        ["A place to see paintings", "gallery", "bakery", "station", "airport"], ["Something that shows days and months", "calendar", "clock", "map", "ticket"],
    ],
};
const listening = {
    A1: [
        ["cat", "cap", "cut", "car"], ["ship", "shop", "sheep", "shape"],
        ["pen", "pan", "pin", "pet"], ["bed", "bad", "bag", "bet"],
        ["rice", "race", "raise", "rise"], ["coat", "goat", "boat", "code"],
        ["bear", "pear", "beer", "pairing"], ["ten", "tin", "tan", "teen"],
        ["lock", "rock", "luck", "look"], ["blue", "glue", "blow", "clue"],
        ["fox", "box", "fix", "fork"], ["neck", "net", "next", "nick"],
        ["three", "tree", "free", "the"], ["leaf", "leak", "leave", "lead"],
    ],
    A2: [
        ["train", "drain", "trail", "grain"], ["flight", "light", "fight", "fright"],
        ["thirsty", "thirty", "Thursday", "dirty"], ["street", "sweet", "sheet", "seat"],
        ["beach", "peach", "batch", "bench"], ["shelf", "shell", "self", "shift"],
        ["price", "prize", "praise", "press"], ["cheap", "chip", "chap", "chop"],
        ["quiet", "quite", "quick", "quit"], ["bridge", "fridge", "bride", "bright"],
        ["glasses", "classes", "grasses", "glosses"], ["walking", "working", "waking", "waiting"],
        ["weather", "leather", "feather", "water"], ["kitchen", "kitten", "chicken", "ticket"],
    ],
};
const sentences = {
    A1: [
        ["She ___ a student.", "is", "are", "am", "be"], ["I ___ milk every day.", "drink", "drinks", "drinking", "drank"],
        ["They ___ playing now.", "are", "is", "am", "do"], ["Two cats ___ on the mat right now.", "are", "is", "am", "be"],
        ["We sleep in a ___.", "bed", "carrot", "cup", "shoe"], ["The sun is in the ___.", "sky", "bag", "bed", "cup"],
        ["My brother ___ two pencils.", "has", "have", "having", "haves"], ["There ___ one apple.", "is", "are", "am", "be"],
        ["I can ___ a bike.", "ride", "rides", "riding", "rode"], ["These are my ___.", "books", "book", "pencil", "bag"],
        ["He ___ pizza every Friday.", "eats", "eat", "eating", "eaten"], ["Please ___ the door.", "close", "closes", "closed", "closing"],
        ["We ___ from Egypt.", "are", "is", "am", "be"], ["This is ___ orange.", "an", "a", "many", "some"],
    ],
    A2: [
        ["Yesterday we ___ to the park.", "went", "go", "going", "goes"], ["She ___ her room last night.", "cleaned", "cleans", "clean", "cleaning"],
        ["A horse is ___ than a mouse.", "bigger", "big", "biggest", "more big"], ["I was tired, ___ I went to bed.", "so", "but", "or", "until"],
        ["Tom ___ finished his homework already.", "has", "have", "is", "do"], ["There is ___ water left in the bottle.", "some", "many", "a few", "an"],
        ["While I ___ dinner, the phone rang.", "was cooking", "cooks", "cook", "am cooking"], ["My bag is ___ than yours.", "heavier", "heavy", "heaviest", "more heavy"],
        ["I haven’t seen her ___ Monday.", "since", "for", "by", "during"], ["If it rains, we ___ stay inside.", "will", "did", "were", "has"],
        ["How ___ apples do you need?", "many", "much", "any", "little"], ["He is good ___ drawing.", "at", "on", "to", "of"],
        ["The bus had left ___ we arrived.", "before", "until", "while", "since"], ["Would you like ___ go outside?", "to", "for", "in", "at"],
    ],
};

const byId = (id) => document.getElementById(id);
const answers = [...document.querySelectorAll(".answer")];
const hasSpeech = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let match;
let screen = "setup";
let searchStart = 0;
let difficulty = "Easy";
let settings;

function shuffle(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
        const other = Math.floor(Math.random() * (index + 1));
        [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
}

function buildDeck(level) {
    const banks = {
        vocabulary: shuffle(vocabulary[level].map(([prompt, answer, ...wrong]) => (
            level === "A1" ? { picture: prompt, prompt: "What is this?", answer, wrong } : { prompt, answer, wrong }
        ))),
        listening: hasSpeech ? shuffle(listening[level].map(([answer, ...wrong]) => (
            { prompt: "Which word did you hear?", answer, wrong, audio: answer }
        ))) : [],
        sentence: shuffle(sentences[level].map(([prompt, answer, ...wrong]) => ({ prompt, answer, wrong }))),
    };
    const deck = [];
    while (Object.values(banks).some((bank) => bank.length)) {
        for (const type of shuffle(["vocabulary", "vocabulary", "listening", "sentence"])) {
            const card = banks[type].pop();
            if (card) deck.push({ ...card, type, choices: shuffle([card.answer, ...card.wrong]) });
        }
    }
    return deck;
}

function changeScreen(next) {
    byId(screen).hidden = true;
    screen = next;
    byId(screen).hidden = false;
    byId(`${screen}-title`).focus({ preventScroll: true });
}

function beginSearch() {
    match = undefined;
    byId("search-bear").src = ART.ai.thinking;
    byId("search-status").textContent = `Finding your AI opponent · ${difficulty}`;
    changeScreen("search");
    searchStart = performance.now();
}

function newStats() {
    return { attempts: 0, correct: 0, time: 0 };
}

function beginMatch(now) {
    match = {
        deck: buildDeck(settings.level), position: 0, displayedPosition: 0, countdownEnd: now + 3_000,
        start: now + 3_000, end: now + 3_000 + RULES.matchTime,
        score: { player: 0, ai: 0 }, combo: { player: 0, ai: 0 },
        stats: Object.fromEntries(Object.keys(SKILLS).map((skill) => [skill, newStats()])),
        difficulty, remaining: RULES.matchTime, golden: false, nextAt: now + 3_000,
    };
    byId("player-name").textContent = settings.nickname;
    byId("match-status").textContent = "Get ready to pull!";
    byId("player-fighter").src = ART.player.idle;
    setAiPose("countdown");
    resetQuestionDisplay();
    changeScreen("match");
    updateHud();
}

function setAiPose(pose) {
    const bear = byId("ai-fighter");
    if (bear.dataset.pose === pose) return;
    bear.dataset.pose = pose;
    bear.src = ART.ai[pose];
}

function resetQuestionDisplay() {
    byId("prompt").textContent = "Get ready!";
    byId("question-picture").hidden = true;
    byId("listen").hidden = true;
    byId("question-clock").textContent = "—";
    for (const button of answers) {
        button.disabled = true;
        button.textContent = "—";
        button.className = "answer";
    }
}

function speakPrompt() {
    if (!hasSpeech || !match?.round?.card.audio || match.round.closed) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(match.round.card.audio);
    speech.lang = "en-US";
    speech.rate = 0.82;
    window.speechSynthesis.speak(speech);
}

function openQuestion(now) {
    const card = match.deck.shift();
    if (!card) {
        finishMatch(match.position === 0 ? "draw" : match.position > 0 ? "player" : "ai");
        return;
    }
    const ai = RULES.ai[match.difficulty];
    match.round = {
        card, start: now, end: now + RULES.questionTime, closed: false,
        answered: { player: false, ai: false }, frozenUntil: 0,
        aiAt: now + ai.minDelay + Math.random() * (ai.maxDelay - ai.minDelay),
        aiAnswer: Math.random() < ai.accuracy ? card.answer : card.wrong[Math.floor(Math.random() * card.wrong.length)],
    };
    byId("player-fighter").src = ART.player.pulling;
    setAiPose("pulling");
    byId("prompt").textContent = card.prompt;
    const picture = byId("question-picture");
    picture.hidden = !card.picture;
    picture.textContent = card.picture ?? "";
    picture.setAttribute("aria-label", "Picture question");
    byId("listen").hidden = !card.audio;
    byId("listen").disabled = false;
    byId("question-clock").textContent = "6s";
    answers.forEach((button, index) => {
        button.className = "answer";
        button.textContent = card.choices[index];
        button.disabled = false;
    });
    byId("match-status").textContent = match.golden ? "Golden question. First correct answer wins!" : match.remaining <= RULES.finalStretch ? "Final stretch · double pulls!" : "";
    if (card.audio) speakPrompt();
}

function recordAnswer(side, choice, now) {
    const round = match?.round;
    if (screen !== "match" || !round || round.closed || round.answered[side] || now >= round.end) return;
    const correct = choice === round.card.answer;
    round.answered[side] = true;
    if (side === "player") {
        const stats = match.stats[round.card.type];
        stats.attempts += 1;
        stats.correct += Number(correct);
        stats.time += now - round.start;
        answers.forEach((button) => {
            button.disabled = true;
            if (!correct && button.textContent === choice) button.classList.add("wrong");
        });
    }
    if (correct) {
        closeQuestion(now, side);
        return;
    }
    match.combo[side] = 0;
    if (side === "player") {
        round.frozenUntil = now + RULES.freeze;
        byId("match-status").textContent = `Incorrect. The answer is ${round.card.answer}.`;
        revealAnswer();
    }
    if (round.answered.player && round.answered.ai) closeQuestion(now);
}

function revealAnswer() {
    for (const button of answers) {
        button.disabled = true;
        if (button.textContent === match.round.card.answer) button.classList.add("correct");
    }
}

function closeQuestion(now, winner) {
    const round = match.round;
    round.closed = true;
    byId("listen").disabled = true;
    if (hasSpeech) window.speechSynthesis.cancel();
    revealAnswer();
    match.nextAt = Math.max(now + RULES.feedback, round.frozenUntil);

    if (!winner) {
        match.combo.player = 0;
        match.combo.ai = 0;
        byId("match-status").textContent = match.golden
            ? `Answer: ${round.card.answer}. Another golden question is coming.`
            : `No pull. The answer is ${round.card.answer}.`;
        return;
    }

    match.score[winner] += 1;
    const other = winner === "player" ? "ai" : "player";
    const combo = ++match.combo[winner];
    match.combo[other] = 0;
    const power = combo >= 5 ? 4 : combo >= 3 ? 3 : 2;
    const force = power * (match.remaining <= RULES.finalStretch && !match.golden ? 2 : 1);
    if (!match.golden) {
        const nextPosition = match.position + (winner === "player" ? force : -force);
        match.position = Math.max(-RULES.ropeLimit, Math.min(RULES.ropeLimit, nextPosition));
    }
    byId("match-status").textContent = match.golden ? "Golden question decided!" :
        `${winner === "player" ? "You pull" : "AI pulls"} ${force}${combo >= 3 ? ` · ${combo} in a row!` : ""}`;
    updateHud();
    if (match.golden || Math.abs(match.position) >= RULES.ropeLimit) {
        match.winner = winner;
        match.finishAt = now + RULES.feedback;
    }
}

function updateHud() {
    const seconds = Math.ceil(match.remaining / 1_000);
    const clock = byId("match-clock");
    clock.textContent = match.golden ? "Golden" : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
    clock.classList.toggle("hurry", match.remaining <= RULES.finalStretch);
    byId("player-score").textContent = match.score.player;
    byId("ai-score").textContent = match.score.ai;
    const meter = byId("rope-meter");
    meter.style.setProperty("--position", `${50 - (match.position / RULES.ropeLimit) * 46}%`);
    meter.setAttribute("aria-valuenow", match.position);
    meter.setAttribute("aria-valuetext", match.position === 0 ? "Centered" : `${Math.abs(match.position)} toward ${match.position > 0 ? "you" : "the AI"}`);
}

function setArenaNote(text) {
    const note = byId("arena-note");
    note.hidden = !text;
    if (text) note.firstElementChild.textContent = text;
}

function stepMatch(now) {
    if (match.winner) {
        if (now >= match.finishAt) finishMatch(match.winner);
        return;
    }
    if (now < match.countdownEnd) {
        setArenaNote(Math.ceil((match.countdownEnd - now) / 1_000));
        return;
    }
    setArenaNote(now - match.start < 650 ? "Go!" : "");
    match.remaining = Math.max(0, match.end - now);
    if (!match.golden && match.remaining === 0) {
        if (match.position !== 0) {
            finishMatch(match.position > 0 ? "player" : "ai");
            return;
        }
        match.golden = true;
        match.round = undefined;
        match.nextAt = now;
        if (hasSpeech) window.speechSynthesis.cancel();
    }
    updateHud();
    const round = match.round;
    if (!round || round.closed) {
        if (now >= match.nextAt) openQuestion(now);
        return;
    }
    byId("question-clock").textContent = `${Math.max(0, Math.ceil((round.end - now) / 1_000))}s`;
    if (!round.answered.ai && now >= round.aiAt && round.aiAt < round.end) {
        recordAnswer("ai", round.aiAnswer, round.aiAt);
    }
    if (!round.closed && now >= round.end) closeQuestion(now);
}

function skillLine(name, stats) {
    const row = document.createElement("tr");
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = name;
    row.append(heading);
    for (const value of [accuracy(stats), speed(stats)]) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
    }
    return row;
}

function accuracy(stats) {
    return stats.attempts ? `${Math.round(stats.correct / stats.attempts * 100)}%` : "—";
}

function speed(stats) {
    return stats.attempts ? `${(stats.time / stats.attempts / 1_000).toFixed(1)}s` : "—";
}

function finishMatch(winner) {
    if (hasSpeech) window.speechSynthesis.cancel();
    const won = winner === "player";
    const draw = winner === "draw";
    if (won) difficulty = "Medium";
    byId("outcome").textContent = won ? "You Win!" : draw ? "It’s a draw!" : "AI Wins";
    byId("result-player").src = draw || reducedMotion ? ART.player.idle : won ? ART.player.win : ART.player.fallen;
    byId("result-ai").src = draw ? ART.ai.idle : won ? ART.ai.fallen : ART.ai.win;
    byId("result-score").replaceChildren(document.createTextNode(`Correct answers: ${match.score.player}–${match.score.ai} · `));
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "AI";
    byId("result-score").append(badge, ` ${match.difficulty}`);
    const total = newStats();
    for (const stats of Object.values(match.stats)) {
        total.attempts += stats.attempts;
        total.correct += stats.correct;
        total.time += stats.time;
    }
    byId("result-totals").textContent = `Accuracy ${accuracy(total)} · Avg. speed ${speed(total)}`;
    byId("result-skills").replaceChildren(...Object.entries(SKILLS).map(([key, name]) => skillLine(name, match.stats[key])));
    changeScreen("result");
}

function drawArena(landscape) {
    landscape.fillLinearGradient(0, 0, 0, 305, [0x73d1ee, 0xd9f4bf]);
    landscape.fillRect(0, 0, 900, 305);
    landscape.fillStyle(0xfff4c4, 0.72).fillCircle(566, 70, 53);
    landscape.fillStyle(0x6aa99a).fillTriangle(112, 196, 298, 37, 507, 196);
    landscape.fillStyle(0x529889).fillTriangle(376, 196, 636, 44, 845, 196);
    landscape.fillStyle(0x90b9a5).fillTriangle(492, 200, 770, 59, 894, 200);
    landscape.fillStyle(0x7cba73).fillEllipse(459, 203, 760, 97);
    landscape.fillStyle(0x427751).fillEllipse(90, 193, 285, 144).fillEllipse(813, 196, 280, 144);

    for (const [x, y, size] of [[47, 52, 91], [142, 73, 65], [737, 66, 66], [839, 37, 101]]) {
        landscape.fillStyle(0x754725).fillRect(x - 10, y, 20, 154);
        landscape.fillStyle(0x286749).fillCircle(x, y, size / 1.62);
        landscape.fillStyle(0x43924d).fillCircle(x - 14, y - 13, size / 2.15);
        landscape.fillStyle(0x72b857).fillCircle(x - 24, y - 25, size / 3.6);
    }

    landscape.fillStyle(0x9c541e).fillEllipse(451, 271, 765, 137);
    landscape.fillStyle(0xf2a21f).fillEllipse(451, 261, 727, 120);
    landscape.fillStyle(0xffca36).fillEllipse(451, 258, 679, 105);
    landscape.lineStyle(4, 0xffe98e, 0.8).strokeEllipse(451, 259, 542, 71);
    landscape.lineStyle(2, 0xffe9a8, 0.9).strokeEllipse(453, 259, 353, 42);

    for (const x of [146, 754]) {
        landscape.fillStyle(0x82451f).fillRoundedRect(x - 132, 228, 264, 49, 17);
        landscape.fillStyle(0xedae61).fillEllipse(x, 228, 270, 40);
        landscape.lineStyle(3, 0xc98542).strokeEllipse(x, 229, 222, 27);
    }
}

function drawRope(scene, dt) {
    const ease = reducedMotion ? 1 : 1 - Math.exp(-dt / 95);
    match.displayedPosition += (match.position - match.displayedPosition) * ease;
    const offset = match.displayedPosition * -6;
    const rope = scene.rope;
    const active = performance.now() >= match.start;
    const start = (active ? 313 : 181) + offset;
    const end = 705 + offset;
    const y = active ? 190 : 185;
    rope.clear();
    rope.lineStyle(12, 0x774015).lineBetween(start, y, end, y);
    rope.lineStyle(8, 0xf5b957).lineBetween(start, y - 1, end, y - 1);
    rope.lineStyle(2, 0xaa652b);
    for (let x = start; x < end - 10; x += 12) rope.lineBetween(x, y + 3, x + 7, y - 4);
    const center = 450 + offset;
    rope.fillStyle(0xac2927).fillTriangle(center - 4, y, center - 17, y + 38, center, y + 28);
    rope.fillStyle(0xef5342).fillTriangle(center + 5, y, center + 17, y + 36, center, y + 28);
    rope.fillStyle(0xf15b48).fillRoundedRect(center - 8, y - 8, 16, 22, 5);
    byId("player-fighter").style.setProperty("--pull-shift", `${offset / 3.33}%`);
    byId("ai-fighter").style.setProperty("--pull-shift", `${offset / 2.25}%`);
}

function canvasGraphics(context) {
    return {
        fill: "#000", stroke: "#000", weight: 1,
        clear() { context.clearRect(0, 0, 900, 305); return this; },
        fillLinearGradient(x1, y1, x2, y2, [top, bottom]) {
            const gradient = context.createLinearGradient(x1, y1, x2, y2);
            gradient.addColorStop(0, cssColor(top));
            gradient.addColorStop(1, cssColor(bottom));
            this.fill = gradient;
            return this;
        },
        fillStyle(color, alpha = 1) { this.fill = cssColor(color, alpha); return this; },
        lineStyle(weight, color, alpha = 1) { this.weight = weight; this.stroke = cssColor(color, alpha); return this; },
        fillRect(x, y, w, h) { context.fillStyle = this.fill; context.fillRect(x, y, w, h); return this; },
        fillRoundedRect(x, y, w, h, radius) {
            context.beginPath(); context.roundRect(x, y, w, h, radius); context.fillStyle = this.fill; context.fill(); return this;
        },
        fillTriangle(x1, y1, x2, y2, x3, y3) {
            context.beginPath(); context.moveTo(x1, y1); context.lineTo(x2, y2); context.lineTo(x3, y3);
            context.closePath(); context.fillStyle = this.fill; context.fill(); return this;
        },
        fillCircle(x, y, radius) { return this.fillEllipse(x, y, radius * 2, radius * 2); },
        fillEllipse(x, y, w, h) {
            context.beginPath(); context.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
            context.fillStyle = this.fill; context.fill(); return this;
        },
        strokeEllipse(x, y, w, h) {
            context.beginPath(); context.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
            context.strokeStyle = this.stroke; context.lineWidth = this.weight; context.stroke(); return this;
        },
        lineBetween(x1, y1, x2, y2) {
            context.beginPath(); context.moveTo(x1, y1); context.lineTo(x2, y2);
            context.strokeStyle = this.stroke; context.lineWidth = this.weight; context.stroke(); return this;
        },
    };
}

function cssColor(color, alpha = 1) {
    return `#${color.toString(16).padStart(6, "0")}${Math.round(alpha * 255).toString(16).padStart(2, "0")}`;
}

function stepGame(scene, now, delta) {
    if (screen === "search" && now >= searchStart + 1_650) beginMatch(now);
    if (screen !== "match") return;
    stepMatch(now);
    if (screen === "match") drawRope(scene, delta);
}

function startCanvas() {
    const backdrop = document.createElement("canvas");
    const canvas = document.createElement("canvas");
    backdrop.width = 900;
    backdrop.height = 305;
    canvas.width = backdrop.width;
    canvas.height = backdrop.height;
    const context = canvas.getContext("2d");
    drawArena(canvasGraphics(backdrop.getContext("2d")));
    const rope = canvasGraphics(context);
    rope.clear = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(backdrop, 0, 0);
    };
    byId("phaser-arena").append(canvas);
    let previous = performance.now();
    const scene = { rope };
    function frame(now) {
        stepGame(scene, now, Math.min(50, now - previous));
        previous = now;
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

function startEngine() {
    if (!window.Phaser) {
        startCanvas();
        return;
    }
    new Phaser.Game({
        type: Phaser.CANVAS,
        parent: "phaser-arena",
        width: 900,
        height: 305,
        transparent: true,
        audio: { noAudio: true },
        scene: {
            create() {
                drawArena(this.add.graphics());
                this.rope = this.add.graphics();
            },
            update(_time, delta) { stepGame(this, performance.now(), delta); },
        },
    });
}

byId("setup-form").addEventListener("submit", (event) => {
    event.preventDefault();
    settings = { nickname: byId("nickname").value, age: byId("age-group").value, level: byId("english-level").value };
    beginSearch();
});
byId("home").addEventListener("click", () => changeScreen("setup"));
byId("replay").addEventListener("click", beginSearch);
byId("listen").addEventListener("click", speakPrompt);
answers.forEach((button) => button.addEventListener("click", () => {
    const round = match.round;
    const choice = button.textContent;
    const now = performance.now();
    stepMatch(now);
    if (match.round === round && !button.disabled) recordAnswer("player", choice, now);
}));
startEngine();
