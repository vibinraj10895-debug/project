
// =====================================
// AMALA DAILY NEEDS - MAIN JAVASCRIPT
// =====================================

// INTRO ANIMATION
const intro = document.getElementById("intro");
const skipIntro = document.getElementById("skipIntro");

function closeIntro() {
  if (!intro || intro.classList.contains("hide")) return;

  intro.classList.add("open");

  setTimeout(() => {
    intro.classList.add("hide");
  }, 1600);
}

skipIntro.addEventListener("click", closeIntro);
window.addEventListener("load", () => {
  setTimeout(closeIntro, 3500);
});


// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("show");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});


// PROFILE IMAGE UPLOAD
const logoUpload = document.getElementById("logoUpload");
const profileImage = document.getElementById("profileImage");

logoUpload.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image file.");
    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {
    profileImage.src = event.target.result;
  };

  reader.readAsDataURL(file);
});


// PRODUCT DATA
const products = [
  {
    en: "Cooking Oil",
    ta: "சமையல் எண்ணெய்",
    keywords: ["oil", "cooking oil", "எண்ணெய்"],
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=700"
  },
  {
    en: "Potato",
    ta: "உருளைக்கிழங்கு",
    keywords: ["potato", "உருளை", "உருளைக்கிழங்கு"],
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=700"
  },
  {
    en: "Rice",
    ta: "அரிசி",
    keywords: ["rice", "அரிசி"],
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700"
  },
  {
    en: "Tomato",
    ta: "தக்காளி",
    keywords: ["tomato", "தக்காளி"],
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700"
  },
  {
    en: "Fresh Vegetables",
    ta: "புதிய காய்கறிகள்",
    keywords: ["vegetable", "vegetables", "காய்கறி", "காய்கறிகள்"],
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700"
  },
  {
    en: "Fresh Fruits",
    ta: "பழங்கள்",
    keywords: ["fruit", "fruits", "பழம்", "பழங்கள்"],
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700"
  },
  {
    en: "Milk",
    ta: "பால்",
    keywords: ["milk", "பால்"],
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=700"
  },
  {
    en: "Bread",
    ta: "பிரெட்",
    keywords: ["bread", "பிரெட்"],
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700"
  },
  {
    en: "Eggs",
    ta: "முட்டை",
    keywords: ["egg", "eggs", "முட்டை"],
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=700"
  },
  {
    en: "Toothpaste",
    ta: "பற்பசை",
    keywords: ["toothpaste", "பற்பசை"],
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=700"
  },
  {
    en: "Bath Soap",
    ta: "குளியல் சோப்பு",
    keywords: ["soap", "bath soap", "சோப்பு"],
    image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=700"
  },
  {
    en: "Biscuits",
    ta: "பிஸ்கட்",
    keywords: ["biscuit", "biscuits", "பிஸ்கட்"],
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=700"
  },
  {
    en: "Coffee",
    ta: "காபி",
    keywords: ["coffee", "காபி"],
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=700"
  },
  {
    en: "Tea",
    ta: "தேயிலை",
    keywords: ["tea", "தேநீர்", "தேயிலை"],
    image: "https://images.unsplash.com/photo-1544787219-7f47deb58556?w=700"
  },
  {
    en: "Onion",
    ta: "வெங்காயம்",
    keywords: ["onion", "வெங்காயம்"],
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=700"
  },
  {
    en: "Banana",
    ta: "வாழைப்பழம்",
    keywords: ["banana", "வாழை", "வாழைப்பழம்"],
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700"
  }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const searchStatus = document.getElementById("searchStatus");

let currentLanguage = "en";


// RENDER PRODUCTS
function renderProducts(list) {
  productGrid.innerHTML = "";

  noResults.hidden = list.length !== 0;

  list.forEach(product => {
    const productName =
      currentLanguage === "ta" ? product.ta : product.en;

    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = productName;
    image.loading = "lazy";
    image.onerror = function () {
      this.style.display = "none";
    };

    const details = document.createElement("div");
    details.className = "product-details";

    const heading = document.createElement("h3");
    heading.textContent = productName;

    const actions = document.createElement("div");
    actions.className = "product-actions";

    const exploreButton = document.createElement("button");
    exploreButton.textContent =
      currentLanguage === "ta" ? "விவரங்கள்" : "Explore";

    exploreButton.addEventListener("click", () => {
      const message = currentLanguage === "ta"
        ? `${product.ta} பற்றிய விவரங்களுக்கு கடையைத் தொடர்பு கொள்ளுங்கள்.`
        : `Contact our store for details about ${product.en}.`;

      alert(message);
    });

    const contactButton = document.createElement("button");
    contactButton.textContent =
      currentLanguage === "ta" ? "தொடர்பு" : "Contact";

    contactButton.addEventListener("click", () => {
      const message = `Hello AMALA DAILY NEEDS, I would like to enquire about ${product.en}. Please share the details.`;

      window.open(
        "https://wa.me/917845182007?text=" +
        encodeURIComponent(message),
        "_blank"
      );
    });

    actions.append(exploreButton, contactButton);
    details.append(heading, actions);
    card.append(image, details);
    productGrid.appendChild(card);
  });
}

renderProducts(products);


// PRODUCT SEARCH
function searchProducts() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const names = [
      product.en,
      product.ta,
      ...product.keywords
    ];

    return names.some(name =>
      name.toLowerCase().includes(query)
    );
  });

  renderProducts(filtered);

  if (query) {
    searchStatus.textContent =
      filtered.length + " product(s) found";
  } else {
    searchStatus.textContent = "";
  }
}

