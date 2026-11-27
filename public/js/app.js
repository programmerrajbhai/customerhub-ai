const tabButtons = document.querySelectorAll(".tab-btn");
const sections = document.querySelectorAll(".view-section");

function switchTab(targetId) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === targetId);
  });

  sections.forEach((sec) => {
    sec.classList.toggle("active", sec.id === targetId);
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    switchTab(btn.dataset.target);
  });
});

// Inbox Thread Switcher & Quick Reply
const threads = document.querySelectorAll(".thread-item");
const chatName = document.getElementById("chat-contact-name");
const chatMessages = document.getElementById("chat-messages");
const replyInput = document.getElementById("reply-input");
const sendReplyBtn = document.getElementById("send-reply-btn");

threads.forEach((thread) => {
  thread.addEventListener("click", () => {
    threads.forEach((t) => t.classList.remove("active"));
    thread.classList.add("active");
    chatName.textContent = thread.dataset.name;
  });
});

function sendMessage() {
  const text = replyInput.value.trim();
  if (!text) return;

  const bubble = document.createElement("div");
  bubble.className = "msg msg-out";
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  replyInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendReplyBtn.addEventListener("click", sendMessage);
replyInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// AI Receptionist Save Feedback
const saveAiBtn = document.getElementById("save-ai-btn");
const aiStatusText = document.getElementById("ai-save-status");

saveAiBtn.addEventListener("click", () => {
  aiStatusText.textContent = "✓ AI Receptionist settings saved successfully.";
});