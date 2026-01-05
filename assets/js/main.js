// GAME CARDS DATA
const gameCards = [
  {
    title: "Call of Duty Mobile",
    img: "assets/img/Call Of Duty Mobile.jfif",
    desc: "Next-gen FPS gaming experience with stunning graphics."
  },
  {
    title: "PUBG Mobile",
    img: "assets/img/Pubg 2019 New 4k.jfif",
    desc: "Battle Royale survival with intense action choose your console now."
  },
  {
    title: "Need For Speed: Rivals",
    img: "assets/img/Need For Speed_ Rivals INTRO 4K (PC) No Commentary.jpg",
    desc: "Road racing with police chases and high-speed adrenaline ."
  },

];

// FUNCTION TO CREATE CARDS
function generateCards() {
  const container = document.getElementById("cardsContainer");

  gameCards.forEach(game => {
    const card = `
      <div class="col-md-4">
        <div class="card game-card">
          <img src="${game.img}" alt="${game.title}">
          <div class="card-body">
            <h5 class="card-title">${game.title}</h5>
            <p class="card-text">${game.desc}</p>
            <button class="btn w-100"><a href="games.html" class="btn-outline2">Download</a></button>
          </div>
        </div>
      </div>
    `;
    container.innerHTML += card;
  });
}

generateCards();
// Scroll Reveal Animation for Hero Banner
const heroSection = document.querySelector(".hero-animate");

function revealHero() {
  const triggerPoint = window.innerHeight * 0.85;

  const heroTop = heroSection.getBoundingClientRect().top;

  if (heroTop < triggerPoint) {
    heroSection.classList.add("active");
  }
}

window.addEventListener("scroll", revealHero);
window.addEventListener("load", revealHero);

document.addEventListener("DOMContentLoaded", function () {
  const breadcrumb = document.getElementById("dynamicBreadcrumb");
  if (!breadcrumb) return;

  const path = window.location.pathname.split("/").pop();

  const pages = {
    "index.html": "Home",
    "about.html": "About",
    "games.html": "Games",
    "contact.html": "Contact",
    "console.html": "Console",
    "compare.html": "Compare",
    "playstation.html": "PlayStation",
    "xbox.html": "Xbox",
    "nintendo.html": "Nintendo"
  };

  // Home always first
  breadcrumb.innerHTML = `
    <li class="breadcrumb-item">
      <a href="index.html">Home</a>
    </li>
  `;

  // Current page
  if (pages[path] && path !== "index.html") {
    breadcrumb.innerHTML += `
      <li class="breadcrumb-item active" aria-current="page">
        ${pages[path]}
      </li>
    `;
  }
});

document.addEventListener("DOMContentLoaded", function () {

  const breadcrumb = document.getElementById("dynamicBreadcrumb");
  if (!breadcrumb) return;

  const page = window.location.pathname.split("/").pop();

  const breadcrumbMap = {
    "index.html": ["Home"],
    "about.html": ["Home", "About"],
    "games.html": ["Home", "Games"],
    "contact.html": ["Home", "Contact"],

    "console.html": ["Home", "Console"],
    "playstation.html": ["Home", "Console", "PlayStation"],
    "xbox.html": ["Home", "Console", "Xbox"],
    "nintendo.html": ["Home", "Console", "Nintendo"],

    "compare.html": ["Home", "Compare"]
  };

  const links = {
    "Home": "index.html",
    "About": "about.html",
    "Games": "games.html",
    "Contact": "contact.html",
    "Console": "console.html",
    "PlayStation": "playstation.html",
    "Xbox": "xbox.html",
    "Nintendo": "nintendo.html",
    "Compare": "compare.html"
  };

  const trail = breadcrumbMap[page] || ["Home"];
  breadcrumb.innerHTML = "";

  trail.forEach((item, index) => {
    if (index === trail.length - 1) {
      breadcrumb.innerHTML += `<li class="breadcrumb-item active">${item}</li>`;
    } else {
      breadcrumb.innerHTML += `<li class="breadcrumb-item"><a href="${links[item]}">${item}</a></li>`;
    }
  });

});

        // Add some interactive features
        document.addEventListener('DOMContentLoaded', function() {
            // Add hover effect to carousel controls
            const carouselControls = document.querySelectorAll('.carousel-control-prev, .carousel-control-next');
            carouselControls.forEach(control => {
                control.addEventListener('mouseenter', function() {
                    this.style.backgroundColor = 'rgba(0, 200, 255, 0.9)';
                });
                control.addEventListener('mouseleave', function() {
                    this.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
                });
            });
            
            // Add click effect to carousel indicators
            const carouselIndicators = document.querySelectorAll('.carousel-indicators button');
            carouselIndicators.forEach(indicator => {
                indicator.addEventListener('click', function() {
                    // Remove active class from all indicators
                    carouselIndicators.forEach(ind => ind.classList.remove('active'));
                    // Add active class to clicked indicator
                    this.classList.add('active');
                });
            });
            
            // Add animation to buttons on hover
            const buttons = document.querySelectorAll('.btn-main, .btn-outline');
            buttons.forEach(button => {
                button.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-5px)';
                });
                button.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        });
   

