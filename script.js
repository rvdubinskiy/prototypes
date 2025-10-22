const chat = document.getElementById("chat");
const form = document.getElementById("composer-form");
const input = document.getElementById("composer-input");

const responses = [
  {
    keywords: ["ps5", "tv", "oled"],
    reply:
      "Для PS5 рекомендую модели с HDMI 2.1, частотой 120 Гц и поддержкой VRR. Могу подсказать лучшие варианты в вашем бюджете!",
  },
  {
    keywords: ["budget", "дешевле", "cheap"],
    reply:
      "Если хотите сэкономить, берите яркий QLED с хорошим апскейлингом — например, Samsung QN85C или TCL C845.",
  },
  {
    keywords: ["hi", "привет", "hello"],
    reply:
      "Привет! Я помогу подобрать электронику под ваши задачи. Расскажите, что ищете?",
  },
];

function createBubble(text, role = "user") {
  const bubble = document.createElement("div");
  bubble.className = `bubble bubble--${role}`;
  bubble.textContent = text;
  return bubble;
}

function appendMessage(text, role) {
  const wrapper = document.createElement("section");
  wrapper.className = "message message--simple";
  wrapper.appendChild(createBubble(text, role));
  chat.appendChild(wrapper);
  chat.scrollTo({ top: chat.scrollHeight, behavior: "smooth" });
}

function findResponse(text) {
  const normalized = text.toLowerCase();
  for (const { keywords, reply } of responses) {
    if (keywords.some((keyword) => normalized.includes(keyword))) {
      return reply;
    }
  }
  return "Я уточню ещё пару параметров и пришлю персональный подбор.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  appendMessage(value, "user");
  input.value = "";

  setTimeout(() => {
    appendMessage(findResponse(value), "assistant");
  }, 400);
});
