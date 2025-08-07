document.addEventListener("DOMContentLoaded", () => {
  // form things
  const overlay = document.getElementById("overlay");
  const closeBtn = document.querySelector(".close_button");
  const form = document.getElementById("postForm");

  const input_title = document.getElementById("title");
  const input_description = document.getElementById("description");
  const submitBtn = document.getElementById("submitBtn");

  const updateButtons = document.querySelectorAll(".update");

  updateButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Set form data
      input_title.value = btn.dataset.title;
      input_description.value = btn.dataset.description;

      overlay.style.display = "flex";

      // Update form action and method
      form.action = `/home/update/${btn.dataset.id}?_method=PUT`;

      // Optional: Change submit button label
      submitBtn.textContent = "Update";
    });
  });

  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";

    // Clear fields
    input_title.value = "";
    input_description.value = "";

    // Reset form back to create mode
    form.action = "/home/new";
    submitBtn.textContent = "Post";
  });

  // Reset form to "create" after submit (just in case)
  form.addEventListener("submit", () => {
    setTimeout(() => {
      form.action = "/home/new";
      submitBtn.textContent = "Post";
    }, 3000);
  });
});
