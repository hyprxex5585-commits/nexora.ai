
document.addEventListener("DOMContentLoaded", () => {
  console.log("NEXORA AI is ready!");

  const button = document.querySelector("#send-btn");
  const input = document.querySelector("#user-input");
  const messages = document.querySelector("#messages");

  if (!button || !input || !messages) return;

  button.addEventListener("click", () => {
    const text = input.value.trim();

    if (!text) return;

    const message = document.createElement("div");
    message.textContent = text;
    message.className = "user-message";

    messages.appendChild(message);
    input.value = "";
  });
});
