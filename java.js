


const productName = "Linen Shirt";
const productPrice = 128;
const inStock = true;
const availableSizes = ["S", "M", "XL"];
const inventory = 10;


const item = {
    productName: "Linen Shirt",
    inventory: 3
};

inventoryCheck(item.inventory);

function inventoryCheck (inventory) {

if (inventory > 10 ){
    console.log("In stock");
} else if (inventory > 0){
    console.log("Low stock");
} else {
    console.log("Out of stock");
}

}

function calculateTotal (price, quantity) {
    return price * quantity;
}

const finalPrice = calculateTotal(50, 3);
console.log(finalPrice);