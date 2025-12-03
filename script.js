document.querySelectorAll(".hp-title").forEach((h1) => {
  h1.addEventListener("mouseenter", () => {
    h1.style.transform = "translateY(-10px)";
    h1.style.transition = "transform 0.3s";
  });

  h1.addEventListener("mouseleave", () => {
    h1.style.transform = "translateY(0px)";
  });
});

//
const mainImg = document.getElementById("mainImg");

// Create overlay
const overlay = document.createElement("div");
overlay.style.position = "fixed";
overlay.style.top = "0";
overlay.style.left = "0";
overlay.style.width = "100vw";
overlay.style.height = "100vh";
overlay.style.background = "rgba(0,0,0,0.6)";
overlay.style.backdropFilter = "blur(8px)";
overlay.style.display = "none";
overlay.style.justifyContent = "center";
overlay.style.alignItems = "center";
overlay.style.zIndex = "1000";

// Popup container
const popupBox = document.createElement("div");
popupBox.style.position = "relative";
popupBox.style.width = "300px";
popupBox.style.borderRadius = "12px";
popupBox.style.overflow = "hidden";
popupBox.style.boxShadow = "0 20px 40px rgba(0,0,0,0.5)";

// Popup image
const popupImg = document.createElement("img");
popupImg.src = "./Images/hpletter.jpg";
popupImg.style.width = "100%";
popupImg.style.display = "block";
popupImg.style.cursor = "pointer";

// TEXT OVERLAY
const overlayText = document.createElement("div");
overlayText.innerText =
  "🪄 You're Invited to Harry Potter Fan Fest. Please be there on 21st";
overlayText.style.position = "absolute";
overlayText.style.inset = "0";
overlayText.style.display = "flex";
overlayText.style.alignItems = "center";
overlayText.style.justifyContent = "center";
overlayText.style.background = "rgba(0,0,0,0.5)";
overlayText.style.color = "white";
overlayText.style.fontSize = "18px";
overlayText.style.fontWeight = "600";
overlayText.style.opacity = "0";
overlayText.style.transition = "opacity 1.2s ease, transform 1.2s ease";
overlayText.style.transform = "scale(0.95)";
(overlayText.style.fontFamily = "Harry Potter"), "serif";
overlayText.style.letterSpacing = "2px";
overlayText.style.textShadow = "0 0 8px gold";

overlayText.style.animation = "flicker 1.5s infinite alternate";

// Close button
const closeBtn = document.createElement("div");
closeBtn.innerHTML = "&times;";
closeBtn.style.position = "absolute";
closeBtn.style.top = "8px";
closeBtn.style.right = "10px";
closeBtn.style.fontSize = "24px";
closeBtn.style.color = "white";
closeBtn.style.cursor = "pointer";
closeBtn.style.zIndex = "10";

// Show text on hover
popupBox.addEventListener("mouseenter", () => {
  overlayText.style.opacity = "1";
  overlayText.style.transform = "scale(1)";
  speakText(overlayText.innerText);
});

popupBox.addEventListener("mouseleave", () => {
  overlayText.style.opacity = "0";
  overlayText.style.transform = "scale(0.95)";
});

// Scroll reveal as well
popupBox.addEventListener(
  "wheel",
  () => {
    overlayText.style.opacity = "1";
  },
  { once: true }
);

// Close actions
closeBtn.addEventListener("click", () => {
  overlay.style.display = "none";
  speechSynthesis.cancel();
});

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    overlay.style.display = "none";
    speechSynthesis.cancel();
  }
});

// Build popup
popupBox.appendChild(popupImg);
popupBox.appendChild(overlayText);
popupBox.appendChild(closeBtn);
overlay.appendChild(popupBox);
document.body.appendChild(overlay);

// Open popup
mainImg.addEventListener("click", () => {
  overlay.style.display = "flex";
});

// Readout Text
function speakText(text) {
  if ("speechSynthesis" in window) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 0.9; // speed
    speech.pitch = 1.1; // tone
    speech.volume = 1; // loudness

    // Select a good English voice if available
    const voices = speechSynthesis.getVoices();
    speech.voice = voices.find((v) => v.lang === "en-GB") || voices[0];

    window.speechSynthesis.cancel(); // Stop previous speech
    speechSynthesis.speak(speech);
  }
}

// Shuffle Images

let photos = [
  "https://ew.com/thmb/0hTs8QZFvlep27JSJezkxyY-CX0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/kit-1-24c3b3522bf84fc0b0a971cb3b9fdb06.jpg",
  "https://thumbs.dreamstime.com/b/sign-platform-hogwarts-express-king-s-cross-london-85923963.jpg",
  "https://i.pinimg.com/736x/02/17/37/021737d718d4c3d1a267e106027e1eca.jpg",
];

var index = 0;
document.getElementById("photo").src = photos[index];

function shuffle() {
  const img = document.getElementById("photo");
  img.style.opacity = 0;

  setTimeout(() => {
    var s = photos[0];
    photos[0] = photos[1];
    photos[1] = photos[2];
    photos[2] = s;

    img.src = photos[0];
    img.style.opacity = 1;
  }, 200);
}

// Band
var text = document.getElementById("text");
text.innerText =
  "Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ Harry Potter ⭐ Fan Fest ⭐ ";
var position = 0;

function scrollText() {
  position -= 0.05;

  text.style.left = position + "%";

  if (position < -100) {
    position = 100;
  }

  requestAnimationFrame(scrollText);
}
scrollText();

