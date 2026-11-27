function renderStats(articlesList, categoriesList, authorsList) {
  const statArticles = document.getElementById("stat-articles");
  if (statArticles) {
    statArticles.textContent = articlesList.length;
  }
  const statCategories = document.getElementById("stat-categories");
  if (statCategories) {
    statCategories.textContent = categoriesList.length;
  }
  const statAuthors = document.getElementById("stat-authors");
  if (statAuthors) {
    statAuthors.textContent = authorsList.length;
  }
  const statPending = document.getElementById("stat-pending");
  if (statPending) {
    const pendingCount = articlesList.filter(
      (article) => article.status === "pending"
    ).length;
    statPending.textContent = pendingCount;
  }
}

function renderArticlesList(articlesList, authorsList) {
  const container = document.getElementById("articles-grid");
  container.textContent = "";
  articlesList.forEach((article) => {
    const author = authorsList.find((a) => a.id === article.authorId) || {
      firstName: "Неизвестно",
      lastName: "",
    };
    const authorName = author.firstName + " " + author.lastName;
    const card = document.createElement("article");
    card.className = "card";
    card.setAttribute("data-id", article.id);
    const cardHeader = document.createElement("div");
    cardHeader.className = "card__header";
    const idBadge = document.createElement("span");
    idBadge.className = "card__id";
    idBadge.textContent = "#" + article.id.split("-")[1];
    const title = document.createElement("h3");
    title.className = "card__title";
    title.textContent = article.title;
    const statusBadge = document.createElement("span");
    statusBadge.className = "status-badge status-" + article.status;
    statusBadge.textContent = article.status;
    cardHeader.appendChild(idBadge);
    cardHeader.appendChild(title);
    cardHeader.appendChild(statusBadge);
    card.appendChild(cardHeader);
    const figure = document.createElement("figure");
    figure.className = "card__figure";
    const img = document.createElement("img");
    img.className = "card__img";
    img.src = "https://via.placeholder.com/300x150?text=Article";
    img.alt = "Иллюстрация к статье: " + article.title;
    const figcaption = document.createElement("figcaption");
    figcaption.className = "card__figcaption";
    figcaption.textContent = article.excerpt;
    figure.appendChild(img);
    figure.appendChild(figcaption);
    card.appendChild(figure);
    const cardMeta = document.createElement("div");
    cardMeta.className = "card__meta";
    const timeEl = document.createElement("time");
    timeEl.setAttribute("datetime", article.publishedAt);
    timeEl.textContent = new Date(article.publishedAt).toLocaleDateString("ru-RU");
    const authorEl = document.createElement("span");
    authorEl.textContent = "Автор: " + authorName;
    const tagsEl = document.createElement("span");
    tagsEl.textContent = "Теги: " + article.tags.join(", ");
    cardMeta.appendChild(timeEl);
    cardMeta.appendChild(authorEl);
    cardMeta.appendChild(tagsEl);
    card.appendChild(cardMeta);
    container.appendChild(card);
  });
}

function renderAuthorsTable(authorsList) {
  const container = document.querySelector(".table-wrap");
  if (!container) return;
  container.textContent = "";
  const table = document.createElement("table");
  table.className = "authors-table";
  const caption = document.createElement("caption");
  caption.textContent = "Список авторов и их активность";
  table.appendChild(caption);
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  const headers = ["Имя", "Роль", "Статус", "Статей"];
  headers.forEach((headerText) => {
    const th = document.createElement("th");
    th.setAttribute("scope", "col");
    th.textContent = headerText;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);
  const tbody = document.createElement("tbody");
  authorsList.forEach((author) => {
    const row = document.createElement("tr");
    const tdName = document.createElement("td");
    tdName.setAttribute("data-label", "Имя");
    tdName.textContent = author.firstName + " " + author.lastName;
    row.appendChild(tdName);
    const tdRole = document.createElement("td");
    tdRole.setAttribute("data-label", "Роль");
    tdRole.textContent = author.role;
    row.appendChild(tdRole);
    const tdStatus = document.createElement("td");
    tdStatus.setAttribute("data-label", "Статус");
    tdStatus.textContent = author.status;
    row.appendChild(tdStatus);
    const tdCount = document.createElement("td");
    tdCount.setAttribute("data-label", "Статей");
    tdCount.textContent = author.articlesCount;
    row.appendChild(tdCount);

    tbody.appendChild(row);
  });

  table.appendChild(tbody);
  container.appendChild(table);
}
function renderSkeleton() {
  const container = document.getElementById("articles-grid");
  const skeleton = document.getElementById("skeleton-loader");
  const emptyState = document.getElementById("empty-state");
  
  if (container) container.textContent = "";
  if (emptyState) emptyState.hidden = true;
  if (skeleton) skeleton.hidden = false;
}

function hideSkeleton() {
  const skeleton = document.getElementById("skeleton-loader");
  if (skeleton) skeleton.hidden = true;
}

function renderEmptyState() {
  const container = document.getElementById("articles-grid");
  const emptyState = document.getElementById("empty-state");
  
  if (container) container.textContent = "";
  if (emptyState) emptyState.hidden = false;
}

function renderPagination(totalPages, currentPage, onPageChange) {
  const container = document.getElementById("pagination");
  if (!container) return;
  
  container.textContent = "";


  const prevBtn = document.createElement("button");
  prevBtn.className = "page-btn";
  prevBtn.textContent = "←";
  prevBtn.disabled = currentPage === 1;
  prevBtn.addEventListener("click", () => onPageChange(currentPage - 1));
  container.appendChild(prevBtn);


  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement("button");
    pageBtn.className = "page-btn";
    if (i === currentPage) {
      pageBtn.classList.add("active");
      pageBtn.setAttribute("aria-current", "page");
    }
    pageBtn.textContent = i;
    pageBtn.addEventListener("click", () => onPageChange(i));
    container.appendChild(pageBtn);
  }
  const nextBtn = document.createElement("button");
  nextBtn.className = "page-btn";
  nextBtn.textContent = "→";
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.addEventListener("click", () => onPageChange(currentPage + 1));
  container.appendChild(nextBtn);
}
