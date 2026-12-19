var productGrid = document.getElementById("product-grid");
var CreatorSidebar = document.getElementsByClassName("creator-sidebar")[0];
var seller = document.getElementsByClassName("seller");
var productsArray = [];
var cartarray = [];
var sellerFlag = 0;

var url = "https://project1-ca55.restdb.io/rest";

fetch(url + "/products",{
    method : "GET",
    headers : {
        'content-type': "application/json",
        'x-apikey': "6b1d8452e113880c557ac2a0",
        'cache-control': "no-cache"
    }
})
.then(async function(response){
    var products = await response.json()
    productsArray = [];
    products.forEach(element => {
        var productDiv = document.createElement("div")
        productDiv.classList.add("product");
        productDiv.innerHTML =
        `
        <h3>${element.name}</h3>
                <p>${element.description}</p>
                <div class="price">
                <span>Price</span>
                <h2>${element.price}$</h2>
                </div>
                <img src="${element.photo_url}">
                <button onclick="addToCart('${element._id}')"><center><h1>Add to cart</h1></center></button>
                <button><center><h1 class="seller" onclick="sellerProfile(${element.authorid},${element.authorid})">See seller profile</h1></center></button>


        `

        productsArray.push(element);
        console.log(productsArray);
        productGrid.appendChild(productDiv)

    });

})
console.log(seller)
function sellerProfile(id, aId) {
    $(CreatorSidebar).addClass("right300");

    fetch(url + "/userss",{
    method : "GET",
    headers : {
        'content-type': "application/json",
        'x-apikey': "6b1d8452e113880c557ac2a0",
        'cache-control': "no-cache"
    }
    })
    .then(async function(response) {
        var users = await response.json();
        var user = users.find(user => user.idid == aId);

        if (user) {
            CreatorSidebar.innerHTML = `
                <h2>Seller profile</h2>

                <img src="${user.photo_url}" alt="${user.name}">

                <h2>${user.name}</h2>

                <p>${user.email}</p>

                <button onclick="$('.creator-sidebar').removeClass('right300')">
                    Close profile
                </button>
            `;
        }


});
};


var cartdiv = document.getElementById("cartdiv");
var adddiv = document.getElementById("adddiv");


function addToCart(elementid) {
    var productCart = cartarray.find(function(p) {
        console.log(p._id);
        console.log(elementid);
        return p._id == elementid;

    });
    if(productCart==undefined){

    var product = productsArray.find(function(p) {
        return p._id == elementid;

    });

    if (!product) {return};

    cartarray.push(product);
    drawCart();
}
else{
    alertify.notify('This product is already in your cart!', 'custom', 1.75);
}
}
console.log(addToCart(-10));

function removeFromCart(productid) {
    var index = cartarray.findIndex(function(p) {
        return p._id == productid;
    });

    if (index !== -1) {
        cartarray.splice(index, 1);
    }

    drawCart();
}

function drawCart() {
    cartdiv.innerHTML = `
        <h2 class="cart-title">
            <i class="fa-solid fa-cart-shopping"></i>
            Your Cart
        </h2>
    `;

    if (cartarray.length === 0) {
        cartdiv.innerHTML += `
            <p class="cart-empty">Your cart is empty!</p>
        `;
        return;
    }

    var total = 0;

    cartarray.forEach(function(element) {
        total += Number(element.price) || 0;

        var productInCartDiv = document.createElement("div");
        productInCartDiv.classList.add("cart-product");

        productInCartDiv.innerHTML = `
            <img src="${element.photo_url}" alt="Product">

            <div class="cart-info">
                <h3>${element.name}</h3>
                <p>${element.description}</p>
                <h2>${element.price}</h2>
            </div>

            <button class="remove-cart"
                onclick="removeFromCart('${element._id}')">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        cartdiv.appendChild(productInCartDiv);
    });

    var totalDiv = document.createElement("div");
    totalDiv.classList.add("cart-total");
    totalDiv.innerHTML = `
        Total: ${total.toFixed(2)}
    `;

    cartdiv.appendChild(totalDiv);
}



document.getElementById("cart").addEventListener("click", function () {
    adddiv.classList.remove("active");
    $(".creator-sidebar").removeClass("right300");
    cartdiv.classList.toggle("active");
});

document.getElementById("add").addEventListener("click", function () {
    cartdiv.classList.remove("active");
    $(".creator-sidebar").removeClass("right300");
    adddiv.classList.toggle("active");
});