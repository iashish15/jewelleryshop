//  DESKTOP MEGA MENUS
document.addEventListener("DOMContentLoaded", function () {
  const menuTriggers = document.querySelectorAll(".menu-trigger");
  const megaMenus = document.querySelectorAll(".dropdown-menu-custom");
  const dropdownTriggers = document.querySelectorAll(".dropdown-trigger");
  const simpleMenus = document.querySelectorAll(".simple-dropdown-menu");

  menuTriggers.forEach((trigger) => {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();

      const menu = this.nextElementSibling;

      const isOpen = menu.classList.contains("open");

      closeAllMenus();

      if (!isOpen) {
        menu.classList.add("open");
        this.classList.add("active");
      }
    });
  });

  //  SIMPLE DROPDOWN

  dropdownTriggers.forEach((trigger) => {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();

      const menu = this.nextElementSibling;

      const isOpen = menu.classList.contains("open");

      closeAllMenus();

      if (!isOpen) {
        menu.classList.add("open");
        this.classList.add("active");
      }
    });
  });

  //  CLOSE MENUS

  function closeAllMenus() {
    megaMenus.forEach((menu) => {
      menu.classList.remove("open");
    });

    simpleMenus.forEach((menu) => {
      menu.classList.remove("open");
    });

    menuTriggers.forEach((trigger) => {
      trigger.classList.remove("active");
    });

    dropdownTriggers.forEach((trigger) => {
      trigger.classList.remove("active");
    });
  }

  /* Click outside */

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".main-nav")) {
      closeAllMenus();
    }
  });

  /* Escape */

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllMenus();
    }
  });

  //  MOBILE MENU

  const mobileToggle = document.getElementById("mobileToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", function () {
      mobileMenu.classList.toggle("open");

      const icon = this.querySelector("i");

      if (icon) {
        if (mobileMenu.classList.contains("open")) {
          icon.classList.remove("bi-list");
          icon.classList.add("bi-x");
        } else {
          icon.classList.remove("bi-x");
          icon.classList.add("bi-list");
        }
      }
    });
  }

  //  MOBILE ACCORDION

  const mobileButtons = document.querySelectorAll(".mobile-button");

  mobileButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const content = this.nextElementSibling;

      const isOpen = content.style.maxHeight;

      /* Close other menus */

      mobileButtons.forEach((otherButton) => {
        const otherContent = otherButton.nextElementSibling;

        if (otherButton !== this) {
          otherContent.style.maxHeight = null;

          otherButton.classList.remove("active");
        }
      });

      /* Toggle current */

      if (isOpen) {
        content.style.maxHeight = null;

        this.classList.remove("active");
      } else {
        content.style.maxHeight = content.scrollHeight + "px";

        this.classList.add("active");
      }
    });
  });

  // HERO SLIDER START
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");

  const prevButton = document.getElementById("heroPrev");
  const nextButton = document.getElementById("heroNext");

  let currentSlide = 0;
  let sliderTimer;

  //  SHOW SLIDE

  function showSlide(index) {
    if (index >= slides.length) {
      index = 0;
    }

    if (index < 0) {
      index = slides.length - 1;
    }

    slides.forEach((slide) => {
      slide.classList.remove("active");
    });

    dots.forEach((dot) => {
      dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide = index;
  }

  //  NEXT / PREVIOUS

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  if (nextButton) {
    nextButton.addEventListener("click", function () {
      nextSlide();
      restartSlider();
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", function () {
      prevSlide();
      restartSlider();
    });
  }

  //  DOTS

  dots.forEach((dot) => {
    dot.addEventListener("click", function () {
      const slideNumber = Number(this.dataset.slide);

      showSlide(slideNumber);

      restartSlider();
    });
  });

  //  AUTO PLAY

  function startSlider() {
    sliderTimer = setInterval(() => {
      nextSlide();
    }, 6000);
  }

  function restartSlider() {
    clearInterval(sliderTimer);
    startSlider();
  }

  startSlider();

  //  PAUSE ON HOVER

  const hero = document.getElementById("hero");

  if (hero) {
    hero.addEventListener("mouseenter", function () {
      clearInterval(sliderTimer);
    });

    hero.addEventListener("mouseleave", function () {
      startSlider();
    });
  }

  // HERO SLIDER END

  // BESTSELLER SLIDER START
  console.log("bestseller script loaded");
  const products = [
    {
      image: "./assests/images/bestsellers/jadau-jhumka-earing.avif",
      alt: "Jadau Jhumka Earrings",
      category: "EARRINGS",
      name: "Jadau Jhumka Earrings",
      price: "₹35,900",
      badge: "NEW",
    },

    {
      image: "./assests/images/bestsellers/kundan-meena-chokar.avif",
      alt: "Kundan Meena Choker",
      category: "CHOKERS",
      name: "Kundan Meena Choker",
      price: "₹48,500",
      badge: "NEW",
    },

    {
      image: "./assests/images/bestsellers/polki-diamond-ring.avif",
      alt: "Polki Diamond Ring",
      category: "RINGS",
      name: "Polki Diamond Ring",
      price: "₹62,000",
    },

    {
      image: "./assests/images/bestsellers/temple-gold-necklace.avif",
      alt: "Temple Gold Necklace",
      category: "NECKLACES",
      name: "Temple Gold Necklace",
      price: "₹1,12,000",
      badge: "BESTSELLER",
      badgeClass: "bestseller",
    },

    {
      image: "./assests/images/bestsellers/jadau-jhumka-earing.avif",
      alt: "Classic Gold Necklace",
      category: "NECKLACES",
      name: "Classic Gold Necklace",
      price: "₹75,000",
    },

    {
      image: "./assests/images/bestsellers/kundan-meena-chokar.avif",
      alt: "Diamond Earrings",
      category: "EARRINGS",
      name: "Diamond Earrings",
      price: "₹42,500",
    },

    {
      image: "./assests/images/bestsellers/polki-diamond-ring.avif",
      alt: "Classic Gold Bangles",
      category: "BANGLES",
      name: "Classic Gold Bangles",
      price: "₹58,000",
    },

    {
      image: "./assests/images/bestsellers/temple-gold-necklace.avif",
      alt: "Diamond Solitaire Ring",
      category: "RINGS",
      name: "Diamond Solitaire Ring",
      price: "₹85,000",
    },
  ];

  const carousel = document.getElementById("bestsellerCarousel");
  const slidesContainer = document.getElementById("bestsellerSlides");

  function getItemsPerSlide() {
    if (window.innerWidth < 768) {
      return 1;
    }

    if (window.innerWidth < 992) {
      return 2;
    }

    return 4;
  }

  function createProduct(product) {
    let badge = "";

    if (product.badge) {
      badge = `
        <span class="product-badge ${product.badgeClass || ""}">
          ${product.badge}
        </span>
      `;
    }

    return `
      <div class="col-12 col-md-6 col-lg-3">

        <div class="product-card">

          <div class="product-image">

            <img
              src="${product.image}"
              alt="${product.alt}"
            >

            ${badge}

            <button
              class="wishlist-btn"
              type="button"
              aria-label="Add to wishlist"
            >
              ♡
            </button>

          </div>

          <div class="product-info">

            <span class="product-category">
              ${product.category}
            </span>

            <h3>${product.name}</h3>

            <strong>${product.price}</strong>

          </div>

        </div>

      </div>
    `;
  }

  function createCarousel() {
    const itemsPerSlide = getItemsPerSlide();

    slidesContainer.innerHTML = "";

    for (let i = 0; i < products.length; i += itemsPerSlide) {
      const slideProducts = products.slice(i, i + itemsPerSlide);

      const slide = document.createElement("div");

      slide.className = i === 0 ? "carousel-item active" : "carousel-item";

      slide.innerHTML = `
        <div class="row g-4">
          ${slideProducts.map(createProduct).join("")}
        </div>
      `;

      slidesContainer.appendChild(slide);
    }
  }

  createCarousel();

  let resizeTimer;

  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(function () {
      createCarousel();
    }, 250);
  });
  // BESTSELLER SLIDER END

  // CUSTOMER REVIEWS START

  const reviews = [
    {
      text: "Ordered from Dubai and the shipping was smooth, well-packaged, and arrived faster than expected. The diamond studs are stunning — exactly as shown on the site.",

      name: "Anjali Mehta",

      location: "Dubai, UAE",
    },

    {
      text: "The craftsmanship is beautiful and the finishing is even better in person. I absolutely loved my necklace and will definitely shop again.",

      name: "Priya Sharma",

      location: "Mumbai, India",
    },

    {
      text: "I ordered a pair of earrings for a special occasion and they were perfect. The packaging was elegant and delivery was quick.",

      name: "Riya Kapoor",

      location: "Delhi, India",
    },

    {
      text: "Beautiful jewellery with excellent attention to detail. The product looked exactly like the pictures and the overall experience was wonderful.",

      name: "Sarah Khan",

      location: "Bengaluru, India",
    },

    {
      text: "From ordering to delivery, everything was handled perfectly. The piece feels premium and the design is absolutely gorgeous.",

      name: "Neha Verma",

      location: "Jaipur, India",
    },

    {
      text: "The jewellery feels elegant and premium. I received so many compliments after wearing it. The entire experience was wonderful.",

      name: "Kavya Singh",

      location: "Lucknow, India",
    },

    {
      text: "I really loved the finishing and packaging. Everything felt carefully prepared and the jewellery looked even more beautiful in person.",

      name: "Meera Patel",

      location: "Ahmedabad, India",
    },
  ];

  const reviewText = document.getElementById("reviewText");
  const reviewName = document.getElementById("reviewName");
  const reviewLocation = document.getElementById("reviewLocation");
  const reviewContent = document.getElementById("reviewContent");
  const reviewIndicators = document.getElementById("reviewIndicators");
  const reviewPrev = document.getElementById("reviewPrev");
  const reviewNext = document.getElementById("reviewNext");

  let currentReview = 0;

  let reviewTimer;

  reviews.forEach((review, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "review-dot";
    dot.setAttribute("aria-label", `Go to review ${index + 1}`);
    dot.addEventListener("click", function () {
      changeReview(index);

      restartReviews();
    });

    reviewIndicators.appendChild(dot);
  });

  const reviewDots = document.querySelectorAll(".review-dot");

  function changeReview(index) {
    /* Loop to first */

    if (index >= reviews.length) {
      index = 0;
    }

    /* Loop to last */

    if (index < 0) {
      index = reviews.length - 1;
    }

    /* Fade out */

    reviewContent.classList.remove("fade-in");

    reviewContent.classList.add("fade-out");

    /* Change content */

    setTimeout(function () {
      const review = reviews[index];

      reviewText.textContent = review.text;

      reviewName.textContent = review.name;

      reviewLocation.textContent = review.location;

      /* Update indicators */

      reviewDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === index);
      });

      currentReview = index;

      /* Fade in */

      reviewContent.classList.remove("fade-out");

      reviewContent.classList.add("fade-in");
    }, 300);
  }

  reviewNext.addEventListener("click", function () {
    changeReview(currentReview + 1);

    restartReviews();
  });

  reviewPrev.addEventListener("click", function () {
    changeReview(currentReview - 1);

    restartReviews();
  });

  function startReviews() {
    reviewTimer = setInterval(function () {
      changeReview(currentReview + 1);
    }, 5000);
  }
  function restartReviews() {
    clearInterval(reviewTimer);

    startReviews();
  }
  changeReview(0);
  startReviews();
  // CUSTOMER REVIEWS END

  // INSTAGRAM FEED START

  const instagramPosts = [
    {
      image: "./assests/images/categories/bangels.jpg",
      alt: "Khushi Gems jewellery",
    },
    {
      image: "./assests/images/categories/chokers.jpg",
      alt: "Khushi Gems jewellery",
    },
    {
      image: "./assests/images/categories/diamonds.jpg",
      alt: "Khushi Gems jewellery",
    },
    {
      image: "./assests/images/categories/earings.jpg",
      alt: "Khushi Gems jewellery",
    },
    {
      image: "./assests/images/categories/maang-tika.jpg",
      alt: "Khushi Gems jewellery",
    },
    {
      image: "./assests/images/categories/rings.jpg",
      alt: "Khushi Gems jewellery",
    },
  ];

  const instagramTrack = document.getElementById("instagramTrack");

  function createInstagramPost(post) {
    return `
    <a href="#" class="instagram-card">

      <img
        src="${post.image}"
        alt="${post.alt}"
      >

      <div class="instagram-overlay">

        <i class="bi bi-instagram"></i>

        <span>View Post</span>

      </div>

    </a>
  `;
  }

  /* Create two copies */

  const posts = instagramPosts.map(createInstagramPost).join("");

  instagramTrack.innerHTML = posts + posts;
  // INSTAGRAM FEED END
});
