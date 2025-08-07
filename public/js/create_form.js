document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("overlay");
  const createBtn = document.querySelector(".create_container");
  const closeBtn = document.querySelector(".close_button");

  createBtn.addEventListener("click", () => {
    overlay.style.display = "flex";
  });

  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
  });
});