searchInput.addEventListener("input", searchProducts);


// VOICE SEARCH
const voiceBtn = document.getElementById("voiceBtn");

voiceBtn.addEventListener("click", () => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Voice search is not supported in this browser. Please use Chrome.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = currentLanguage === "ta" ? "ta-IN" : "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  searchStatus.textContent =
    currentLanguage === "ta"
      ? "கேட்கிறது... இப்போது பேசுங்கள்"
      : "Listening... Speak now";

  voiceBtn.textContent = "🔴";

  recognition.onresult = event => {
    const spokenText = event.results[0][0].transcript;
    searchInput.value = spokenText;
    searchProducts();
  };

  recognition.onerror = () => {
    searchStatus.textContent =
      "Voice search failed. Check microphone permission.";
  };

  recognition.onend = () => {
    voiceBtn.textContent = "🎙";
  };

  recognition.start();
});


// TAMIL / ENGLISH LANGUAGE SWITCH
const languageBtn = document.getElementById("languageBtn");

const translations = {
  en: {
    nav: ["Home", "Shop", "About Us", "Contact", "Games"],
    heroEyebrow: "YOUR EVERYDAY SHOPPING DESTINATION",
    heroTitle: "AMALA DAILY NEEDS",
    heroSubtitle: "Everything You Need. Every Day.",
    heroDescription: "Fresh products, daily essentials and friendly service — all in one place.",
    heroButton: "EXPLORE OUR STORE ↗",
    shopEyebrow: "OUR COLLECTION",
    shopTitle: "Explore Products",
    shopDescription: "Find your everyday essentials.",
    searchPlaceholder: "Search products...",
    aboutEyebrow: "GET TO KNOW US",
    aboutTitle: "About AMALA DAILY NEEDS",
    aboutText1: "AMALA DAILY NEEDS is your neighbourhood destination for everyday grocery and household essentials.",
    aboutText2: "Our aim is to make daily shopping simple and convenient with a variety of essential products in one place.",
    aboutButton: "CONTACT OUR STORE ↗",
    contactEyebrow: "WE ARE HERE TO HELP",
    contactTitle: "Contact Us",
    contactDescription: "Reach out to AMALA DAILY NEEDS.",
    location: "Our Location",
    care: "Customer Care",
    whatsapp: "WhatsApp",
    landline: "Landline",
    visit: "VISIT OUR STORE",
    mapTitle: "Find Us on the Map",
    enquiry: "Send Us an Enquiry",
    name: "Your name",
    phone: "Your phone number",
    product: "Product / Enquiry",
    message: "Write your message...",
    send: "SEND VIA WHATSAPP ↗",
    gameEyebrow: "TAKE A LITTLE BREAK",
    gameTitle: "Fruit Memory Match",
    gameDescription: "Find all six matching fruit pairs!",
    restart: "↻ Restart",
    gameMessage: "Find the matching fruits!"
  },

  ta: {
    nav: ["முகப்பு", "கடை", "எங்களைப் பற்றி", "தொடர்பு", "விளையாட்டு"],
    heroEyebrow: "உங்கள் தினசரி ஷாப்பிங் இடம்",
    heroTitle: "AMALA DAILY NEEDS",
    heroSubtitle: "உங்களுக்குத் தேவையான அனைத்தும். தினமும்.",
    heroDescription: "புதிய பொருட்கள், அன்றாடத் தேவைகள் மற்றும் அன்பான சேவை — அனைத்தும் ஒரே இடத்தில்.",
    heroButton: "எங்கள் கடையைப் பாருங்கள் ↗",
    shopEyebrow: "எங்கள் பொருட்கள்",
    shopTitle: "பொருட்களை ஆராயுங்கள்",
    shopDescription: "உங்கள் அன்றாடத் தேவையான பொருட்களைத் தேடுங்கள்.",
    searchPlaceholder: "பொருட்களைத் தேடுங்கள்...",
    aboutEyebrow: "எங்களைப் பற்றி தெரிந்துகொள்ளுங்கள்",
    aboutTitle: "AMALA DAILY NEEDS பற்றி",
    aboutText1: "AMALA DAILY NEEDS உங்கள் அன்றாட மளிகை மற்றும் வீட்டுத் தேவைகளுக்கான அருகிலுள்ள கடையாகும்.",
    aboutText2: "அத்தியாவசியப் பொருட்களை ஒரே இடத்தில் வழங்கி தினசரி ஷாப்பிங்கை எளிமையாக்குவதே எங்கள் நோக்கம்.",
    aboutButton: "எங்களைத் தொடர்பு கொள்ளுங்கள் ↗",
    contactEyebrow: "உங்களுக்கு உதவ நாங்கள் இருக்கிறோம்",
    contactTitle: "எங்களைத் தொடர்பு கொள்ளுங்கள்",
    contactDescription: "AMALA DAILY NEEDS கடையைத் தொடர்பு கொள்ளுங்கள்.",
    location: "எங்கள் முகவரி",
    care: "வாடிக்கையாளர் சேவை",
    whatsapp: "வாட்ஸ்அப்",
    landline: "தொலைபேசி",
    visit: "எங்கள் கடைக்கு வாருங்கள்",
    mapTitle: "வரைபடத்தில் எங்களைக் கண்டறியுங்கள்",
    enquiry: "உங்கள் விசாரணையை அனுப்புங்கள்",
    name: "உங்கள் பெயர்",
    phone: "உங்கள் தொலைபேசி எண்",
    product: "பொருள் / விசாரணை",
    message: "உங்கள் செய்தியை எழுதுங்கள்...",
    send: "வாட்ஸ்அப் மூலம் அனுப்புங்கள் ↗",
    gameEyebrow: "சிறிது நேரம் விளையாடுங்கள்",
    gameTitle: "பழங்கள் நினைவாற்றல் விளையாட்டு",
    gameDescription: "ஆறு பொருந்தும் பழ ஜோடிகளையும் கண்டுபிடியுங்கள்!",
    restart: "↻ மீண்டும் தொடங்கு",
    gameMessage: "பொருந்தும் பழங்களைக் கண்டுபிடியுங்கள்!"
  }
};

