(function () {
  var es = (document.documentElement.lang || "es").indexOf("es") === 0;
  var history = [];
  var btn = document.createElement("button");
  btn.className = "pm-chat-btn";
  btn.setAttribute("aria-label", "Chat");
  btn.innerHTML = '<i class="fas fa-comments"></i>';
  var box = document.createElement("div");
  box.className = "pm-chat-box";
  box.innerHTML =
    '<div class="pm-chat-head"><img src="/img/pm-logo.png" alt=""><div><strong>Dr. Pedro Miguel</strong><span>' +
    (es ? "Asistente en línea" : "Online assistant") +
    '</span></div><button class="pm-chat-close" aria-label="Close">&times;</button></div>' +
    '<div class="pm-chat-msgs"></div><div class="pm-chips"></div>' +
    '<div class="pm-chat-input"><input type="text" placeholder="' +
    (es ? "Escribe tu pregunta..." : "Type your question...") +
    '"><button aria-label="Send"><i class="fas fa-paper-plane"></i></button></div>';
  document.body.appendChild(btn);
  document.body.appendChild(box);
  var msgs = box.querySelector(".pm-chat-msgs");
  var chips = box.querySelector(".pm-chips");
  (es ? ["Implantes dentales", "Me duele un diente", "Quiero una cita"] : ["Dental implants", "My tooth hurts", "Book appointment"]).forEach(function (c) {
    var b = document.createElement("button");
    b.textContent = c;
    b.onclick = function () { input.value = c; send(); };
    chips.appendChild(b);
  });
  var input = box.querySelector("input");
  function add(text, who) {
    var d = document.createElement("div");
    d.className = "pm-msg " + who;
    d.textContent = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function greet() {
    if (history.length) return;
    var g = es
      ? "¡Hola! 👋 Soy el asistente del Dr. Pedro Miguel. ¿Qué te gustaría saber? Puedo ayudarte con implantes, diseño de sonrisa, dolor dental o agendar tu cita 😊"
      : "Hi there! 👋 I'm Dr. Pedro Miguel's assistant. What would you like to know? I can help with implants, smile design, tooth pain, or booking your appointment 😊";
    add(g, "bot");
    history.push({ role: "assistant", text: g });
  }
  btn.onclick = function () {
    var b = document.querySelector(".pm-bubble");
    if (b) b.remove();
    box.classList.toggle("open");
    if (box.classList.contains("open")) { greet(); input.focus(); }
  };
  box.querySelector(".pm-chat-close").onclick = function () { box.classList.remove("open"); };
  function send() {
    var t = input.value.trim();
    if (!t) return;
    input.value = "";
    add(t, "user");
    history.push({ role: "user", text: t });
    var typing = add(es ? "Escribiendo..." : "Typing...", "bot typing");
    fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: history }),
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        typing.remove();
        add(d.reply, "bot");
        history.push({ role: "assistant", text: d.reply });
      })
      .catch(function () {
        typing.remove();
        add(es ? "Perdón, algo falló. Escríbenos por WhatsApp al +1 954-372-3940." : "Sorry, something failed. Message us on WhatsApp at +1 954-372-3940.", "bot");
      });
  }
  box.querySelector(".pm-chat-input button").onclick = send;
  if (window.visualViewport) {
    var syncKb = function () {
      var vh = window.visualViewport.height;
      box.style.setProperty("--pm-vh", vh + "px");
      box.classList.toggle("kb", window.innerHeight - vh > 120);
      msgs.scrollTop = msgs.scrollHeight;
    };
    window.visualViewport.addEventListener("resize", syncKb);
    input.addEventListener("focus", function () { setTimeout(syncKb, 300); });
    input.addEventListener("blur", function () { box.classList.remove("kb"); });
  }
  var bubble = document.createElement("div");
  bubble.className = "pm-bubble";
  bubble.innerHTML = (es ? "¡Hola! 👋 ¿Qué te gustaría saber?" : "Hi! 👋 What would you like to know?") + '<button aria-label="Close">&times;</button>';
  document.body.appendChild(bubble);
  bubble.onclick = function (e) {
    if (e.target.tagName === "BUTTON") { bubble.remove(); return; }
    bubble.remove();
    box.classList.add("open");
    greet();
    input.focus();
  };
  setTimeout(function () {
    bubble.classList.add("show");
    setTimeout(function () { bubble.classList.remove("show"); }, 5000);
  }, 1800);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") send(); });
})();
