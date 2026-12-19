var button = document.getElementById('addconfirm');
var productnameinput = document.getElementById('productnameinput');
var productdescriptioninput = document.getElementById('productdescriptioninput');
var productpriceinput = document.getElementById('productpriceinput');
var productphotoinput = document.getElementById('productphotourlinput');
var userid = 1

button.addEventListener('click', function(){
    var data = JSON.stringify({
        "name": `${productnameinput.value}`,
        "description": `${productnameinput.value}`,
        "photo_url": `${productphotourlinput.value}`,
        "price": `${productpriceinput.value}`,
        "authorid": userid
    })
    console.log(data);
})