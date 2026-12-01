// Сразу читает сохранённую тему, чтобы применить её до отрисовки страницы.
(function initTheme() {
  // Получает ранее выбранную тему из локального хранилища браузера.
  const theme = localStorage.getItem('theme');
  // Если тема уже выбиралась, восстанавливает её на корневом элементе страницы.
  if (theme) {
    // Применяет сохранённый класс темы и сохраняет текущее значение.
    setTheme(theme);
  }
})();

// Ждёт построения HTML, чтобы найти кнопки и назначить им обработчики.
document.addEventListener('DOMContentLoaded', () => {
  // Находит класс темы у корневого элемента и оставляет только название темы.
  const currentTheme = [...document.documentElement.classList]
    .find((cn) => cn.startsWith('theme-'))
    ?.replace('theme-', '');
  // Собирает кнопки «День», «Авто» и «Неон» в массив.
  const themeButtons = [
    ...document.querySelectorAll('.header__theme-menu-button'),
  ];
  // Отмечает выбранную тему и отключает её кнопку.
  setActiveButton(themeButtons, currentTheme);

  // Перебирает кнопки, чтобы каждой назначить реакцию на нажатие.
  themeButtons.forEach((button) => {
    // При нажатии определяет тип кнопки и применяет выбранную тему.
    button.addEventListener('click', () => {
      // Берёт часть класса после _type_: light, auto или dark.
      const chosenTheme = [...button.classList]
        .find((cn) => cn.includes('_type_'))
        .split('_type_')[1];
      // Меняет класс темы на странице и записывает выбор в браузер.
      setTheme(chosenTheme);
      // Обновляет вид кнопок, чтобы текущая тема была отмечена.
      setActiveButton(themeButtons, chosenTheme);
    });
  });
});

// Применяет тему, добавляя её имя в класс элемента html.
function setTheme(theme) {
  // Удаляет прежнюю тему, чтобы два набора переменных не конфликтовали.
  document.documentElement.className = '';
  // Добавляет класс theme-light, theme-auto или theme-dark.
  document.documentElement.classList.add(`theme-${theme}`);
  // Запоминает выбор между перезагрузками страницы.
  localStorage.setItem('theme', theme);
}

// Отмечает выбранную кнопку и блокирует её до смены темы.
function setActiveButton(buttonsArray, theme) {
  // Сначала возвращает все кнопки в доступное и невыбранное состояние.
  buttonsArray.forEach((button) => {
    // Убирает оформление активной темы.
    button.classList.remove('header__theme-menu-button_active');
    // Снова разрешает нажимать кнопку.
    button.removeAttribute('disabled');
  });
  // Ищет кнопку, чей тип совпадает с текущей темой.
  const target = buttonsArray.find((button) =>
    button.classList.contains(`header__theme-menu-button_type_${theme}`)
  );
  // Если кнопка найдена, отмечает её и делает недоступной для повторного выбора.
  if (target) {
    // Добавляет рамку активной темы.
    target.classList.add('header__theme-menu-button_active');
    // Отключает текущую кнопку, пока не будет выбрана другая тема.
    target.setAttribute('disabled', true);
  } else {
    // Если явная тема не задана, выбирает режим «Авто» по настройкам системы.
    const autoButton = document.querySelector(
      '.header__theme-menu-button_type_auto'
    );
    // Отмечает автоматический режим и отключает его кнопку.
    autoButton.classList.add('header__theme-menu-button_active');
    // Не позволяет повторно выбрать уже активный автоматический режим.
    autoButton.setAttribute('disabled', true);
  }
}
