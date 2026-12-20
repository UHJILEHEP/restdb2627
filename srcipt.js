const url = `https://webmiddle2627-7ad6.restdb.io/rest/products`;
const apiKey = `6b1ecde7861c35c379c3c73d`;

const modal = document.querySelector('.modal');

// Cart

const catrProd = document.querySelector('#cartProducts');
let cartList = [];
let productsList = [];

function addProductToCart(id){
    console.log(id)
    let product = productsList.find(p=> {return p.id == id})
    
    cartList.push(product)
    console.log(cartList)
}

function openCart(){
    catrProd.classList.toggle('hide')
    drawCart();
}

function drawCart(){
    console.log(cartList.length)
    if(cartList.length > 0){
        catrProd.innerHTML=``;
        cartList.forEach(element => {
            console.log(element.photoUrl);
            catrProd.innerHTML += 
            `
                <div class='productInCart'>
                    <img src='${element.photoUrl}'>
                    <p>${element.name}</p>
                    <p>${element.price}</p>
                    <div id='deleteFromCart' onclick='deleteFromCart(${element.id})'>X</div>
                </div>
            `
        });

        catrProd.innerHTML += `
            <div class='button' id='acceptPurchase' onclick='acceptPurchase()'>
                Buy all
            </div>
        `
    }
    
}

// /Cart

const myHeaders = {
    "Content-type": "application/json",
    "x-apikey": apiKey,
    "cache-control": "no-cache"
}

fetch(url,{
    method: 'GET',
    headers: myHeaders
})
.then(async (response) => {
    let data = await response.json()
    console.log(data)
    drawCards(data)
})

function drawCards(data){
    
    data.forEach(element => {
        productsList.push(element);
        
        document.querySelector(`.cards`).innerHTML += `
            <div class='card'>
            
                <img class='photoUrl' src=${element.photoUrl} alt='product'>
                <div class='container'>
                    <h2 class='name'>${element.name}</h2>
                    <h2 class='price'>${element.price}</h2>
                </div>
                <p class='description'>${element.description}</p>
                <div class='button' id='buyButton' onclick="addProductToCart(${element.id})">Buy</div>
            </div>
        `
    });
    console.log(productsList);
}

function acceptPurchase(){
    modal.style.display = 'block';
}