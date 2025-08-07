function showNotification(message) {
  const container = document.getElementById("notification");
  const icon = container.querySelector(".icon");
  const result = container.querySelector("h3");

  if (!container || !icon || !result) return;

  // Reset previous styles
  container.classList.remove("done", "error");

  if (message.type === "done") {
    container.classList.add("done");
    icon.innerText = "✅";
    result.innerText = message.text;
  } else if (message.type === "error") {
    container.classList.add("error");
    icon.innerText = "❌";
    result.innerText = message.text;
  } else {
    container.classList.add("error");
    icon.innerText = "❌";
    result.innerText = "An error occurred";
  }

  // Show notification
  container.style.display = "flex";

  // Hide after 3 seconds
  setTimeout(() => {
    container.classList.add("slide_out");
  }, 3000);

  setTimeout(() => {
    container.style.display = "none";
  }, 3300);
}
