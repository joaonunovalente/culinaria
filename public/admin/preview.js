CMS.registerPreviewStyle("/admin/preview.css");

const categoryColors = {
  "Pequeno-almoço": { color: "#3c3a8f", background: "#efedfa" },
  Almoço: { color: "#186e6e", background: "#e5f7f3" },
  Entradas: { color: "#4a6f1a", background: "#f0f5c4" },
  Sobremesas: { color: "#326e92", background: "#e8f5fa" },
  Guarnições: { color: "#9a4b00", background: "#feefc9" },
  Bebidas: { color: "#b03228", background: "#ffeae3" },
};

function getValue(entry, name, fallback = "") {
  return entry.getIn(["data", name]) || fallback;
}

function getAssetUrl(getAsset, path) {
  return path ? getAsset(path)?.url || path : "";
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function listItems(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (typeof value.toArray === "function") return value.toArray();
  return [];
}

function RecipePreview({ entry, widgetFor, getAsset }) {
  const title = getValue(entry, "title", "Título da receita");
  const excerpt = getValue(entry, "excerpt");
  const category = getValue(entry, "category");
  const cover = getValue(entry, "cover");
  const coverAlt = getValue(entry, "coverAlt", title);
  const categoryStyle = categoryColors[category] || {
    color: "#333",
    background: "#eee",
  };
  const ingredients = listItems(entry.getIn(["data", "ingredients"]));
  const directions = listItems(entry.getIn(["data", "directions"]));

  return html`
    <main id="content" class="main-wrapper">
      <section class="section">
        <div class="container">
          <div class="_12-columns">
            <div class="column desktop-6 tablet-12">
              <div class="recipe-top-row fade-up">
                <div class="c-dyn-list">
                  <div role="list" class="c-dyn-items">
                    <div role="listitem" class="category-item c-dyn-item">
                      <div class="category-tag-outer c-inline-block">
                        <div
                          class="category-tag"
                          data-key-path="category"
                          tabindex="0"
                          style="color:${categoryStyle.color};background-color:${categoryStyle.background}"
                        >
                          ${category}
                        </div>
                        <div
                          class="category-tag-border"
                          style="border-color:${categoryStyle.color}"
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="spacer _24"></div>
              <h1 class="heading xxl" data-key-path="title" tabindex="0">${title}</h1>
              <p data-key-path="excerpt" tabindex="0">${excerpt}</p>
              <div class="button-wrapper">
                <a href="#recipe" class="button secondary c-button">
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    class="back-arrow"
                  >
                    <path
                      d="M12 5v14M5 12l7 7 7-7"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                  Ir para a receita
                </a>
                <a href="#" class="button c-button" aria-label="Imprimir">
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    class="btn-icon"
                  >
                    <path
                      d="M6 9V2h12v7"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                    <path
                      d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                    <rect
                      x="6"
                      y="14"
                      width="12"
                      height="8"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></rect>
                  </svg>
                  Imprimir
                </a>
              </div>
            </div>
            <div class="column desktop-1 tablet-0">
              <div class="recipe-divider-wrapper">
                <div class="recipe-info-divider"></div>
              </div>
            </div>
            <div class="column desktop-2 tablet-12">
              <div class="recipe-info">
                ${
                  getValue(entry, "prepTime") &&
                  html`
                    <div class="recipe-info-item" data-key-path="prepTime" tabindex="0">
                      <img
                        src="/admin/icons/icon-prep-time.svg"
                        loading="lazy"
                        alt=""
                        class="recipe-icon"
                      />
                      <div>
                        <div class="recipe-info-subhead">Preparação</div>
                        <div class="recipe-time">${getValue(entry, "prepTime")}</div>
                      </div>
                    </div>
                  `
                }
                ${
                  getValue(entry, "cookTime") &&
                  html`
                    <div class="recipe-info-item" data-key-path="cookTime" tabindex="0">
                      <img
                        src="/admin/icons/icon-cook-time.svg"
                        loading="lazy"
                        alt=""
                        class="recipe-icon"
                      />
                      <div>
                        <div class="recipe-info-subhead">Cozimento</div>
                        <div class="recipe-time">${getValue(entry, "cookTime")}</div>
                      </div>
                    </div>
                  `
                }
                ${
                  getValue(entry, "servings") &&
                  html`
                    <div class="recipe-info-item" data-key-path="servings" tabindex="0">
                      <img
                        src="/admin/icons/icon-servings.svg"
                        loading="lazy"
                        alt=""
                        class="recipe-icon"
                      />
                      <div>
                        <div class="recipe-info-subhead">Doses</div>
                        <div class="servings-wrapper">
                          <div class="recipe-time">${getValue(entry, "servings")}</div>
                          <div class="recipe-time">
                            ${getValue(entry, "servingsUnit", "pessoas")}
                          </div>
                        </div>
                      </div>
                    </div>
                  `
                }
              </div>
            </div>
          </div>
        </div>
      </section>

      ${
        cover &&
        html`
          <div class="container">
            <div class="recipe-hero-image-wrapper fade-up">
              <img
                src=${getAssetUrl(getAsset, cover)}
                alt=${coverAlt}
                width="1200"
                height="800"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                class="image"
                data-key-path="cover"
                tabindex="0"
              />
            </div>
          </div>
        `
      }

      <section id="recipe" class="section double-bottom">
        <div class="container">
          <div class="_12-columns align-top">
            <div class="column desktop-6 tablet-8 mobile-12">
              <div class="ingredients-card" data-key-path="ingredients" tabindex="0">
                <h2 class="heading m">Ingredientes</h2>
                <div class="ingredients-list c-richtext">
                  ${ingredients.map((section, sectionIndex) => {
                    const heading =
                      typeof section.get === "function" ? section.get("heading") : section.heading;
                    const items =
                      typeof section.get === "function"
                        ? listItems(section.get("items"))
                        : listItems(section.items);
                    return html`
                      ${
                        heading &&
                        html`
                          <h3 data-key-path=${`ingredients.${sectionIndex}.heading`}>${heading}</h3>
                        `
                      }
                      <ul role="list">
                        ${items.map(
                          (item, itemIndex) => html`
                            <li>
                              <label class="ingredient-check">
                                <input type="checkbox" class="ingredient-box" />
                                <span
                                  class="ingredient-text"
                                  data-key-path=${`ingredients.${sectionIndex}.items.${itemIndex}`}
                                >
                                  ${typeof item === "string" ? item : item?.toString?.() || ""}
                                </span>
                              </label>
                            </li>
                          `,
                        )}
                      </ul>
                    `;
                  })}
                </div>
              </div>

              <div class="directions-wrapper" data-key-path="directions" tabindex="0">
                <h2 class="heading m">Instruções</h2>
                <div class="directions-list c-richtext">
                  ${directions.map((section, sectionIndex) => {
                    const heading =
                      typeof section.get === "function" ? section.get("heading") : section.heading;
                    const items =
                      typeof section.get === "function"
                        ? listItems(section.get("items"))
                        : listItems(section.items);
                    return html`
                      ${
                        heading &&
                        html`
                          <h3 data-key-path=${`directions.${sectionIndex}.heading`}>${heading}</h3>
                        `
                      }
                      <ol start="1" role="list">
                        ${items.map(
                          (item, itemIndex) => html`
                            <li
                              data-key-path=${`directions.${sectionIndex}.items.${itemIndex}`}
                              tabindex="0"
                            >
                              ${typeof item === "string" ? item : item?.toString?.() || ""}
                            </li>
                          `,
                        )}
                      </ol>
                    `;
                  })}
                </div>
              </div>

              <div class="description-wrapper">
                <div class="description-text c-richtext" data-key-path="body" tabindex="0">
                  ${widgetFor("body")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  `;
}

function BlogPreview({ entry, widgetFor, getAsset }) {
  const title = getValue(entry, "title", "Título do artigo");
  const excerpt = getValue(entry, "excerpt");
  const cover = getValue(entry, "cover");
  const coverAlt = getValue(entry, "coverAlt", title);

  return html`
    <main id="content" class="main-wrapper">
      <article>
        <section class="section">
          <div class="container">
            <div class="_12-columns">
              <div class="column desktop-8 tablet-10 mobile-12">
                <div class="blogue-post-hero fade-up">
                  <div class="blogue-post-topline">
                    <p class="blogue-post-meta">
                      <time data-key-path="date" tabindex="0">
                        ${formatDate(getValue(entry, "date"))}
                      </time>
                      <span aria-hidden="true">·</span>
                      Leitura
                    </p>
                  </div>
                  <h1 class="heading xxl" data-key-path="title" tabindex="0">${title}</h1>
                  <p class="blogue-post-excerpt" data-key-path="excerpt" tabindex="0">${excerpt}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        ${
          cover &&
          html`
            <div class="container">
              <div class="recipe-hero-image-wrapper fade-up">
                <img
                  src=${getAssetUrl(getAsset, cover)}
                  alt=${coverAlt}
                  width="1200"
                  height="800"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  class="image"
                  data-key-path="cover"
                  tabindex="0"
                />
              </div>
            </div>
          `
        }

        <section class="section double-bottom">
          <div class="container">
            <div class="_12-columns">
              <div class="column desktop-8 tablet-10 mobile-12">
                <div class="description-wrapper">
                  <div class="description-text c-richtext" data-key-path="body" tabindex="0">
                    ${widgetFor("body")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>
    </main>
  `;
}

CMS.registerPreviewTemplate("recipes", RecipePreview);
CMS.registerPreviewTemplate("blogue", BlogPreview);
