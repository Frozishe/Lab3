// Передвизначений список зображень (константа-масив об'єктів).
// Зображення згенеровані як SVG (data URI), тому працюють без інтернету.
// Щоб використати власні картинки, замініть src на шлях, напр. "images/mountains.jpg".
function makeImage(emoji, color1, color2) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="${color1}"/><stop offset="1" stop-color="${color2}"/>` +
    `</linearGradient></defs>` +
    `<rect width="300" height="200" fill="url(#g)"/>` +
    `<text x="150" y="125" font-size="80" text-anchor="middle">${emoji}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const IMAGES = [
  { value: "mountains", label: "Гори",  src: makeImage("🏔️", "#93c5fd", "#1e3a8a") },
  { value: "sea",       label: "Море",  src: makeImage("🌊", "#67e8f9", "#0e7490") },
  { value: "forest",    label: "Ліс",   src: makeImage("🌲", "#86efac", "#166534") },
  { value: "city",      label: "Місто", src: makeImage("🏙️", "#fcd34d", "#9a3412") }
];

const form = document.getElementById("card-form");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const select = document.getElementById("image-select");
const cardsContainer = document.getElementById("cards");
const countEl = document.getElementById("cards-count");

// Заповнюємо select опціями з константи IMAGES
IMAGES.forEach(function (img) {
  const option = document.createElement("option");
  option.value = img.value;
  option.textContent = img.label;
  select.appendChild(option);
});

// Оновлення лічильника карток
function updateCount() {
  countEl.textContent = cardsContainer.children.length;
}

// Створення нової картки
function createCard(title, description, imageData) {
  const card = document.createElement("article");
  card.className = "card";

  const img = document.createElement("img");
  img.src = imageData.src;
  img.alt = imageData.label;

  const text = document.createElement("div");
  text.className = "card-text";
  const h3 = document.createElement("h3");
  h3.textContent = title;          // textContent — безпечно від XSS
  const p = document.createElement("p");
  p.textContent = description;
  text.append(h3, p);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Видалити";
  deleteBtn.addEventListener("click", function () {
    card.remove();
    updateCount();
  });

  card.append(img, text, deleteBtn);
  return card;
}

// Обробка відправки форми
form.addEventListener("submit", function (event) {
  event.preventDefault(); // не перезавантажуємо сторінку

  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  if (!title || !description) return;

  const imageData = IMAGES.find(function (i) { return i.value === select.value; });
  cardsContainer.appendChild(createCard(title, description, imageData));

  // Очищення текстових полів
  titleInput.value = "";
  descInput.value = "";
  updateCount();
});

updateCount();