function setLanguage(language) {
  currentLanguage = language;
  const t = translations[language];

  document.querySelectorAll("nav a").forEach((link, index) => {
    link.textContent = t.nav[index];
  });

  document.querySelector(".hero .eyebrow").textContent = t.heroEyebrow;
  document.querySelector(".hero h1").textContent = t.heroTitle;
  document.querySelector(".hero h2").textContent = t.heroSubtitle;
  document.querySelector(".hero-description").textContent = t.heroDescription;
  document.querySelector(".hero .main-btn").textContent = t.heroButton;

  document.querySelector("#shop .eyebrow").textContent = t.shopEyebrow;
  document.querySelector("#shop h2").textContent = t.shopTitle;
  document.querySelector("#shop .section-heading > p:last-child").textContent = t.shopDescription;
  searchInput.placeholder = t.searchPlaceholder;

  document.querySelector("#about .eyebrow").textContent = t.aboutEyebrow;
  document.querySelector("#about h2").textContent = t.aboutTitle;
  document.querySelectorAll("#about .about-content p:not(.eyebrow)")[0].textContent = t.aboutText1;
  document.querySelectorAll("#about .about-content p:not(.eyebrow)")[1].textContent = t.aboutText2;
  document.querySelector("#about .main-btn").textContent = t.aboutButton;

  document.querySelector("#contact .eyebrow").textContent = t.contactEyebrow;
  document.querySelector("#contact .section-heading h2").textContent = t.contactTitle;
  document.querySelector("#contact .section-heading > p:last-child").textContent = t.contactDescription;

  const cards = document.querySelectorAll(".contact-card h3");
  [t.location, t.care, t.whatsapp, t.landline].forEach((value, index) => {
    cards[index].textContent = value;
  });

  document.querySelector(".map-panel .eyebrow").textContent = t.visit;
  document.querySelector(".map-panel h3").textContent = t.mapTitle;
  document.querySelector(".message-panel h3").textContent = t.enquiry;

  document.getElementById("customerName").placeholder = t.name;
  document.getElementById("customerPhone").placeholder = t.phone;
  document.getElementById("customerProduct").placeholder = t.product;
  document.getElementById("customerMessage").placeholder = t.message;
  document.querySelector("#contactForm button").textContent = t.send;

  document.querySelector("#games .eyebrow").textContent = t.gameEyebrow;
  document.querySelector("#games .section-heading h2").textContent = t.gameTitle;
  document.querySelector("#games .section-heading > p:last-child").textContent = t.gameDescription;
  document.getElementById("restartGame").textContent = t.restart;
  document.getElementById("gameMessage").textContent = t.gameMessage;

  languageBtn.textContent = language === "en" ? "தமிழ்" : "English";

  renderProducts(products);
}

