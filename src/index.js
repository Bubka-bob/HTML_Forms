import "./css/style.css";

document.querySelector(".btn").addEventListener("click", function () {
  const title = this.dataset.popoverTitle;
  const content = this.dataset.popoverContent;

  let popover = document.querySelector(".popover");

  if (!popover) {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
          <div class="popover">
            <div class="popover-title">${title}</div>
            <div class="popover-content">${content}</div>
          </div>
        `,
    );
    popover = document.querySelector(".popover");
  }

  const buttonRect = this.getBoundingClientRect();
  popover.style.top = `${buttonRect.top - popover.offsetHeight - 105}px`;
  popover.style.left = `${buttonRect.left + this.offsetWidth / 2}px`;

  if (popover.style.display === "block") {
    popover.style.display = "none";
  } else {
    popover.style.display = "block";
  }
});
