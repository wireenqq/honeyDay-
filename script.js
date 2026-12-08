const menu = [
  { id: 1, title: "Buttermilk Pancakes", category: "Breakfast", price: "15.99 ₽", img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=600&q=85", desc: "Пышные панкейки на молоке с маслом и клубничным сиропом." },
  { id: 2, title: "Diner Double", category: "Lunch", price: "24.99 ₽", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=85", desc: "Сочный бургер с двойной котлетой, сыром, овощами и фирменным соусом." },
  { id: 3, title: "Berry Milkshake", category: "Shakes", price: "9.99 ₽", img: "https://images.unsplash.com/photo-1579954115563-e72bf1381629?auto=format&fit=crop&w=600&q=85", desc: "Мягкий молочный коктейль из клубники, ванили и мороженого." },
  { id: 4, title: "Country Breakfast", category: "Breakfast", price: "19.99 ₽", img: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=600&q=85", desc: "Яичница с овощами, тостами, зеленью и золотистой картошкой." },
  { id: 5, title: "Honey Burger", category: "Lunch", price: "22.99 ₽", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=85", desc: "Классический бургер с медово-горчичным соусом и хрустящим луком." },
  { id: 6, title: "Chocolate Shake", category: "Shakes", price: "11.99 ₽", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=85", desc: "Насыщенный шоколадный коктейль с шоколадной крошкой сверху." },
  { id: 7, title: "Garden Pasta", category: "Lunch", price: "18.99 ₽", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=85", desc: "Лингвини с томатами, базиликом, пармезаном и оливковым маслом." },
  { id: 8, title: "Vanilla Dream", category: "Shakes", price: "10.99 ₽", img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=85", desc: "Нежный ванильный коктейль со сливками и карамельной крошкой." }
];

const categories = ["All", ...new Set(menu.map((item) => item.category))];
const categoryContainer = document.querySelector(".categories");
const menuContainer = document.querySelector(".menu-grid");

function renderCategories() {
  categoryContainer.innerHTML = categories
    .map((category, index) => `<button class="category-button${index === 0 ? " active" : ""}" type="button" data-category="${category}" aria-pressed="${index === 0}">${category === "All" ? "Все" : category}</button>`)
    .join("");
}

function renderMenu(items) {
  menuContainer.innerHTML = items
    .map((item) => `
      <article class="menu-item">
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
        <div>
          <div class="item-heading">
            <h2>${item.title}</h2>
            <span class="price">${item.price}</span>
          </div>
          <p class="item-description">${item.desc}</p>
        </div>
      </article>
    `).join("");
}

categoryContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".category-button");
  if (!button) return;

  document.querySelectorAll(".category-button").forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");

  const category = button.dataset.category;
  renderMenu(category === "All" ? menu : menu.filter((item) => item.category === category));
});

renderCategories();
renderMenu(menu);
