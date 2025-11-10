/* globals describe it beforeEach expect */
import "@testing-library/jest-dom";

describe("Popover Interaction", () => {
  beforeEach(() => {
    // Добавляем HTML разметку нашего компонента перед каждым тестом
    document.body.innerHTML = `
      <div class="popover-container">
        <button type="button" class="btn" data-popover-title="Popover title" data-popover-content="And here's some amazing content. It's very engaging. Right?">Click to toggle popover</button>
      </div>
    `;

    // Получаем ссылку на кнопку триггер и добавляем обработчик кликов
    const triggerButton = document.querySelector(".btn");

    triggerButton.addEventListener("click", () => {
      const title = triggerButton.dataset.popoverTitle;
      const content = triggerButton.dataset.popoverContent;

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

      const buttonRect = triggerButton.getBoundingClientRect();
      popover.style.top = `${buttonRect.top - popover.offsetHeight - 105}px`;
      popover.style.left = `${buttonRect.left + triggerButton.offsetWidth / 2}px`;

      if (popover.style.display === "block") {
        popover.style.display = "none";
      } else {
        popover.style.display = "block";
      }
    });
  });

  it("should create a new popover element on first click", () => {
    const triggerButton = document.querySelector(".btn");
    const initialPopoverCount = document.querySelectorAll(".popover").length;

    expect(initialPopoverCount).toBe(0); // Изначально поповер отсутствует

    triggerButton.click(); // Первый клик создаёт новый элемент

    const finalPopoverCount = document.querySelectorAll(".popover").length;
    expect(finalPopoverCount).toBe(1); // После первого клика появляется один элемент
  });

  it("should display the popover after first click", () => {
    const triggerButton = document.querySelector(".btn");

    triggerButton.click(); // Создаем поповер

    const popover = document.querySelector(".popover"); // Получаем свежую ссылку на созданный элемент
    expect(popover.style.display).toBe("block"); // Поповер отображается после первого клика
  });

  it("should hide the existing popover on second click", () => {
    const triggerButton = document.querySelector(".btn");

    triggerButton.click(); // Показываем поповер первым кликом
    triggerButton.click(); // Скрываем поповер вторым кликом

    const popover = document.querySelector(".popover"); // Пересоздаем ссылку на элемент после операции
    expect(popover.style.display).toBe("none"); // Поповер скрыт после второго клика
  });
});
