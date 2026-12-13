const url = `https://webmiddle2627-7ad6.restdb.io/rest/products`
const apiKey = `6b1ecde7861c35c379c3c73d`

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
        document.querySelector(`.cards`).innerHTML += `
            <div class='card'>
                <img class='photoUrl' src=${element.photoUrl} alt='product'>
                <div class='container'>
                    <h2 class='name'>${element.name}</h2>
                    <h2 class='price'>${element.price}</h2>
                </div>
                <p class='description'>${element.description}</p>
            </div>
        `
    });
    
}