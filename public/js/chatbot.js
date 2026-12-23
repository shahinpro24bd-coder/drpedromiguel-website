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
  // Instant local answers for common questions (same facts as the server);
  // anything personal/complex or a context follow-up goes to the AI.
  function localAnswer(q) {
    var s = q.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    if (!s || s.length > 160) return null;
    if (/\b(diabetes|embaraz|pregnan|medic|alerg|allerg|fiebre|fever|hinch|swell|sangr|bleed|infeccion|infection|garantia|guarantee|descuento|discount|compar|versus|despues de|after my|ayer|yesterday|seguro|insurance|financ|por que|why|diferencia|difference|riesgo|risk|grind|brux|rechino|aprieto|break|romper|recommend|recomienda|instead|noche|night|miedo|afraid|scared)\b/.test(s)) return null;
    if (/^(y|pero|entonces|eso|ese|esa|and|but|so|that|it|what about|how about)\b/.test(s)) return null;
    function has() { for (var i = 0; i < arguments.length; i++) if (s.indexOf(arguments[i]) > -1) return true; return false; }
    var WA = "+1 954-372-3940";
    if (/^(hola|buenas|buenos dias|buenas tardes|hello|hi|hey|good morning|good afternoon)$/.test(s))
      return es ? "¡Hola! Soy el asistente del Dr. Pedro Miguel. ¿Qué te gustaría saber? Puedo ayudarte con implantes, diseño de sonrisa, dolor dental o agendar tu cita." : "Hi! I'm Dr. Pedro Miguel's assistant. What would you like to know? I can help with implants, smile design, tooth pain, or booking your appointment.";
    if (has("gracias", "thank"))
      return es ? "¡Con gusto! Si necesitas algo más, escríbenos por WhatsApp al " + WA + "." : "You're welcome! If you need anything else, message us on WhatsApp at " + WA + ".";
    if (has("horario", "hours", "open", "close", "cuando abren", "sabado", "saturday") && !has("cita", "appointment"))
      return es ? "Atendemos de lunes a viernes de 9:00 a.m. a 6:00 p.m., y los sábados de 9:00 a.m. a 2:00 p.m. con cita previa, en Svelta Dental Design, 4950 SW 8th Street, Miami. ¿Quieres que te ayudemos a agendar?" : "We are open Monday to Friday, 9:00 a.m. to 6:00 p.m., and Saturdays 9:00 a.m. to 2:00 p.m. by appointment, at Svelta Dental Design, 4950 SW 8th Street, Miami. Would you like help booking a visit?";
    if (has("donde", "ubicacion", "direccion", "address", "location", "where are", "como llegar"))
      return es ? "Estamos en Svelta Dental Design, 4950 SW 8th Street, Miami, FL. El Dr. Pedro Miguel también atiende pacientes de Fort Lauderdale y Plantation. ¿Quieres agendar una cita?" : "We are at Svelta Dental Design, 4950 SW 8th Street, Miami, FL. Dr. Pedro Miguel also sees patients from Fort Lauderdale and Plantation. Would you like to book an appointment?";
    if (has("cita", "agendar", "reservar", "appointment", "book", "schedule"))
      return es ? "¡Claro! La forma más rápida de agendar es por WhatsApp al " + WA + ": dinos tu nombre, qué necesitas y el día que prefieres, y te confirmamos la hora. Atendemos lun-vie 9-6 y sáb 9-2 con cita." : "Of course! The fastest way to book is WhatsApp at " + WA + ": send your name, what you need, and your preferred day, and we will confirm the time. We are open Mon-Fri 9-6 and Sat 9-2 by appointment.";
    if (has("precio", "cuesta", "cuanto vale", "costo", "price", "cost", "how much", "fee"))
      return es ? "El precio depende de cada caso y de la evaluación, por eso no damos una cifra sin verte. Escríbenos por WhatsApp al " + WA + " o agenda una valoración y te damos un presupuesto exacto, sin compromiso." : "The price depends on each case and the examination, so we do not quote a figure sight unseen. Message us on WhatsApp at " + WA + " or book an evaluation and we will give you an exact quote, no obligation.";
    if (has("whatsapp", "telefono", "phone", "contacto", "contact", "llamar", "call you", "instagram"))
      return es ? "Puedes escribirnos por WhatsApp al " + WA + " y seguir al doctor en Instagram: @dr.pedromigueldmd. ¿En qué te ayudamos?" : "You can message us on WhatsApp at " + WA + " and follow the doctor on Instagram: @dr.pedromigueldmd. How can we help?";
    if (has("duele", "dolor", "muela", "tooth hurts", "toothache", "tooth pain", "emergencia", "emergency", "urgente", "urgent"))
      return es ? "Siento que estés con dolor. Escríbenos ahora por WhatsApp al " + WA + " para atenderte lo antes posible. Mientras tanto evita masticar de ese lado y no te automediques sin indicación. ¿El dolor es constante o solo al morder o con frío/calor?" : "I'm sorry you're in pain. Message us now on WhatsApp at " + WA + " so we can help you as soon as possible. Meanwhile avoid chewing on that side and do not self-medicate without guidance. Is the pain constant, or only when biting or with hot/cold?";
    if (has("implante", "implant", "all on", "allon"))
      return es ? "El Dr. Pedro Miguel realiza implantes dentales y rehabilitaciones completas All-on-X. El tratamiento suele tomar algunos meses entre la colocación y la corona final, según la cicatrización y si necesitas injerto óseo. ¿Te falta un diente o varios?" : "Dr. Pedro Miguel places dental implants and full-arch All-on-X rehabilitations. Treatment usually takes a few months from placement to the final crown, depending on healing and whether bone grafting is needed. Are you missing one tooth or several?";
    if (has("carilla", "veneer", "diseno de sonrisa", "smile design", "sonrisa"))
      return es ? "El diseño de sonrisa y las carillas son una de las especialidades del Dr. Pedro Miguel: primero evaluamos tu sonrisa y te mostramos el plan antes de empezar. ¿Buscas un cambio completo o corregir algo puntual?" : "Smile design and veneers are one of Dr. Pedro Miguel's specialties: we first evaluate your smile and show you the plan before starting. Are you looking for a full change or to fix something specific?";
    if (has("blanqueamiento", "whitening", "blanquear"))
      return es ? "Sí, hacemos blanqueamiento dental profesional. Antes revisamos que tus dientes y encías estén sanos para que el resultado sea seguro y dure. ¿Quieres agendar una valoración?" : "Yes, we offer professional teeth whitening. We first check that your teeth and gums are healthy so the result is safe and lasting. Would you like to book an evaluation?";
    if (has("corona", "crown", "puente", "bridge"))
      return es ? "Sí, el Dr. Pedro Miguel realiza coronas y puentes para restaurar dientes dañados o completar implantes. El material ideal depende de tu caso. ¿La corona sería sobre un diente natural o sobre un implante?" : "Yes, Dr. Pedro Miguel makes crowns and bridges to restore damaged teeth or finish implants. The ideal material depends on your case. Would the crown go on a natural tooth or on an implant?";
    if (has("endodoncia", "root canal", "nervio"))
      return es ? "Sí, hacemos tratamiento de conducto (endodoncia) para salvar dientes con infección o dolor profundo. Si tienes dolor fuerte, escríbenos por WhatsApp al " + WA + " para verte pronto." : "Yes, we perform root canal therapy to save teeth with infection or deep pain. If you are in strong pain, message us on WhatsApp at " + WA + " so we can see you soon.";
    if (has("extraccion", "sacar la muela", "muela del juicio", "wisdom", "extraction"))
      return es ? "Sí, el Dr. Pedro Miguel realiza extracciones, incluyendo muelas del juicio. Primero evaluamos con radiografía para hacerlo de forma segura. ¿Te está doliendo alguna muela?" : "Yes, Dr. Pedro Miguel performs extractions, including wisdom teeth. We first evaluate with an X-ray to do it safely. Is a tooth bothering you?";
    if (has("servicio", "tratamiento", "service", "treatment", "que hacen", "what do you do"))
      return es ? "Ofrecemos implantes y All-on-X, injerto óseo, diseño de sonrisa y carillas, coronas y puentes, endodoncia, extracciones y muelas del juicio, salud de encías, blanqueamiento y odontología general y familiar. ¿Qué tratamiento te interesa?" : "We offer implants and All-on-X, bone grafting, smile design and veneers, crowns and bridges, root canal therapy, extractions and wisdom teeth, gum health, whitening, and general and family dentistry. Which treatment are you interested in?";
    if (has("experiencia", "experience", "quien es", "who is", "anos", "years", "estudio", "education"))
      return es ? "El Dr. Pedro Miguel Cruz, DMD, es dentista general con 13 años transformando sonrisas en el sur de la Florida. Se formó en la Universidad de Ciencias Médicas de Holguín y en la Escuela de Medicina Dental de la Universidad de Puerto Rico, y es miembro de la South Florida District Dental Association." : "Dr. Pedro Miguel Cruz, DMD, is a general dentist with 13 years transforming smiles in South Florida. He trained at Universidad de Ciencias Medicas de Holguin and the University of Puerto Rico School of Dental Medicine, and is a member of the South Florida District Dental Association.";
    return null;
  }
  function send() {
    var t = input.value.trim();
    if (!t) return;
    input.value = "";
    add(t, "user");
    history.push({ role: "user", text: t });
    var local = localAnswer(t);
    if (local) {
      add(local, "bot");
      history.push({ role: "assistant", text: local });
      return;
    }
    var typing = add(es ? "Escribiendo..." : "Typing...", "bot typing");
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 9000);
    // If no AI words arrive within 5.5s, stop waiting and show a useful answer.
    var slowTimer = setTimeout(function () { if (!shown.trim() && ctrl) ctrl.abort(); }, 5500);
    var shown = "";
    function finish(reply) {
      clearTimeout(timer);
      clearTimeout(slowTimer);
      var text = (reply || "").trim() || (es ? "Perdón, algo falló. Escríbenos por WhatsApp al +1 954-372-3940." : "Sorry, something failed. Message us on WhatsApp at +1 954-372-3940.");
      typing.className = "pm-msg bot";
      typing.textContent = text;
      history.push({ role: "assistant", text: text });
      msgs.scrollTop = msgs.scrollHeight;
    }
    fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-6), lang: es ? "es" : "en", stream: true }),
      signal: ctrl ? ctrl.signal : undefined,
    })
      .then(function (r) {
        var type = r.headers.get("content-type") || "";
        if (type.indexOf("application/json") > -1 || !r.body || !r.body.getReader) {
          return r.text().then(function (body) {
            try { finish(JSON.parse(body).reply); } catch (e) { finish(body); }
          });
        }
        var reader = r.body.getReader();
        var decoder = new TextDecoder();
        function pump() {
          return reader.read().then(function (res) {
            if (res.done) { finish(shown); return; }
            shown += decoder.decode(res.value, { stream: true });
            if (shown.trim()) {
              typing.className = "pm-msg bot";
              typing.textContent = shown;
              msgs.scrollTop = msgs.scrollHeight;
            }
            return pump();
          });
        }
        return pump();
      })
      .catch(function () { finish(shown); });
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
