
// =====================================
// PERSONAL SETTINGS — EDIT THESE!
// =====================================
const CONFIG = {
  name: "Shreena",
  from: "Sainihang",
  wishReceiverEmail: "sainihanglimbu4@gmail.com",
  birthdayMonth: 11,
  birthdayDay: 18,

  letterSections: [
    {
      title: "HAPPY 14TH BIRTHDAY!! 🤓🫶",
      paragraphs: [
        "Happy birthday!! 🤓🫶🔥",
        "Bro ko 14th barsa ko subakamana 🫡 cant believe its been a year since we've been friends haina stop stealing my kills in mlbb.",
        "Idk why u were scared of me when u met me first. When I think of December I get reminded of you. From doing your wholeass project 12 baje samma and staying up til 1 baje doing kam chor activitoies in tiktok"
      ]
    },
    {
      title: "Abuabdullah",
      paragraphs: [
        "Im writing ts cuz ye im writing this cuz u matter hoina shibal 😭 yes thank you for even making me think online friendships exist bhanera 🫶😅",
        "I am very glad and thankful I got introduced to you by shirlyn. im very thankful to her too. Late night calls spotify ma geet sundai🤓 ani im veryyy thankful for you to introducing me to kdrama haru and fuck you for reccomending k traumas🥀😅",
        "I still rember the first time when we hopped on call I was deadass muted cuz I was shy 😅😼",
        "Thank you for being there when shit happened. I wont be specific tara some stuff tira we deadass had a lot of eras sangai writing a literal novel making a song forming a band 😅🤓🤓."
      ]
    },
    {
      title: "ONE LAST THING 🤭",
      paragraphs: [
        "Happy birthday again. Ts looks like its getting way too emotional wtf 😭",
        "Theres sm memories we created even tho its from a screen 🤭",
        "Ill spoil u w my 100 rupees 🤫🤭",
        "Yess ill help u learn the guitar ill make u pro learn A chord.",
        "Bhai ko nickname changed more than my crushes cuz my grandpa died 5 barsa agadi ANd yess Happy birthdyyyy may you enjoy everything on your special dayyy 🍀(mr plankton reference btw)."
      ]
    }
  ]
};


// =====================================
// HELPERS + SCREENS
// =====================================
const $ = (id) => document.getElementById(id);

const homeScreen = $("homeScreen");
const cakeScreen = $("cakeScreen");
const letterScreen = $("letterScreen");

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("openCake").addEventListener("click", () => {
  showScreen(cakeScreen);
  resetCake();
});

$("openLetter").addEventListener("click", () => {
  showScreen(letterScreen);
  resetLetter();
});

$("cakeBack").addEventListener("click", () => showScreen(homeScreen));
$("letterBack").addEventListener("click", () => showScreen(homeScreen));

document.title = `Happy Birthday, ${CONFIG.name} ♡`;

const letterTitle = document.querySelector(".letter-cover h2");
if (letterTitle) {
  letterTitle.textContent = `A little letter for ${CONFIG.name}`;
}


// =====================================
// PIXEL KITTY
// =====================================
const KITTY = `
<svg class="kitty" viewBox="0 0 13 11"
shape-rendering="crispEdges" aria-hidden="true">
  <g fill="#fff">
    <rect x="1" y="0" width="3" height="3"/>
    <rect x="8" y="0" width="3" height="3"/>
    <rect x="0" y="2" width="12" height="8"/>
    <rect x="1" y="10" width="10" height="1"/>
  </g>
  <g fill="#365d96">
    <rect x="3" y="5" width="1" height="2"/>
    <rect x="8" y="5" width="1" height="2"/>
    <rect x="5" y="8" width="2" height="1"/>
  </g>
  <g fill="#f4a8c8">
    <rect x="1" y="7" width="2" height="1"/>
    <rect x="9" y="7" width="2" height="1"/>
  </g>
  <g fill="#91b8ed">
    <rect x="10" y="0" width="1" height="3"/>
    <rect x="12" y="0" width="1" height="3"/>
  </g>
  <rect x="11" y="1" width="1" height="1" fill="#527db8"/>
</svg>`;

document.querySelectorAll(".kitty-slot").forEach(el => {
  el.innerHTML = KITTY;
});


// =====================================
// PIXEL CONFETTI + FLOATING HEARTS
// =====================================
const cv = $("fx");
const cx = cv.getContext("2d");

let bits = [];

const fit = () => {
  cv.width = innerWidth;
  cv.height = innerHeight;
};

fit();
addEventListener("resize", fit);

function burst(x = innerWidth / 2, y = innerHeight / 2, n = 70) {
  const colors = [
    "#91b8ed",
    "#ffd77d",
    "#ffffff",
    "#f4a8c8",
    "#527db8"
  ];

  const wasIdle = bits.length === 0;

  for (let i = 0; i < n; i++) {
    bits.push({
      x,
      y,
      vx: (Math.random() - .5) * 12,
      vy: Math.random() * -12 - 2,
      s: 4 + (Math.random() * 6 | 0),
      c: colors[i % 5],
      l: 90 + Math.random() * 40
    });
  }

  if (wasIdle) requestAnimationFrame(loop);
}

