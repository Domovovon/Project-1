var productGrid = document.getElementById("product-grid");
var CreatorSidebar = document.getElementsByClassName("creator-sidebar");
var seller = document.getElementsByClassName("seller");

var sellerFlag = 0;

var url = "https://robocode-json.artem4ikk02.workers.dev/Domovovon/Project-1"

fetch(url + "/products")
.then(async function(response){
    var products = await response.json()
    var productsArray = [];
    products.forEach(element => {
        var productDiv = document.createElement("div")
        productDiv.classList.add("product");
        productDiv.innerHTML =
        `
        <h3>${element.name}</h3>
                <p>${element.description}</p>
                <div class="price">
                <span>Price</span>
                <h2>${element.price}</h2>
                </div>
                <img src="${element.photo_url}">
                <button><center><h1>Add to cart</h1></center></button>
                <button><center><h1 class="seller" onclick="sellerProfile(${element.authorid})">See seller profile</h1></center></button>


        `

        productsArray.push(element)
        productGrid.appendChild(productDiv)

    });

})
console.log(seller)
function sellerProfile(id){
    if(sellerFlag == 0){
    console.log("Seller profile clicked for seller ID:", id);
    // Here you can add the code to display the seller profile in the sidebar
    CreatorSidebar.style.right = "300px";
    sellerFlag = 1;
}else{
    CreatorSidebar.style.right = "0";
    sellerFlag = 0;
}

};
