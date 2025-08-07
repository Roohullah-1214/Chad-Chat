document.addEventListener("DOMContentLoaded", () => {
  const viewButtons = document.querySelectorAll(".view");

  const closeBtn = document.querySelector(".single_close_button");
  const card_container = document.getElementById("card_cont");
  const name_container = document.getElementById("single_name");
  const date_container = document.getElementById("single_date");
  const title_container = document.getElementById("single_title");
  const description_container = document.getElementById("single_desc");

  viewButtons.forEach((view_btn) => {
    view_btn.addEventListener("click", () => {
      const post_name = view_btn.dataset.name;
      const post_date = view_btn.dataset.date;
      const post_title = view_btn.dataset.title;
      const post_description = view_btn.dataset.description;

      name_container.innerText = post_name;
      date_container.innerText = post_date;
      title_container.innerText = post_title;
      description_container.innerText = post_description;

      card_container.style.display = "block";
    });

    closeBtn.addEventListener("click", () => {
      name_container.innerText = "";
      date_container.innerText = "";
      title_container.innerText = "";
      description_container.innerText = "";

      card_container.style.display = "none";
    });
  });
});