function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);

  bits = bits.filter(b => b.l-- > 0);

  bits.forEach(b => {
    b.x += b.vx;
    b.y += b.vy;
    b.vy += .35;
    b.vx *= .99;

    cx.globalAlpha = Math.min(1, b.l / 30);
    cx.fillStyle = b.c;
    cx.fillRect(b.x | 0, b.y | 0, b.s, b.s);
  });

  if (bits.length) requestAnimationFrame(loop);
}

addEventListener("click", e => {
  burst(e.clientX, e.clientY, 12);
});

setInterval(() => {
  if (document.hidden) return;

  const s = document.createElement("span");

  s.textContent = ["♡", "✦", "✧", "♥"][Math.random() * 4 | 0];

  s.style.cssText = `
    left:${Math.random() * 100}vw;
    font-size:${12 + Math.random() * 16}px;
    animation-duration:${6 + Math.random() * 6}s
  `;

  $("floaters").appendChild(s);

  setTimeout(() => s.remove(), 12500);
}, 800);


// =====================================
// BOUNCING TITLE LETTERS
// =====================================
const h1 = document.querySelector(".home-hero h1");

let li = 0;

h1.innerHTML = "Happy Birthday".split(" ").map(w =>
  `<em class="w" style="font-style:normal">${
    [...w].map(c =>
      `<b style="--i:${li++}">${c}</b>`
    ).join("")
  }</em>`
).join(" ") + "<span>!</span>";


// =====================================
// GENTLE SCROLL REVEALS
// =====================================
const io = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  });
}, { threshold: .15 });

document.querySelectorAll(
  ".birthday-photo,.countdown-card,.pixel-cake-home,.choice-card"
).forEach((el, i) => {
  el.classList.add("rv");
  el.style.transitionDelay =
    `${(i % 2) * .12}s,${(i % 2) * .12}s,0s,0s,0s`;

  io.observe(el);
});


// =====================================
// COUNTDOWN
// =====================================
function updateCountdown() {
  const now = new Date();
  const y = now.getFullYear();
  const m = CONFIG.birthdayMonth;
  const d = CONFIG.birthdayDay;

  const month = new Date(2000, m).toLocaleString(
    "en",
    { month: "long" }
  );

  const keys = ["Days", "Hours", "Minutes", "Seconds"];

  if (now.getMonth() === m && now.getDate() === d) {
    keys.forEach(k => {
      $("count" + k).textContent = "00";
    });

    $("countdownNote").textContent = "🎉 today is your day! 🎉";
    return;
  }

  let b = new Date(y, m, d);

  if (now >= b) {
    b = new Date(y + 1, m, d);
  }

  const s = Math.floor((b - now) / 1000);

  const v = [
    s / 86400 | 0,
    s / 3600 % 24 | 0,
    s / 60 % 60 | 0,
    s % 60
  ];

  keys.forEach((k, i) => {
    $("count" + k).textContent = String(v[i]).padStart(2, "0");
  });

  $("countdownNote").textContent = `${month} ${d} ♡`;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// =====================================
// CAKE AND CANDLES
// =====================================
let candleState = "unlit";

const cakeArt = $("cakePageArt");
const cakeBtn = $("candleControl");
const cakeInstruction = $("cakeInstruction");
const cakeTapLabel = $("cakeTapLabel");
const wishPanel = $("wishPanel");

function resetCake() {
  candleState = "unlit";

  cakeArt.classList.remove("is-lit", "is-blown");

  wishPanel.hidden = true;

  cakeInstruction.textContent = "Tap the cake to light your candles!";
  cakeTapLabel.textContent = "✦ tap the cake ✦";

  $("wishStatus").textContent = "";
  $("wishSubmit").disabled = false;
  $("wishSubmit").textContent = "Send my wish ♡";
}

cakeBtn.addEventListener("click", () => {
  cakeBtn.classList.remove("pop");
  void cakeBtn.offsetWidth;
  cakeBtn.classList.add("pop");

  if (candleState === "unlit") {
    candleState = "lit";

    cakeArt.classList.add("is-lit");

    cakeInstruction.textContent = "Your candles are glowing! ♡";
    cakeTapLabel.textContent = "✦ tap again to blow them out ✦";

  } else if (candleState === "lit") {
    candleState = "blown";

    cakeArt.classList.remove("is-lit");
    cakeArt.classList.add("is-blown");

    cakeInstruction.textContent = "YAY! Make your birthday wish ♡";
    cakeTapLabel.textContent = "✧ your wish is ready ✧";

    wishPanel.hidden = false;

    const r = cakeArt.getBoundingClientRect();

    burst(r.left + r.width / 2, r.top + 30, 110);

    setTimeout(() => {
      wishPanel.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 500);

  } else {
    resetCake();
  }
});


// =====================================
// SEND THE BIRTHDAY WISH
// =====================================
$("wishForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const wish = $("wishInput").value.trim();
  const email = CONFIG.wishReceiverEmail.trim();

  if (!wish) return;

  if (!email || email === "YOUR_EMAIL@example.com") {
    $("wishStatus").textContent = "Add your email in CONFIG first!";
    return;
  }

  const btn = $("wishSubmit");

  btn.disabled = true;
  btn.textContent = "Sending...";

  $("wishStatus").textContent = "";

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(email)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: CONFIG.name,
          message: wish,
          _subject: `A birthday wish from ${CONFIG.name}!`,
          _captcha: "false"
        })
      }
    );

    const result = await response.json();

    if (!response.ok || result.success === "false") {
      throw new Error(
        result.message || "The message could not be sent."
      );
    }

    $("wishStatus").textContent = "Your wish has been sent! ♡";
    $("wishInput").value = "";

    burst(innerWidth / 2, innerHeight / 2, 160);

    setTimeout(() => {
      showScreen(homeScreen);
      resetCake();
    }, 2200);

  } catch (error) {
    $("wishStatus").textContent =
      "Couldn't send: " +
      (error.message || "please try again") +
      " (check spam for FormSubmit's confirmation email)";

    btn.disabled = false;
    btn.textContent = "Send my wish ♡";
  }
});