languageBtn.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "ta" : "en");
});


// WHATSAPP ENQUIRY FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const product = document.getElementById("customerProduct").value.trim();
  const message = document.getElementById("customerMessage").value.trim();

  if (!name || !phone || !message) {
    alert("Please fill in your name, phone number and message.");
    return;
  }

  const whatsappMessage =
    `Hello AMALA DAILY NEEDS!\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Product / Enquiry: ${product || "Not specified"}\n` +
    `Message: ${message}`;

  const whatsappURL =
    "https://wa.me/917845182007?text=" +
    encodeURIComponent(whatsappMessage);

  window.open(whatsappURL, "_blank");
});


// =====================================
// FRUIT MEMORY MATCH GAME
// =====================================

const fruits = [
  { icon: "🍎", name: "Apple" },
  { icon: "🍌", name: "Banana" },
  { icon: "🍇", name: "Grapes" },
  { icon: "🍊", name: "Orange" },
  { icon: "🍉", name: "Watermelon" },
  { icon: "🍍", name: "Pineapple" }
];

const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const matchesDisplay = document.getElementById("matches");
const gameMessage = document.getElementById("gameMessage");
const restartGame = document.getElementById("restartGame");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
let gameRound = 0;

function shuffle(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function startGame() {
  gameRound++;

  const currentRound = gameRound;

  firstCard = null;
  secondCard = null;
  lockBoard = false;
  moves = 0;
  matches = 0;

  movesDisplay.textContent = "0";
  matchesDisplay.textContent = "0 / 6";
  gameMessage.textContent =
    currentLanguage === "ta"
      ? "பொருந்தும் பழங்களைக் கண்டுபிடியுங்கள்!"
      : "Find the matching fruits!";

  gameBoard.innerHTML = "";

  const gameCards = shuffle([...fruits, ...fruits]);

  gameCards.forEach((fruit, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "fruit-card";
    card.dataset.name = fruit.name;
    card.dataset.index = index;

    card.innerHTML = `
      <span class="fruit-icon">❔</span>
      <span class="fruit-name">?</span>
    `;

    card.setAttribute("aria-label", "Hidden fruit");

    card.addEventListener("click", () => {
      flipCard(card, fruit, currentRound);
    });

    gameBoard.appendChild(card);
  });
}

function flipCard(card, fruit, round) {
  if (lockBoard) return;
  if (card.classList.contains("revealed")) return;
  if (card.classList.contains("matched")) return;

  card.classList.add("revealed");
  card.querySelector(".fruit-icon").textContent = fruit.icon;
  card.querySelector(".fruit-name").textContent = fruit.name;
  card.setAttribute("aria-label", fruit.name);

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moves++;

  movesDisplay.textContent = moves;
  lockBoard = true;

  if (firstCard.dataset.name === secondCard.dataset.name) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    matches++;
    matchesDisplay.textContent = `${matches} / 6`;

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    if (matches === 6) {
      gameMessage.textContent =
        currentLanguage === "ta"
          ? `வாழ்த்துகள்! ${moves} முயற்சிகளில் வெற்றி பெற்றீர்கள்!`
          : `Congratulations! You won in ${moves} moves!`;
    } else {
      gameMessage.textContent =
        currentLanguage === "ta"
          ? "சரியான ஜோடி! அருமை!"
          : "Perfect match! Well done!";
    }
  } else {
    gameMessage.textContent =
      currentLanguage === "ta"
        ? "மீண்டும் முயற்சி செய்யுங்கள்!"
        : "Not a match. Try again!";

    const currentFirst = firstCard;
    const currentSecond = secondCard;

    setTimeout(() => {
      // Ignore an old timer if the game has been restarted.
      if (round !== gameRound) return;

      currentFirst.classList.remove("revealed");
      currentSecond.classList.remove("revealed");

      currentFirst.querySelector(".fruit-icon").textContent = "❔";
      currentFirst.querySelector(".fruit-name").textContent = "?";
      currentSecond.querySelector(".fruit-icon").textContent = "❔";
      currentSecond.querySelector(".fruit-name").textContent = "?";

      currentFirst.setAttribute("aria-label", "Hidden fruit");
      currentSecond.setAttribute("aria-label", "Hidden fruit");

      firstCard = null;
      secondCard = null;
      lockBoard = false;
    }, 850);
  }
}

restartGame.addEventListener("click", startGame);

startGame();
