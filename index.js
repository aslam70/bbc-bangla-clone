const navContent = () => {
  fetch("https://news-api-fs.vercel.app/api/categories")
    .then((res) => res.json())
    .then((data) => {
      displayNav(data.categories);

      if (data.categories.length) {
        const mainCategory =
          data.categories.find((cat) => cat.id === "main") ||
          data.categories[0];
        showNavDetails(mainCategory.id);
      }
    });
};
const removeActive = () => {
  const allNav = document.querySelectorAll(".btns");
  allNav.forEach((btn) => btn.classList.remove("active"));
};
const showNavDetails = (id) => {
  const url = `https://news-api-fs.vercel.app/api/categories/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((json) => {
      removeActive();
      const clickBtn = document.getElementById(`${id}`);
      clickBtn.classList.add("active");
      displayNavDetails(json.articles);
    });
};

const displayNavDetails = (data) => {
  // data = articles array
  const getContainer = document.getElementById("container");
  getContainer.innerHTML = ""; // Clear previous
  if (data.length == 0) {
    getContainer.innerHTML = `
  <p class="text-center text-gray-500 font-semibold">No updates available</p>
  `;
  return;
  }
  data.forEach((article) => {
    const createDiv = document.createElement("div");
    createDiv.innerHTML = `
      <div class="grid-1">
        <a class="" href="${article.link}">  <!-- ✅ article.link -->
          <img class="mb-6 container" src="${article.image?.srcset?.[0]?.url || "default.jpg"}" alt="${article.image?.alt || ""}">
          <span class="font-bold text-xl mb-6">${article.title}</span>  <!-- ✅ article.title -->
        </a>
        <p>${article.description || ""}</p>
        <p>${article.time}</p>
      </div>
    `;
    getContainer.appendChild(createDiv);
  });
};

const displayNav = (navs) => {
  const navContainer = document.getElementById("nav-container");
  navContainer.innerHTML = "";

  navs.forEach((nav) => {
    // console.log(nav);
    const newNav = document.createElement("div");
    newNav.innerHTML = `
        <div 
         id='${nav.id}' onclick="showNavDetails('${nav.id}')" class=" btns relative font-bold text-xl  cursor-pointer
        after:absolute after:left-0 after:-bottom-2
        after:h-[3px] after:w-0 after:bg-red-800
        after:transition-all after:duration-300
        hover:after:w-full">
          <a>${nav.title}</a>
        </div>
    `;
    navContainer.appendChild(newNav);
  });
};
navContent();