// =====================================
// THE LETTER: ENVELOPE → PAPER → TYPED PARTS
// =====================================
const letterSections = $("letterSections");
const foldButton = $("foldButton");

const envelope = $("envelope");
const letter = $("letter");

let openedSections = 0;
let timer = null;
let finishTyping = null;


// Build the letter from CONFIG
function buildLetter() {
  letterSections.innerHTML = "";

  CONFIG.letterSections.forEach((section, index) => {
    const article = document.createElement("article");

    article.className = "letter-section";

    const heading = document.createElement("h3");

    heading.textContent = section.title;

    article.appendChild(heading);

    const lines = [
      ...section.paragraphs,
      index === CONFIG.letterSections.length - 1
        ? `With love, ${CONFIG.from} ♡`
        : "♡"
    ];

    lines.forEach(text => {
      const p = document.createElement("p");

      p.dataset.t = text;

      article.appendChild(p);
    });

    letterSections.appendChild(article);
  });
}


// Type a section letter by letter
function typeSection(sec) {
  const ps = [...sec.querySelectorAll("p")];

  let pi = 0;
  let ci = 0;

  const done = () => {
    clearInterval(timer);

    ps.forEach(p => {
      p.textContent = p.dataset.t;
      p.classList.remove("typing");
    });

    finishTyping = null;
  };

  ps.forEach(p => {
    p.textContent = "";
  });

  finishTyping = done;

  timer = setInterval(() => {
    const p = ps[pi];

    if (!p) return done();

    p.classList.add("typing");

    p.textContent = p.dataset.t.slice(0, ++ci);

    if (ci >= p.dataset.t.length) {
      p.classList.remove("typing");
      pi++;
      ci = 0;
    }
  }, 22);
}


// Reset the letter
function resetLetter() {
  clearInterval(timer);
  finishTyping = null;

  openedSections = 0;

  document.querySelectorAll(".letter-section").forEach(s => {
    s.classList.remove("open");
  });

  envelope.classList.remove("open", "gone");

  letter.hidden = true;

  $("envHint").hidden = false;

  foldButton.textContent = "Unfold the next part →";
  foldButton.style.display = "block";
}


// Open the envelope
function openEnvelope() {
  if (envelope.classList.contains("open")) return;

  envelope.classList.add("open");

  $("envHint").hidden = true;

  setTimeout(() => {
    envelope.classList.add("gone");

    letter.hidden = false;

    burst(innerWidth / 2, innerHeight / 3, 80);
  }, 1700);
}

envelope.addEventListener("click", openEnvelope);

envelope.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openEnvelope();
  }
});


// Unfold the next part
function openNextFold() {
  if (finishTyping) {
    finishTyping();
    return;
  }

  const sections = document.querySelectorAll(".letter-section");

  if (openedSections < sections.length) {
    const sec = sections[openedSections];

    sec.classList.add("open");

    typeSection(sec);

    setTimeout(() => {
      sec.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 250);

    openedSections++;

    if (openedSections === sections.length) {
      foldButton.textContent = "Click to fold 😼";

      burst(innerWidth / 2, innerHeight / 2, 60);
    }

  } else {
    resetLetter();
  }
}

foldButton.addEventListener("click", openNextFold);


// =====================================
// INITIALIZE
// =====================================
buildLetter();
resetLetter();