// video container
const container = document.getElementById("videoContainer");

videoContainer.style.height = "60vh";
videoContainer.style.display = "flex";
videoContainer.style.justifyContent = "center";
videoContainer.style.alignItems = "center";
videoContainer.style.backgroundImage =
  "url('./Images/footsteps.gif'), url('./Images/backmap.jpg')";
const iframe = document.createElement("iframe");
iframe.width = "560";
iframe.height = "315";
iframe.src = "https://www.youtube.com/embed/fFGS4zZWGoA?si=6y_dhvQnOIOxZZGD";
iframe.title = "YouTube video player";
iframe.allow =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
iframe.allowFullscreen = true;
container.appendChild(iframe);

// Guest
const guests = [
  { name: "Daniel Radcliffe", photo: "./Images/Daniel.jpeg" },
  { name: "Emma Watson", photo: "./Images/Emma.jpeg" },
  { name: "Rupert Grint", photo: "./Images/Rupert.jpg" },
  { name: "Tom Felton", photo: "./Images/Tom.jpg" },
  { name: "Ralph Fiennes", photo: "./Images/Ralph.jpeg" },
];

const guestlist = document.getElementById("guestList");

guests.forEach((g) => {
  const div = document.createElement("div");
  div.className = "guest";

  div.innerHTML = `
        <img src="${g.photo}">
        <div class="guest-name">${g.name}</div>
      `;

  guestlist.appendChild(div);
});

// Store
const store = [
  {
    category: "Wands",
    items: [
      {
        name: "Harry Potter's Wand",
        price: 29.99,
        image: "./Images/harrywand.jpg",
      },
      {
        name: "Hermione Granger's Wand",
        price: 34.99,
        image: "./Images/Hermionewand.jpg",
      },
      {
        name: "Lord Voldemort's Wand",
        price: 39.99,
        image: "./Images/Voldemortwand.jpg",
      },
    ],
  },

  {
    category: "Cloaks",
    items: [
      {
        name: "Gryffindor Cloak",
        price: 49.99,
        image: "./Images/GryffindorCloak.jpeg",
      },
      {
        name: "Revenclawn Cloak",
        price: 49.99,
        image: "./Images/revenclawclock.jpg",
      },
      {
        name: "Hufflepuff Cloak",
        price: 49.99,
        image: "./Images/hufflepuffclock.jpg",
      },
      {
        name: "Slytherin Cloak",
        price: 49.99,
        image: "./Images/Slytherinclock.jpg",
      },
    ],
  },

  {
    category: "Mugs",
    items: [
      { name: "Hogwarts Mug", price: 14.99, image: "./Images/hogwartsmug.jpg" },
      { name: "Gryffindor's Mug", price: 12.99, image: "./Images/gmug.jpg" },
    ],
  },

  {
    category: "Quills",
    items: [
      {
        name: "Red Golden Eagle Quill",
        price: 9.99,
        image: "./Images/gguill.png",
      },
      {
        name: "Blue Golden Eagle Quill",
        price: 9.99,
        image: "./Images/squill.png",
      },
      {
        name: "Green Golden Eagle Quill",
        price: 19.99,
        image: "./Images/rquill.png",
      },
    ],
  },

  {
    category: "Books",
    items: [
      {
        name: "The Complete Collection",
        price: 24.99,
        image: "./Images/hpbooks.jpg",
      },
    ],
  },

  {
    category: "Badges",
    items: [
      { name: "Hogwarts Badge", price: 4.99, image: "./Images/hpbadge.jpg" },
      { name: "Gryffindor Badge", price: 4.99, image: "./Images/gbadges.jpg" },
      { name: "Pack of 6 Badges", price: 4.99, image: "./Images/hbadges.jpg" },
    ],
  },

  {
    category: "Trunks",
    items: [
      {
        name: "Hogwarts School Trunk",
        price: 89.99,
        image: "./Images/hptrunk.jpg",
      },
    ],
  },
];

const storeContainer = document.getElementById("storeContainer");

store.forEach((section) => {
  const categoryBlock = document.createElement("div");

  categoryBlock.innerHTML = `<h2>${section.category}</h2>`;

  section.items.forEach((item) => {
    categoryBlock.innerHTML += `
      <div class="item">
        <img src="${item.image}" class="item-img">
        <div class="item-name">${item.name}</div>
        <div class="item-price">₹${item.price}</div>
      </div>
    `;
  });

  storeContainer.appendChild(categoryBlock);
});

// About

const about = document.getElementById("about");

const hero = document.createElement("div");
hero.className = "hero";

hero.innerHTML = `

  <h1 class="about-text">
    Get Your Ticket for<br>
    the Community-Led<br>
    Event of the Year
  </h1>

  <p class="about-text1">
    As web designers and developers, this is the kind of event we desperately
    wanted, so we created it. No stuffy conference rooms, no dull corporate halls,
    just a lovely community sharing knowledge with a pint and a burger in hand.
  </p>

<button class="btn" onclick="openTickets()">Buy Tickets</button>
`;

about.appendChild(hero);

function openTickets() {
  window.location.href = "ticket.html";
}

// Booking Part

// Footer
function submitForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("message");

  if (!name || !email) {
    msg.textContent = "Please fill out both fields.";
    msg.style.color = "red";
    return;
  }

  msg.textContent = `Thanks, ${name}! We'll contact you at ${email}.`;
  msg.style.color = "lightgreen";
}
