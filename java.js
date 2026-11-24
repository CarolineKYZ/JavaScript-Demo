
// object creation
const item1 = {
    productName: "Plaid Shirt",
    inventory: 3,
};

const item2 = {
    productName: "Linen Shirt",
    inventory: 8,
};

const item3 = {
    productName: "Cotton Shorts",
    inventory: 12,
};

const productArray = [item1, item2, item3];

let selectionElement = document.getElementById("productSelection");
let selectedProduct = selectionElement.value;
let selectedItem = matchSelectedValue(selectedProduct);

// find HTML elements
const productNameElement = document.getElementById("productName");
const inventoryNameElement = document.getElementById("inventoryCount");

// display product information 
productNameElement.textContent = selectedItem.productName;
inventoryNameElement.textContent = selectedItem.inventory;

function matchSelectedValue(value){

    for (let i=0; i<productArray.length; i++){
        if (productArray[i].productName === value){
            return productArray[i];
        }
    }
}


// function to check inventory 
function inventoryCheck(inventory) {
    if (inventory > 10 ){
        return "In stock";
    } else if (inventory > 0){
        return "Low stock";
    } else {
        return "Out of stock";
    }
}

// function to add inventory
function addInv (inventory){
    inventory++;
    return inventory;
}

// function to remove inventory, but never below 0
function remInv(inventory){
    if (inventory > 0){
        inventory--;
        return inventory;
    } else {
        return 0;
    }
}

function updateInventoryDisplay(){
    inventoryNameElement.textContent = selectedItem.inventory;
    productNameElement.textContent = selectedItem.productName;
    result.textContent = inventoryCheck(selectedItem.inventory);

    if (selectedItem.inventory == 0){
        decreaseButton.disabled = true;
    } else if (selectedItem.inventory > 0) {
        decreaseButton.disabled = false;
    }
}


// listen for button clicks 
const increaseButton = document.getElementById("addInventory");
const decreaseButton = document.getElementById("remInventory");
const result = document.getElementById("result");

updateInventoryDisplay();

selectionElement.addEventListener("change", (event) => {
    selectedProduct = event.target.value;
    selectedItem = matchSelectedValue(selectedProduct);
    updateInventoryDisplay();
});

increaseButton.addEventListener("click", function(){
    selectedItem.inventory = addInv(selectedItem.inventory);
    updateInventoryDisplay();
});

decreaseButton.addEventListener("click", function() {
    selectedItem.inventory = remInv(selectedItem.inventory);
    updateInventoryDisplay();
});

function calculateTotal (price, quantity) {
    return price * quantity;
}

const finalPrice = calculateTotal(50, 3);
console.log(finalPrice);