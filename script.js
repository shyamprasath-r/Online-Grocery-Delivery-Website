// DARK MODE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")){
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

// LOAD SAVED THEME

window.onload = () => {

  const savedTheme = localStorage.getItem("theme");

  if(savedTheme === "dark"){
    document.body.classList.add("dark-mode");
  }

  // VISIT COUNTER

  let visits = localStorage.getItem("visits");

  if(visits === null){
    visits = 0;
  }

  visits++;

  localStorage.setItem("visits", visits);

  document.getElementById("visitCount").innerText = visits;
};

// CART FUNCTION

function addToCart(product, price){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    product,
    price
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert(product + " added to cart!");
}
