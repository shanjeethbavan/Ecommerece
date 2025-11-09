const products = [
  { name: "Smartwatch", price: 3500 },
  { name: "Wireless Earbuds", price: 2500 },
  { name: "Bluetooth Speaker", price: 1800 }
];

function show(page) {
  const main = document.getElementById("main");

  if (page === "home") {
    main.innerHTML = `
      <h2>Welcome to E-Commerce Portal</h2>
      <p>Shop top products, manage wishlist, orders, reviews, and more!</p>`;
  }

  if (page === "products") {
    main.innerHTML = "<h2>Products</h2><div class='grid'>" +
      products.map(p => `
        <div class='card'>
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <button onclick='addWishlist("${p.name}")'>Add to Wishlist</button>
        </div>
      `).join("") + "</div>";
  }

  if (page === "contact") {
    main.innerHTML = `
      <h2>Contact Us</h2>
      <form onsubmit="event.preventDefault();alert('Message sent!')">
        <input type="text" placeholder="Name" required>
        <input type="email" placeholder="Email" required>
        <textarea placeholder="Your message..." required></textarea>
        <button>Send</button>
      </form>`;
  }

  if (page === "about") {
    main.innerHTML = `
      <h2>About Us</h2>
      <p>This is a simple e-commerce portal demo built using only HTML, CSS, and JavaScript.</p>`;
  }

  if (page === "login") {
    main.innerHTML = `
      <h2>Login</h2>
      <form onsubmit="loginUser(event)">
        <input id="login-email" type="email" placeholder="Email" required>
        <input id="login-password" type="password" placeholder="Password" required>
        <div id="login-error" class="error"></div>
        <button>Login</button>
      </form>`;
  }

  if (page === "register") {
    main.innerHTML = `
      <h2>Register</h2>
      <form onsubmit="registerUser(event)">
        <input id="reg-name" type="text" placeholder="Full Name" required>
        <input id="reg-email" type="email" placeholder="Email" required>
        <input id="reg-password" type="password" placeholder="Password (min 8 chars)" required>
        <input id="reg-password2" type="password" placeholder="Confirm Password" required>
        <div id="reg-error" class="error"></div>
        <button>Register</button>
      </form>`;
  }
}

function addWishlist(item) {
  let w = JSON.parse(localStorage.getItem("wishlist") || "[]");
  if (!w.includes(item)) w.push(item);
  localStorage.setItem("wishlist", JSON.stringify(w));
  alert(item + " added to wishlist!");
}

function registerUser(e) {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const pass = document.getElementById("reg-password").value;
  const pass2 = document.getElementById("reg-password2").value;
  const err = document.getElementById("reg-error");

  err.textContent = "";

  if (pass.length < 8) {
    err.textContent = "Password must be at least 8 characters.";
    return;
  }
  if (pass !== pass2) {
    err.textContent = "Passwords do not match.";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.find(u => u.email === email)) {
    err.textContent = "Email already registered.";
    return;
  }

  users.push({ name, email, pass });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful!");
  show("login");
}

function loginUser(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value;
  const err = document.getElementById("login-error");

  err.textContent = "";
  let users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email && u.pass === pass);

  if (user) {
    localStorage.setItem("loggedIn", user.name);
    alert("Welcome, " + user.name + "!");
    show("home");
  } else {
    err.textContent = "Invalid email or password.";
  }
}

// default page
show("home");
