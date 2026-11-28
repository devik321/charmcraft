document.addEventListener("DOMContentLoaded", () => {
  const clickerImg = document.getElementById("clicker-img");
  const coinAmountElement = document.getElementById("coin-amount");

  // Загружаем монеты из localStorage (если нет — 0)
  let coins = parseInt(localStorage.getItem("charmcraft_coins")) || 0;
  coinAmountElement.textContent = coins;

  // Обработка клика по кликеру
  clickerImg.addEventListener("click", (event) => {
    // 1. Начисляем монеты и сохраняем
    coins += 10;
    localStorage.setItem("charmcraft_coins", coins);
    coinAmountElement.textContent = coins;

    // 2. Создаем визуальный эффект "+10"
    const floatingText = document.createElement("div");
    floatingText.textContent = "+10";
    floatingText.className = "floating-text";

    // Находим координаты картинки на экране
    const rect = clickerImg.getBoundingClientRect();

    // Рандомное смещение по X в пределах картинки
    const randomX = Math.random() * rect.width * 0.8;

    // Позиционируем текст чуть выше картинки
    floatingText.style.left = `${rect.left + randomX}px`;
    floatingText.style.top = `${rect.top + window.scrollY - 20}px`;

    document.body.appendChild(floatingText);

    // Удаляем текст через 1 секунду (когда анимация закончится)
    setTimeout(() => {
      floatingText.remove();
    }, 1000);
  });
});
