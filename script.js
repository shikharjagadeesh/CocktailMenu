const menuRoot = document.querySelector("#menu-root");
const secretMenuRoot = document.querySelector("#secret-menu-root");
const bottleRoot = document.querySelector("#bottle-root");
const archivesRoot = document.querySelector("#archives-root");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function safeText(value) {
  return typeof value === "string" ? value : "";
}

function renderDrinkCard(drink) {
  const ingredients = Array.isArray(drink.ingredients) ? drink.ingredients : [];
  return `
    <article class="drink-card">
      <h3 class="drink-name">${safeText(drink.name)}</h3>
      <p class="drink-description">${safeText(drink.description)}</p>
      <p class="drink-ingredients">${ingredients.map(safeText).join(" · ")}</p>
    </article>
  `;
}

const catalog = Array.isArray(window.DRINKS) ? window.DRINKS : [];

if (menuRoot) {
  const sections = [
    { title: "Signature Cocktails", drinks: catalog.filter((drink) => drink.signature === true) },
    { title: "Classics", drinks: catalog.filter((drink) => drink.classic === true) },
  ];
  menuRoot.innerHTML = sections
    .map(
      (section) => `
      <section class="menu-section section-block">
        <h2>${safeText(section.title)}</h2>
        <div class="drink-list">
          ${section.drinks.map(renderDrinkCard).join("")}
        </div>
      </section>
    `
    )
    .join("");
}

if (secretMenuRoot) {
  const secretMenu = window.SECRET_MENU || {};
  const title = safeText(secretMenu.title) || "Secret Menu";
  const password = safeText(secretMenu.password);
  const drinks = catalog.filter((drink) => drink.secret === true);

  secretMenuRoot.innerHTML = `
    <section class="menu-section section-block secret-menu-section">
      <h2>${title}</h2>
      <div class="secret-lock">
        <label for="secret-password">Password</label>
        <div class="secret-lock-row">
          <input id="secret-password" type="password" autocomplete="off" />
          <button id="secret-unlock" type="button">Unlock</button>
        </div>
        <p id="secret-error" class="secret-error" hidden>Incorrect password.</p>
      </div>
      <div id="secret-drink-list" class="drink-list" hidden></div>
    </section>
  `;

  const input = secretMenuRoot.querySelector("#secret-password");
  const unlockButton = secretMenuRoot.querySelector("#secret-unlock");
  const error = secretMenuRoot.querySelector("#secret-error");
  const drinkList = secretMenuRoot.querySelector("#secret-drink-list");
  const lockSection = secretMenuRoot.querySelector(".secret-lock");

  if (input && unlockButton && error && drinkList && lockSection) {
    const tryUnlock = () => {
      if (input.value === password) {
        drinkList.innerHTML = drinks.map((drink) => renderDrinkCard(drink)).join("");
        lockSection.hidden = true;
        drinkList.hidden = false;
        error.hidden = true;
        return;
      }
      error.hidden = false;
    };

    unlockButton.addEventListener("click", tryUnlock);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") tryUnlock();
    });
  }
}

if (bottleRoot) {
  const data = window.BOTTLE_LIST || {};
  const liquorTypes = Array.isArray(data.liquorTypes) ? data.liquorTypes : [];
  const syrups = Array.isArray(data.syrups) ? data.syrups : [];

  bottleRoot.innerHTML = `
    <section class="content-card section-block bottle-grid">
      <article class="bottle-column">
        <h2>Bottles By Liquor Type</h2>
        <div class="liquor-type-list">
          ${liquorTypes
            .map((group) => {
              const bottles = (Array.isArray(group.bottles) ? group.bottles : [])
                .map((item) => safeText(item))
                .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
              return `
                <section class="liquor-type">
                  <h3>${safeText(group.type)}</h3>
                  <ul>
                    ${bottles.map((item) => `<li>${item}</li>`).join("")}
                  </ul>
                </section>
              `;
            })
            .join("")}
        </div>
      </article>
      <article class="bottle-column">
        <h2>Syrups</h2>
        <ul>
          ${syrups.map((item) => `<li>${safeText(item)}</li>`).join("")}
        </ul>
      </article>
    </section>
  `;
}

if (archivesRoot) {
  const archivedDrinks = catalog.filter((drink) => drink.archive === true);
  archivesRoot.innerHTML = `
    <section class="menu-section section-block">
      <h2>Archive Collection</h2>
      <div class="drink-list">
        ${archivedDrinks.map((drink) => renderDrinkCard(drink)).join("")}
      </div>
    </section>
  `;
}
