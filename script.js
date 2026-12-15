const firebaseConfig = {
  apiKey: "AIzaSyCxyjTmMigJTkvC4pkarA_Moszfm55SrnM",
  authDomain: "delinixmart.firebaseapp.com",
  projectId: "delinixmart",
  storageBucket: "delinixmart.firebasestorage.app",
  messagingSenderId: "830594086062",
  appId: "1:830594086062:web:1c1586be6be6597ff3a93f"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

let categories = ["Rice & Grains","Vegetables","Fruits","Dairy & Eggs","Snacks","Drinks","Cooking Essentials"];
let products = [];
let cart = [];
let orders = [];
let customerLocation = "";

const defaultProducts = [
  {name:"Coriander Leaves",price:10,category:"Vegetables",img:"https://via.placeholder.com/300x200?text=Coriander"},
  {name:"Curry Leaves",price:10,category:"Vegetables",img:"https://via.placeholder.com/300x200?text=Curry+Leaves"},
  {name:"Banana - 1 Piece",price:10,category:"Fruits",img:"https://via.placeholder.com/300x200?text=Banana"},
  {name:"Green Chilli - 100g",price:15,category:"Vegetables",img:"https://via.placeholder.com/300x200?text=Green+Chilli"},
  {name:"Lemon - 2 Pieces",price:20,category:"Vegetables",img:"https://via.placeholder.com/300x200?text=Lemon"},
  {name:"Onion - 500g",price:25,category:"Vegetables",img:"https://via.placeholder.com/300x200?text=Onion"},
  {name:"Potato - 500g",price:25,category:"Vegetables",img:"https://via.placeholder.com/300x200?text=Potato"},
  {name:"Tomato - 500g",price:30,category:"Vegetables",img:"https://via.placeholder.com/300x200?text=Tomato"},
  {name:"Carrot - 500g",price:40,category:"Vegetables",img:"https://via.placeholder.com/300x200?text=Carrot"},
  {name:"Beans - 500g",price:45,category:"Vegetables",img:"https://via.placeholder.com/300x200?text=Beans"},
  {name:"Orange - 500g",price:70,category:"Fruits",img:"https://via.placeholder.com/300x200?text=Orange"},
  {name:"Grapes - 500g",price:90,category:"Fruits",img:"https://via.placeholder.com/300x200?text=Grapes"},
  {name:"Apple - 500g",price:120,category:"Fruits",img:"https://via.placeholder.com/300x200?text=Apple"},
  {name:"Mango - 1kg",price:180,category:"Fruits",img:"https://via.placeholder.com/300x200?text=Mango"},
  {name:"Milk - 500ml",price:30,category:"Dairy & Eggs",img:"https://via.placeholder.com/300x200?text=Milk"},
  {name:"Curd - 400g",price:35,category:"Dairy & Eggs",img:"https://via.placeholder.com/300x200?text=Curd"},
  {name:"Eggs - 6 Pieces",price:48,category:"Dairy & Eggs",img:"https://via.placeholder.com/300x200?text=Eggs"},
  {name:"Paneer - 200g",price:95,category:"Dairy & Eggs",img:"https://via.placeholder.com/300x200?text=Paneer"},
  {name:"Cheese Slices",price:140,category:"Dairy & Eggs",img:"https://via.placeholder.com/300x200?text=Cheese"},
  {name:"Eggs - 30 Pieces",price:210,category:"Dairy & Eggs",img:"https://via.placeholder.com/300x200?text=Eggs+Tray"},
  {name:"Rice - 1kg",price:60,category:"Rice & Grains",img:"https://via.placeholder.com/300x200?text=Rice"},
  {name:"Toor Dal - 500g",price:85,category:"Rice & Grains",img:"https://via.placeholder.com/300x200?text=Toor+Dal"},
  {name:"Wheat Flour - 5kg",price:260,category:"Rice & Grains",img:"https://via.placeholder.com/300x200?text=Wheat+Flour"},
  {name:"Rice - 5kg",price:299,category:"Rice & Grains",img:"https://via.placeholder.com/300x200?text=Rice+5kg"},
  {name:"Rice - 10kg",price:580,category:"Rice & Grains",img:"https://via.placeholder.com/300x200?text=Rice+10kg"},
  {name:"Rice - 25kg",price:999,category:"Rice & Grains",img:"https://via.placeholder.com/300x200?text=Rice+25kg"},
  {name:"Salt - 1kg",price:25,category:"Cooking Essentials",img:"https://via.placeholder.com/300x200?text=Salt"},
  {name:"Sugar - 1kg",price:45,category:"Cooking Essentials",img:"https://via.placeholder.com/300x200?text=Sugar"},
  {name:"Cooking Oil - 1L",price:160,category:"Cooking Essentials",img:"https://via.placeholder.com/300x200?text=Cooking+Oil"},
  {name:"Ghee - 500ml",price:320,category:"Cooking Essentials",img:"https://via.placeholder.com/300x200?text=Ghee"},
  {name:"Grocery Combo Pack",price:999,category:"Cooking Essentials",img:"https://via.placeholder.com/300x200?text=Grocery+Combo"},
  {name:"Biscuits Pack",price:20,category:"Snacks",img:"https://via.placeholder.com/300x200?text=Biscuits"},
  {name:"Chips Pack",price:20,category:"Snacks",img:"https://via.placeholder.com/300x200?text=Chips"},
  {name:"Bread Pack",price:35,category:"Snacks",img:"https://via.placeholder.com/300x200?text=Bread"},
  {name:"Mixture - 200g",price:60,category:"Snacks",img:"https://via.placeholder.com/300x200?text=Mixture"},
  {name:"Soft Drink - 750ml",price:40,category:"Drinks",img:"https://via.placeholder.com/300x200?text=Soft+Drink"},
  {name:"Juice - 1L",price:110,category:"Drinks",img:"https://via.placeholder.com/300x200?text=Juice"},
  {name:"Tea Powder - 250g",price:130,category:"Drinks",img:"https://via.placeholder.com/300x200?text=Tea"},
  {name:"Coffee Powder - 200g",price:180,category:"Drinks",img:"https://via.placeholder.com/300x200?text=Coffee"}
];

function showPage(page){
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(page).classList.remove("hidden");
}

function displayCategories(){
  const box = document.getElementById("categoryButtons");
  box.innerHTML = `<button onclick="filterProducts('All')">All Grocery</button>`;
  categories.forEach(category => {
    box.innerHTML += `<button onclick="filterProducts('${category}')">${category}</button>`;
  });
}

function displayProducts(list){
  const box = document.getElementById("products");
  box.innerHTML = "";
  list.forEach(product => {
    box.innerHTML += `
    <div class="card">
      <img src="${product.img}">
      <h3>${product.name}</h3>
      <p>${product.category}</p>
      <p class="price">₹${product.price}</p>
      <button onclick="addToCart('${product.name}',${product.price})">Add to Cart</button>
    </div>`;
  });
}

function filterProducts(category){
  displayProducts(category === "All" ? products : products.filter(p => p.category === category));
}

function addToCart(name, price){
  cart.push({name, price});
  updateCart();
  alert(name + " added to cart.");
}

function updateCart(){
  const list = document.getElementById("cartItems");
  list.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price;
    list.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
  });
  document.getElementById("total").textContent = total;
  document.getElementById("cartCount").textContent = cart.length;
}

