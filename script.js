let addButtons = document.querySelectorAll(".addBtn");
let cart = []; // stores {name, price, quantity}

addButtons.forEach(function(btn){
    btn.addEventListener("click", function(){
        let parentBox = btn.parentElement;
        let productName = parentBox.querySelector("h2").innerText;
        let productPriceText = parentBox.querySelector(".price").innerText;
        let priceNumber = parseInt(productPriceText.replace("Price: ₹",""));
        let found = cart.find(item => item.name === productName);
        if(found){
            found.quantity++;
        } else {
            cart.push({
                name: productName,
                price: priceNumber,
                quantity: 1
            });
        }

        alert(productName + " added to cart!");
        localStorage.setItem("Cart", JSON.stringify(cart));
    });
});

let myCartBtn = document.getElementById("cart");

myCartBtn.addEventListener("click", function(){
    window.location.href = "cart.html";
});

