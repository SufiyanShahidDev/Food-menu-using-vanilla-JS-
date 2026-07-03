
const resturantMenu = [
    {
        title: "Tikka",
        category: "dinner",
        price: 550,
        description: "Grilled Spicy Tikka serve with bbq sauce",
        image: "https://images.deliveryhero.io/image/fd-pk/Products/23402469.jpg?width=500"
    },
    {
        title: "Cold Coffee",
        category: "beverages",
        price: 260,
        description: "Chilled creamy coffee",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500"
    },
    {
        title: "Butter Chicken",
        category: "lunch",
        price: 720,
        description: "Creamy tomato butter chicken curry",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
        title: "Beef Burger",
        category: "dinner",
        price: 650,
        description: "Double patty beef smash burger",
        image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500"
    },
    {
        title: "Mint Lemonade",
        category: "beverages",
        price: 160,
        description: "Fresh mint with lemon",
        image: "https://cheznermine.com/wp-content/uploads/2019/07/1-1.jpg"
    },
    {
        title: "Grilled Fish",
        category: "dinner",
        price: 820,
        description: "Fresh grilled fish with herbs",
        image: "https://assets.epicurious.com/photos/57d0468623c691f13ac8c1f5/1:1/w_1920,c_limit/grilled-fish.jpg"
    },
    {
        title: "Chicken Karahi",
        category: "lunch",
        price: 650,
        description: "Traditional spicy chicken karahi",
        image: "https://i.ytimg.com/vi/HSPDArjEwJM/maxresdefault.jpg"
    },
    {
        title: "Chocolate Shake",
        category: "beverages",
        price: 320,
        description: "Rich chocolate milkshake",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
        title: "Pizza",
        category: "dinner",
        price: 1100,
        description: "Cheesy pizza available in both thin and deep pan crust",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
        title: "Chicken Biryani",
        category: "lunch",
        price: 300,
        description: "Chicken Biryani full karachi style",
        image: "https://www.licious.in/blog/wp-content/uploads/2022/06/chicken-hyderabadi-biryani-01.jpg"
    }
];



const input = document.getElementById("input");
const searchBtn = document.getElementById("searchBtn");
const cardParent = document.querySelector(".cardParent");
const categoryButtons = document.querySelectorAll(".category-btn");

const cardHTML = (data) => {
    return `
  <div class="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full w-full max-w-[320px]">
    <!-- Image Container Layout -->
    <div class="relative h-48 w-full bg-slate-100 overflow-hidden">
      <img src="${data.image}" alt="${data.title}" class="h-full w-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy">
        <span class="absolute top-3 right-3 px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-white/90 backdrop-blur-sm text-slate-800 rounded-full shadow-sm">
          ${data.category}
        </span>
    </div>

    <!-- Content Body Layout -->
    <div class="p-5 flex flex-col flex-grow">
      <h3 class="font-bold text-lg text-slate-900 line-clamp-1 mb-1.5">${data.title}</h3>
      <p class="text-slate-500 text-xs leading-relaxed font-medium flex-grow line-clamp-3 mb-4">${data.description}</p>

      <!-- Row Footer Action Elements -->
      <div class="flex items-center justify-between pt-3 border-t border-slate-50 mt-auto">
        <span class="text-xs font-semibold text-slate-400">Price</span>
        <span class="text-base font-bold text-slate-900 bg-amber-50 border border-amber-100 text-amber-700 px-3 py-1 rounded-lg">
          Rs. ${data.price}
        </span>
      </div>
    </div>
  </div>
  `;
};

const renderMenu = (category = "", searchItem = "") => {
    let filteredItems = resturantMenu;

    if (category) {
        filteredItems = filteredItems.filter(item => item.category.toLowerCase() === category.toLowerCase());
    }

    if (searchItem) {
        filteredItems = filteredItems.filter(item =>
            item.title.toLowerCase().includes(searchItem.toLowerCase()) ||
            item.description.toLowerCase().includes(searchItem.toLowerCase())
        );
    }

    if (filteredItems.length === 0) {
        cardParent.innerHTML = `
          <div class="col-span-full py-12 text-center">
            <p class="text-slate-400 text-base font-medium">This item is not available. Try another keyword!</p>
          </div>
        `;
        return;
    }

    const cardsHTML = filteredItems.map(item => cardHTML(item)).join("");
    cardParent.innerHTML = cardsHTML;
};

const handleActiveTabHighlight = (activeButtonId) => {
    categoryButtons.forEach(btn => {
        if (btn.id === activeButtonId) {
            console.log(btn.id);

            btn.className = "category-btn px-5 py-2 rounded-full font-semibold text-sm transition-all bg-amber-500 text-white shadow-md shadow-amber-500/20";
        } else {
            btn.className = "category-btn px-5 py-2 rounded-full font-semibold text-sm transition-all bg-white text-slate-600 hover:bg-slate-100 border border-slate-200";
        }
    });
};

const searchHandler = () => {
    const value = input.value.trim();
    if (!value) {
        alert("Please enter a food item or ingredient keyword to search!");
        return;
    }
    renderMenu("", value);
};

searchBtn.addEventListener("click", searchHandler);

input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        searchHandler();
    }
});

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        input.value = "";
        handleActiveTabHighlight(button.id);
        renderMenu(button.id === "all" ? "" : button.id);
    });
});

renderMenu();