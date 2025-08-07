document.addEventListener("DOMContentLoaded", () => {
  const deleteButtons = document.querySelectorAll(".delete");

  deleteButtons.forEach((del_btn) => {
    const post_id = del_btn.dataset.id;

    const confirmation_container = document.getElementById("confirmation");
    const yes_btn = document.getElementById("yes");
    const cancel_btn = document.getElementById("cancel");
    const del_form = document.getElementById("delete_form");

    del_btn.addEventListener("click", () => {
      confirmation_container.style.display = "block";
      del_form.action = `/home/delete/${post_id}?_method=DELETE`;
      del_form.method = "POST";
    });

    cancel_btn.addEventListener("click", () => {
      confirmation_container.style.display = "none";
      del_form.action = "";
      del_form.method = "";
    });
  });
});
