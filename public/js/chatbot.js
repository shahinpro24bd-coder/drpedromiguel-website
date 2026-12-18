(function () {
  var es = (document.documentElement.lang || "es").indexOf("es") === 0;
  var history = [];
  var btn = document.createElement("button");
  btn.className = "pm-chat-btn";
  btn.setAttribute("aria-label", "Chat");
  btn.innerHTML = '<i class="fas fa-comment-dots"></i>';
  var box = document.createElement("div");
  box.className = "pm-chat-box";
  box.innerHTML =
    '<div class="pm-chat-head"><img src="/img/pm-logo.png" alt=""><div><strong>Dr. Pedro Miguel</strong><span>' +
    (es ? "Asistente en línea" : "Online assistant") +
    '</span></div><button class="pm-chat-close" aria-label="Close">&times;</button></div>' +
    '<div class="pm-chat-msgs"></div>' +
    '<div class="pm-chat-input"><input type="text" placeholder="' +
    (es ? "Escribe tu pregunta..." : "Type your question...") +
    '"><button aria-label="Send"><i class="fas fa-paper-plane"></i></button></div>';
  document.body.appendChild(btn);
  document.body.appendChild(box);
  var msgs = box.querySelector(".pm-chat-msgs");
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
      ? "¡Hola! Soy el asistente del Dr. Pedro Miguel 😊 ¿En qué puedo ayudarte hoy? Implantes, diseño de sonrisa, dolor dental..."
      : "Hi! I'm Dr. Pedro Miguel's assistant 😊 How can I help you today? Implants, smile design, tooth pain...";
    add(g, "bot");
    history.push({ role: "assistant", text: g });
  }
  btn.onclick = function () {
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
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") send(); });
})();
