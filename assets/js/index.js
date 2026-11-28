// Variables ---------------------------
var themeBtn = document.querySelector("#theme-toggle-button");
var html = document.querySelector("html");
var scrollToTopBtn = document.querySelector("#scroll-to-top");
var settingsBtn = document.querySelector("#settings-toggle");
var sidebar = document.querySelector("#settings-sidebar");
var fontBtns = document.querySelectorAll(".font-option");
var fontOptionContainer = document.querySelector(".font-option-container");
var sidebarCloseBtn = document.querySelector("#close-settings");
var sidebarResetBtn = document.querySelector("#reset-settings");
var colorThemeGrid = document.querySelector("#theme-colors-grid");
var sections = document.querySelectorAll("section");
var navbarLinks = document.querySelectorAll("nav .nav-links a");

var portfolioTabs = document.querySelectorAll(".portfolio-filter");
var portfolioTabsContent = document.querySelectorAll(".portfolio-item");

var testimonialsCarousel = document.querySelector("#testimonials-carousel");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var nextTestimonialBtn = document.querySelector("#next-testimonial");
var prevTestimonialBtn = document.querySelector("#prev-testimonial");
var testimonialIndicators = document.querySelectorAll(".carousel-indicator");

var currentIndex = 0;

// Events ----------------------------

themeBtn.addEventListener("click", function () {
  html.classList.toggle("dark");
});

scrollToTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

settingsBtn.addEventListener("click", function () {
  openSidebar();
  settingsBtn.classList.add("translate-x-full");
});

fontOptionContainer.addEventListener("click", function (e) {
  var fontBtn = e.target.closest("button");
  var buttons = document.querySelectorAll(".font-option");

  // console.log(fontBtn);
  // console.log(fontBtn.getAttribute("data-font"));

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");

    if (fontBtn && fontBtn.classList.contains("font-option")) {
      if (fontBtn.getAttribute("data-font") == "alexandria") {
        document.body.style.fontFamily = '"Alexandria", sans-serif';
        fontBtn.classList.add("active");
      } else if (fontBtn.getAttribute("data-font") == "tajawal") {
        document.body.style.fontFamily = '"Tajawal", sans-serif';
        fontBtn.classList.add("active");
      } else if (fontBtn.getAttribute("data-font") == "cairo") {
        document.body.style.fontFamily = '"Cairo", sans-serif';
        fontBtn.classList.add("active");
      }
    }
  }

  fontBtn.classList.add("active");
});

colorThemeGrid.addEventListener("click", function (e) {
  var colorBtn = e.target.closest("button");

  var primaryColor = colorBtn.getAttribute("data-primary");
  var secondaryColor = colorBtn.getAttribute("data-secondary");

  document.body.style.setProperty("--color-primary", primaryColor);
  document.body.style.setProperty("--color-secondary", secondaryColor);
  document.body.style.setProperty("--color-accent", primaryColor);

  var colorBtnsGroup = colorThemeGrid.querySelectorAll("button");

  for (var i = 0; i < colorBtnsGroup.length; i++) {
    colorBtnsGroup[i].classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );
  }

  colorBtn.classList.add(
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900",
  );
});

sidebarCloseBtn.addEventListener("click", function () {
  closeSidebar();
  settingsBtn.classList.remove("translate-x-full");
});

sidebarResetBtn.addEventListener("click", function () {
  resetSettings();
  settingsBtn.classList.remove("translate-x-full");
});

window.addEventListener("scroll", function () {
  var currentSection = "";

  for (var i = 0; i < sections.length; i++) {
    if (window.scrollY >= sections[i].offsetTop - 200) {
      currentSection = sections[i].getAttribute("id");
    }
  }

  for (var j = 0; j < navbarLinks.length; j++) {
    navbarLinks[j].classList.remove("active");

    if (navbarLinks[j].getAttribute("href") == `#${currentSection}`) {
      navbarLinks[j].classList.add("active");
    }
  }
});

window.addEventListener("scroll", function () {
  if (scrollY > 500) {
    scrollToTopBtn.classList.remove("invisible");
    scrollToTopBtn.classList.remove("opacity-0");
  } else {
    scrollToTopBtn.classList.add("invisible");
    scrollToTopBtn.classList.add("opacity-0");
  }
});

for (var i = 0; i < portfolioTabs.length; i++) {
  portfolioTabs[i].addEventListener("click", function (e) {
    for (var j = 0; j < portfolioTabs.length; j++) {
      portfolioTabs[j].classList.remove("active");
    }

    e.currentTarget.classList.add("active");

    for (var k = 0; k < portfolioTabsContent.length; k++) {
      console.log(portfolioTabsContent[k].getAttribute("data-category"));

      portfolioTabsContent[k].classList.remove("active");

      if (
        e.currentTarget.getAttribute("data-filter") == "all" ||
        portfolioTabsContent[k].getAttribute("data-category") ==
          e.currentTarget.getAttribute("data-filter")
      ) {
        portfolioTabsContent[k].classList.add("active");
      }
    }
  });
}

nextTestimonialBtn.addEventListener("click", function () {
  currentIndex++;
  moveTestimonials();
});

prevTestimonialBtn.addEventListener("click", function () {
  currentIndex--;
  moveTestimonials();
});

for (var i = 0; i < testimonialIndicators.length; i++) {
  testimonialIndicators[i].addEventListener("click", function (e) {
    currentIndex = Number(e.currentTarget.getAttribute("data-index"));
    moveTestimonials();
  });
}

window.addEventListener("resize", function () {
  moveTestimonials();
});

// Functions -------------------------

function openSidebar() {
  sidebar.classList.replace("translate-x-full", "translate-x-0");
}

function closeSidebar() {
  sidebar.classList.replace("translate-x-0", "translate-x-full");
}

function resetSettings() {
  document.body.style.cssText = `
			font-family: "Tajawal", sans-serif;
			`;
  document.body.style.setProperty("--color-primary", "#6366f1");
  document.body.style.setProperty("--color-secondary", "#8b5cf6");
  document.body.style.setProperty("--color-accent", "#ec4899");
  closeSidebar();
}

function moveTestimonials() {
  var cardsToShow = 1;

  if (window.innerWidth >= 1024) {
    cardsToShow = 3;
  } else if (window.innerWidth >= 640) {
    cardsToShow = 2;
  }

  var maxIndex = testimonialCards.length - cardsToShow;

  if (currentIndex > maxIndex) {
    currentIndex = 0;
  }

  if (currentIndex < 0) {
    currentIndex = maxIndex;
  }

  var cardWidth = testimonialCards[0].offsetWidth;

  testimonialsCarousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;

  // Update Indicators

  for (var i = 0; i < testimonialIndicators.length; i++) {
    testimonialIndicators[i].classList.remove("bg-accent", "dark:bg-accent");

    testimonialIndicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");

    testimonialIndicators[i].setAttribute("aria-selected", "false");
  }

  testimonialIndicators[currentIndex].classList.remove(
    "bg-slate-400",
    "dark:bg-slate-600",
  );

  testimonialIndicators[currentIndex].classList.add("bg-accent");

  testimonialIndicators[currentIndex].setAttribute("aria-selected", "true");
}

moveTestimonials();
