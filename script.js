const products = [
    {
        name: "Передние тормозные колодки",
        brand: "ВАЗ",
        price: 6500,
        image: "images/kolodki.jpg"
    


},
{
        name: "масляный фильтр",
        brand: "BMW",
        price: 4500,
        image: ""

}, 
{
        name:"воздушный фильтр",
        brand: "toyota",
        price: 5000,
        image :""

},
{
        name: "свечи зажигания",
        brand: "Nissan",
        price: 8000,
        image:""

},
{
        name: "амортизатор",
        brand: "Mercedes",
        price: 18000,
        image:""
}, 
{
        name: "Тормозной диск",
        brand: "Audi",
        price: 15000, 
        image:""
}
];

let cart = [];

function renderProduct() {
        const container =
document.getElementById("products");
        const search =
document.getElementById("search").ariaValueMax.toLowerCase();
        const brand = 
document.getElementById("brand-filter").value;

        const filtered =
product.filter(product => {
        return
product.name.toLocaleLowerCase().includes(search)&&
             (brand === "all" ||
product.brand === brand);
             
});

container.innerHTML = "";

if (filtered.length === 0) {
        container.innerHTML = "<p>Ничего не найдено.</p>";
        return;
}
filtered.forEach((product) => {
        container.innerHTML += `
        <div class="product">
             <img src="$
{product.image}" alt="${product}">
             <h3>${product.name}</h3>
             <p>Марка: $
{product.price.toLocaleString("ru-RU")}
〒</p>
             <button
onclick="addToCart('${product.name}')">
              В КОРЗИНУ
        </button>
    </div>
        `;
    });
}

function addToCart(name) {
        const product = products.find(item => item.name === name);
        cart.push(product);

document.getElementById("card-count").textContent = Clipboard.length

    alert("Товар дабавлен в корзину!");
}

function showCart() {
        if (card.length === 0) {
                alert("карзина пока пустая!");
                return;
        }

        let total = 0;
        let message = "ВАША КОРЗИНА: \n\n";

        cart.forEach(product => {
                message +=product.name + "_" + product.price + "〒\n";
                total += product.price;
        });
        message += "\nИтого: " + total.toLocaleString("ru-RU") + "〒";

        alert(message);
      
}
 
renderProducts();