
// object creation of inventory items
const item1 = {
    productName: "Plaid Shirt",
    startingInventory: 3,
    currInventory: 3,
};

const item2 = {
    productName: "Linen Shirt",
    startingInventory: 8,
    currInventory: 8,
};

const item3 = {
    productName: "Cotton Shorts",
    startingInventory: 12,
    currInventory: 12,
};

// array of available items 
const productArray = [item1, item2, item3];

// find item from HTML dropdown 
let selectionElement = document.getElementById("productSelection");
let selectedProduct = selectionElement.value;
let selectedItem = matchSelectedValue(selectedProduct);

// find HTML elements
const productNameElement = document.getElementById("productName");
const inventoryNameElement = document.getElementById("inventoryCount");

// display product information 
productNameElement.textContent = selectedItem.productName;
inventoryNameElement.textContent = selectedItem.currInventory;

// function to match user selected dropdown with one of items in productArray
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

// function to update on-screen inventory counts and button displays
function updateInventoryDisplay(){
    inventoryNameElement.textContent = selectedItem.currInventory;
    productNameElement.textContent = selectedItem.productName;
    result.textContent = inventoryCheck(selectedItem.currInventory);

    if (selectedItem.currInventory == 0){
        decreaseButton.disabled = true;
    } else if (selectedItem.currInventory > 0) {
        decreaseButton.disabled = false;
    }
}

// function to reset on-screen inventory levels back to orginal values
function resetInventoryDisplay(itemToReset){
    selectedItem.currInventory = selectedItem.startingInventory;
}

// find buttons from HTML elements 
const increaseButton = document.getElementById("addInventory");
const decreaseButton = document.getElementById("remInventory");
const resetButton = document.getElementById("resetInventory");
const result = document.getElementById("result");

// call to init inventory display on site
updateInventoryDisplay();

// event listener for dropdown list; waits for updates
selectionElement.addEventListener("change", (event) => {
    selectedProduct = event.target.value;
    selectedItem = matchSelectedValue(selectedProduct);
    updateInventoryDisplay();
});

// event listener for 'add one' button
increaseButton.addEventListener("click", function(){
    selectedItem.currInventory = addInv(selectedItem.currInventory);
    updateInventoryDisplay();
});

// event listener for 'remove one' button
decreaseButton.addEventListener("click", function() {
    selectedItem.currInventory = remInv(selectedItem.currInventory);
    updateInventoryDisplay();
});

// event listener for 'reset inventory' button
resetButton.addEventListener("click", function() {
    resetInventoryDisplay(selectedItem);
    updateInventoryDisplay();
});