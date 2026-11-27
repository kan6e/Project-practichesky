let savedTheme = localStorage.getItem("theme");
let isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
let startTheme = savedTheme ? savedTheme : isSystemDark ? "dark" : "light";

document.documentElement.setAttribute("data-theme", startTheme);

let savedColor = localStorage.getItem("accentColor");
if (savedColor) {
  document.documentElement.style.setProperty("--accent", savedColor);
  let rgb = convertHexToRgb(savedColor);
  if (rgb) {
    document.documentElement.style.setProperty("--accent-rgb", rgb);
  }
}

function convertHexToRgb(hex) {
  let clean = hex.replace("#", "");
  if (clean.length !== 6) return null;
  let r = parseInt(clean.substring(0, 2), 16);
  let g = parseInt(clean.substring(2, 4), 16);
  let b = parseInt(clean.substring(4, 6), 16);
  return r + ", " + g + ", " + b;
}

function updateAccentPickerVisibility(theme) {
  let picker = document.getElementById("accent-picker");
  if (!picker) return;
  if (theme === "corporate") {
    picker.classList.remove("hidden");
  } else {
    picker.classList.add("hidden");
  }
}

updateAccentPickerVisibility(startTheme);

document.addEventListener("DOMContentLoaded", () => {
  renderSkeleton();

  setTimeout(() => {
    renderAuthorsTable(authors);
    hideSkeleton();
    applyFilters();
  }, 800);

  const articleDetailModal = document.getElementById("article-detail-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const themeSwitcher = document.getElementById("theme-switcher");
  const accentPicker = document.getElementById("accent-picker");
  const root = document.documentElement;

  const closeX = articleDetailModal ? articleDetailModal.querySelector(".modal-close") : null;
  const closeBtn = articleDetailModal ? articleDetailModal.querySelector(".modal-close-btn") : null;

  function changeTheme(newTheme) {
    root.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    if (themeSwitcher) themeSwitcher.value = newTheme;
    updateAccentPickerVisibility(newTheme);
  }

  function changeAccentColor(hex) {
    let rgb = convertHexToRgb(hex);
    if (rgb) {
      root.style.setProperty("--accent", hex);
      root.style.setProperty("--accent-rgb", rgb);
      localStorage.setItem("accentColor", hex);
      if (accentPicker) accentPicker.value = hex;
    }
  }

  function openModal(article) {
    modalTitle.textContent = article.title;
    modalBody.textContent = "";

    let p1 = document.createElement("p");
    p1.textContent = "ID: " + article.id;
    let p2 = document.createElement("p");
    p2.textContent = "Описание: " + article.excerpt;
    let p3 = document.createElement("p");
    p3.textContent = "Текст: " + article.content;
    let p4 = document.createElement("p");
    p4.textContent = "Статус: " + article.status;

    modalBody.appendChild(p1);
    modalBody.appendChild(p2);
    modalBody.appendChild(p3);
    modalBody.appendChild(p4);

    articleDetailModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (closeX) closeX.focus();
  }

  function closeModal() {
    articleDetailModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  const articlesGrid = document.getElementById("articles-grid");
  articlesGrid.addEventListener("click", (event) => {
    let card = event.target.closest(".card");
    if (card) {
      let articleId = card.getAttribute("data-id");
      let article = articles.find((a) => a.id === articleId);
      if (article) openModal(article);
    }
  });

  if (closeX) closeX.addEventListener("click", closeModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  articleDetailModal.addEventListener("click", (event) => {
    if (event.target === articleDetailModal) closeModal();
  });

  const hamburgerBtn = document.getElementById("hamburger-btn");
  const sidebar = document.querySelector(".main__sidebar");
  const overlay = document.getElementById("sidebar-overlay");

  function toggleMenu() {
    sidebar.classList.toggle("is-open");
    overlay.classList.toggle("is-open");
    if (hamburgerBtn) hamburgerBtn.classList.toggle("is-active");
    document.body.style.overflow = sidebar.classList.contains("is-open") ? "hidden" : "";
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", toggleMenu);
    overlay.addEventListener("click", toggleMenu);
  }

  const dropdownTrigger = document.getElementById("dropdown-trigger");
  const dropdownMenu = document.getElementById("dropdown-menu");
  const addArticleModal = document.getElementById("add-article-modal");
  const openAddArticleBtn = document.getElementById("open-add-article-modal");

  function openDropdown() {
    dropdownMenu.hidden = false;
    dropdownTrigger.setAttribute("aria-expanded", "true");
  }

  function closeDropdown() {
    dropdownMenu.hidden = true;
    dropdownTrigger.setAttribute("aria-expanded", "false");
  }

  if (dropdownTrigger) {
    dropdownTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      if (dropdownMenu.hidden) {
        openDropdown();
      } else {
        closeDropdown();
      }
    });
  }

  document.addEventListener("click", (e) => {
    if (dropdownMenu && !dropdownMenu.hidden && !dropdownTrigger.contains(e.target)) {
      closeDropdown();
    }
  });

  if (openAddArticleBtn) {
    openAddArticleBtn.addEventListener("click", () => {
      closeDropdown();
      addArticleModal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    });
  }

  const addModalCloseBtns = addArticleModal ? addArticleModal.querySelectorAll(".modal-close, .modal-close-btn") : [];
  addModalCloseBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      addArticleModal.classList.add("hidden");
      document.body.style.overflow = "";
    });
  });

  if (addArticleModal) {
    addArticleModal.addEventListener("click", (e) => {
      if (e.target === addArticleModal) {
        addArticleModal.classList.add("hidden");
        document.body.style.overflow = "";
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!articleDetailModal.classList.contains("hidden")) {
        closeModal();
      } else if (addArticleModal && !addArticleModal.classList.contains("hidden")) {
        addArticleModal.classList.add("hidden");
        document.body.style.overflow = "";
      } else if (sidebar && sidebar.classList.contains("is-open")) {
        toggleMenu();
      } else if (dropdownMenu && !dropdownMenu.hidden) {
        closeDropdown();
      }
    }
  });

  if (themeSwitcher) {
    themeSwitcher.addEventListener("change", (e) => changeTheme(e.target.value));
  }

  if (accentPicker) {
    accentPicker.addEventListener("input", (e) => changeAccentColor(e.target.value));
  }

  let darkModeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  darkModeQuery.addEventListener("change", (e) => {
    if (!localStorage.getItem("theme")) {
      changeTheme(e.matches ? "dark" : "light");
    }
  });

  const searchInput = document.getElementById("search-input");
  const statusSelect = document.getElementById("status-select");
  const resetBtn = document.querySelector(".btn-reset");
  const categoryChecks = document.querySelectorAll(".checkbox-item input[type=checkbox]");
  const viewRadios = document.querySelectorAll(".radio-item input[type=radio]");
  const gridContainer = document.getElementById("articles-grid");

  let currentPage = 1;
  const itemsPerPage = 6;
  let currentFilteredArticles = [...articles];

  function getSelectedCategories() {
    let selected = [];
    categoryChecks.forEach((check) => {
      if (check.checked) {
        selected.push(check.value);
      }
    });
    return selected;
  }

  function applyFilters() {
    let text = searchInput.value.toLowerCase();
    let status = statusSelect.value;
    let selectedCats = getSelectedCategories();

    currentFilteredArticles = articles.filter((article) => {
      let matchText = article.title.toLowerCase().includes(text);
      let matchStatus = status === "all" || article.status === status;

      let matchCategory = true;
      if (selectedCats.length > 0) {
        let articleCat = categories.find((c) => c.id === article.categoryId);
        matchCategory = articleCat && selectedCats.includes(articleCat.slug);
      }

      return matchText && matchStatus && matchCategory;
    });

    currentPage = 1;
    renderPage();

    let isDefault = text === "" && status === "all" && selectedCats.length === 0;
    resetBtn.disabled = isDefault;
  }

  function renderPage() {
    const totalPages = Math.ceil(currentFilteredArticles.length / itemsPerPage) || 1;
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageArticles = currentFilteredArticles.slice(start, end);

    if (pageArticles.length === 0) {
      renderEmptyState();
      renderPagination(0, 0, () => {});
    } else {
      renderArticlesList(pageArticles, authors);
      renderPagination(totalPages, currentPage, (page) => {
        currentPage = page;
        renderPage();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  searchInput.addEventListener("input", applyFilters);
  statusSelect.addEventListener("change", applyFilters);
  categoryChecks.forEach((check) => {
    check.addEventListener("change", applyFilters);
  });

  viewRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.value === "list") {
        gridContainer.classList.add("list-view");
      } else {
        gridContainer.classList.remove("list-view");
      }
    });
  });

  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    statusSelect.value = "all";
    categoryChecks.forEach((check) => check.checked = false);
    document.getElementById("view-cards").checked = true;
    gridContainer.classList.remove("list-view");
    applyFilters();
  });

  const accordionTriggers = document.querySelectorAll(".accordion-trigger");
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);

      trigger.setAttribute("aria-expanded", !isExpanded);
      panel.hidden = isExpanded;
    });
  });

  const addForm = document.getElementById("add-article-form");
  const formTitle = document.getElementById("form-title");
  const formEmail = document.getElementById("form-email");
  const formContent = document.getElementById("form-content");
  const formCategory = document.getElementById("form-category");

  function validateField(input, errorId, condition, message) {
    const errorEl = document.getElementById(errorId);
    if (!condition) {
      input.classList.add("error");
      errorEl.textContent = message;
      return false;
    } else {
      input.classList.remove("error");
      errorEl.textContent = "";
      return true;
    }
  }

  formTitle.addEventListener("blur", () => {
    validateField(formTitle, "title-error", formTitle.value.trim().length >= 5, "Минимум 5 символов");
  });

  formEmail.addEventListener("blur", () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    validateField(formEmail, "email-error", emailRegex.test(formEmail.value), "Введите корректный email");
  });

  formContent.addEventListener("blur", () => {
    validateField(formContent, "content-error", formContent.value.trim().length >= 20, "Минимум 20 символов");
  });

  function createNewArticle() {
    let slug = formCategory.value;
    let foundCat = categories.find((c) => c.slug === slug);
    let catId = foundCat ? foundCat.id : "cat-1";

    let foundAuthor = authors.find((a) => a.email === formEmail.value);
    let authorId = foundAuthor ? foundAuthor.id : "auth-1";

    let newId = "art-" + (articles.length + 1);
    let nowDate = new Date().toISOString();

    let newArticle = {
      id: newId,
      title: formTitle.value.trim(),
      excerpt: formContent.value.trim().substring(0, 100),
      content: formContent.value.trim(),
      status: "draft",
      publishedAt: nowDate,
      categoryId: catId,
      authorId: authorId,
      tags: ["новая"],
      meta: { views: 0, likes: 0, comments: 0 }
    };

    articles.push(newArticle);
  }

  if (addForm) {
    addForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const isTitleValid = validateField(formTitle, "title-error", formTitle.value.trim().length >= 5, "Минимум 5 символов");
      const isEmailValid = validateField(formEmail, "email-error", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail.value), "Введите корректный email");
      const isContentValid = validateField(formContent, "content-error", formContent.value.trim().length >= 20, "Минимум 20 символов");

      if (isTitleValid && isEmailValid && isContentValid) {
        createNewArticle();
        addArticleModal.classList.add("hidden");
        document.body.style.overflow = "";
        addForm.reset();
        applyFilters();
        showToast("Статья успешно добавлена!", "success");
      }
    });
  }

  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast " + type;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
});
