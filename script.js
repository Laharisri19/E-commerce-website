const products = [

{
id:1,
name:"Smartphone",
price:300,
category:"electronics",
image:"https://via.placeholder.com/200"
},

{
id:2,
name:"Laptop",
price:900,
category:"electronics",
image:"https://via.placeholder.com/200"
},

{
id:3,
name:"Headphones",
price:120,
category:"electronics",
image:"https://via.placeholder.com/200"
},

{
id:4,
name:"T-Shirt",
price:25,
category:"fashion",
image:"https://via.placeholder.com/200"
},

{
id:5,
name:"Shoes",
price:80,
category:"fashion",
image:"https://via.placeholder.com/200"
},

{
id:6,
name:"Jacket",
price:150,
category:"fashion",
image:"https://via.placeholder.com/200"
}

];


let cart = JSON.parse(localStorage.getItem("cart")) || [];


function displayProducts(productList){

const container = document.getElementById("product-list");

container.innerHTML = "";

productList.forEach(product => {

container.innerHTML += `

<div class="product">

<img src="${product.image}">

<h3>${product.name}</h3>

<p>$${product.price}</p>

<button onclick="addToCart(${product.id})">
Add to Cart
</button>

</div>

`;

});

}


function addToCart(id){

const product = products.find(p => p.id === id);

cart.push(product);

localStorage.setItem("cart", JSON.stringify(cart));

updateCart();

}


function updateCart(){

document.getElementById("cart-count").innerText = cart.length;

}


updateCart();

displayProducts(products);



document.getElementById("categoryFilter").addEventListener("change", function(){

const category = this.value;

if(category === "all"){
displayProducts(products);
}
else{

const filtered = products.filter(p => p.category === category);

displayProducts(filtered);

}

});



document.getElementById("sortPrice").addEventListener("change", function(){

let sorted = [...products];

if(this.value === "low"){
sorted.sort((a,b)=>a.price-b.price);
}

if(this.value === "high"){
sorted.sort((a,b)=>b.price-a.price);
}

displayProducts(sorted);

});