function getLocation(){
  navigator.geolocation.getCurrentPosition(function(position){
    customerLocation = `https://www.google.com/maps?q=${position.coords.latitude},${position.coords.longitude}`;
    document.getElementById("locationText").innerHTML =
    `📍 Location selected: <a href="${customerLocation}" target="_blank">View on Map</a>`;
  }, function(){
    alert("Please allow location permission.");
  });
}

async function placeOrder(){
  if(cart.length === 0) return alert("Your cart is empty.");

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  if(!name || !phone || !address) return alert("Please enter your name, phone number, and address.");

  const payment = document.querySelector('input[name="payment"]:checked').value;
  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  try {
    await db.collection("orders").add({
      customerName: name,
      customerPhone: phone,
      customerAddress: address,
      customerLocation: customerLocation,
      items: cart,
      total: totalAmount,
      payment: payment,
      status: "Pending",
      date: new Date().toLocaleString(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    cart = [];
    customerLocation = "";
    updateCart();
    alert("Order placed successfully. Payment method: " + payment);
    showPage("orders");
  } catch(e) {
    alert("Order failed: " + e.message);
  }
}

function displayOrders(){
  const list = document.getElementById("orderItems");
  list.innerHTML = "";
  orders.forEach((order, index) => {
    list.innerHTML += `<li>Order ${index + 1} - ₹${order.total}<br>Payment: ${order.payment}<br>Status: ${order.status}<br>Date: ${order.date}</li>`;
  });
}

function saveProfile(){
  const name = document.getElementById("name").value;
  document.getElementById("profileMsg").textContent = "Profile saved successfully. Welcome " + name;
}

async function loadProducts(){
  const snap = await db.collection("products").get();
  if(snap.empty){
    const batch = db.batch();
    defaultProducts.forEach(p => batch.set(db.collection("products").doc(), p));
    await batch.commit();
    products = defaultProducts;
  } else {
    products = snap.docs.map(d => ({id:d.id, ...d.data()}));
  }
  displayProducts(products);
}

function loadOrders(){
  db.collection("orders").orderBy("createdAt","desc").onSnapshot(snap => {
    orders = snap.docs.map(d => ({id:d.id, ...d.data()}));
    displayOrders();
  });
}

showPage("home");
displayCategories();
loadProducts();
loadOrders();
