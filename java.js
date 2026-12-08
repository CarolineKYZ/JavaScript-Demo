// object creation of inventory items
const item1 = {
    productName: "Plaid Shirt",
    imageName: "images/plaid_shirt.jpg",
    startingInventory: 3,
    currInventory: 3,
};

const item2 = {
    productName: "Linen Shirt",
    imageName: "images/linen_shirt.jpg",
    startingInventory: 8,
    currInventory: 8,
};

const item3 = {
    productName: "Cotton Shorts",
    imageName: "images/cotton_shorts.jpg",
    startingInventory: 12,
    currInventory: 12,
};

// array of available items 
const defaultProducts = [item1, item2, item3];
const savedProducts = localStorage.getItem("inventoryProducts");
let productArray;

// load saved products
if (savedProducts !== null){
    productArray = JSON.parse(savedProducts);
} else {
    productArray = defaultProducts.map(product => ({...product }));
}

// find item from HTML dropdown 
let selectionElement = document.getElementById("productSelection");
let selectedProduct = selectionElement.value;
let selectedItem = matchSelectedValue(selectedProduct);

// find HTML elements
const productNameElement = document.getElementById("productName");
const imageNameElement = document.getElementById("productImage");
const inventoryNameElement = document.getElementById("inventoryCount");
const inventoryOverview = document.getElementById("inventorySummary");
const searchProductElement = document.getElementById("productSearch");
const increaseQButton = document.getElementById("increaseQuantity");
const decreaseQButton = document.getElementById("decreaseQuantity");
const addButton = document.getElementById("addQuantity");
const removeButton = document.getElementById("removeQuantity");
const userInput = document.getElementById("quantityInput");
const resetButton = document.getElementById("resetInventory");
const result = document.getElementById("result");
const errorMessage = document.getElementById("inputError");
const collapseButton = document.getElementById("collapseIcon");
const subtextElement = document.getElementById("subext");
let quantity = Number(userInput.value);

// display product information 
productNameElement.textContent = selectedItem.productName;
imageNameElement.src = selectedItem.imageName;
inventoryNameElement.textContent = selectedItem.currInventory;
inventoryNameElement.hidden = true;

// function to match user selected dropdown with one of items in productArray
function matchSelectedValue(value){

    for (let i=0; i<productArray.length; i++){
        if (productArray[i].productName === value){
            return productArray[i];
        }
    }
}

// function to filter products from search term
function filterProducts (searchTerm){

    // filter to find matching elements
    const matches = productArray.filter( item =>
        item.productName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  
    // clear selection dropdown 
    selectionElement.innerHTML = "";

    // create new dropdown option for each matching product
    matches.forEach(item => {
        const option = document.createElement("option");

        option.value = item.productName;
        option.textContent = item.productName;

        selectionElement.appendChild(option);
    });

}

// function to save current product inventory to local browser storage
function saveInventory (){
    const inventoryData = JSON.stringify(productArray);
    localStorage.setItem("inventoryProducts", inventoryData);
}

// function to check inventory 
function inventoryCheck(inventory) {
    result.classList.remove("in-stock", "low-stock", "out-of-stock");

    if (inventory > 10 ){
        result.classList.add("in-stock");
        return "In Stock";
        
    } else if (inventory > 0){
        result.classList.add("low-stock");
        return "Low Stock";
    } else {
        result.classList.add("out-of-stock");
        return "Out of Stock";
    }
}

// function to add inventory amount
function addInv (amountAdded){

    if (amountAdded > 0){
        selectedItem.currInventory += amountAdded;  
    }
}

// function to remove inventory, but never below 0
function remInv(amountRemoved){
    let caclulation = selectedItem.currInventory;

    if ((caclulation - amountRemoved) > 0){
        selectedItem.currInventory -= amountRemoved;
    } else {
        selectedItem.currInventory = 0;
    }
}

// function to update on-screen inventory counts and button displays
function updateInventoryDisplay(){
    inventoryNameElement.textContent = selectedItem.currInventory;
    imageNameElement.src = selectedItem.imageName;
    productNameElement.textContent = selectedItem.productName;
    result.textContent = inventoryCheck(selectedItem.currInventory);

    if (selectedItem.currInventory == 0){
        removeButton.disabled = true;
    } else if (selectedItem.currInventory > 0) {
        removeButton.disabled = false;
    }
}

// function to update text on left side panel
function updateInventorySummary (){
    const totalText = document.createElement('p');
    let totalInventory = 0;

    inventoryOverview.replaceChildren();

    productArray.forEach(product => {
        const itemText = document.createElement('p');

        itemText.textContent = product.productName + ": " + product.currInventory;

        if (product === selectedItem){
            itemText.classList.add("highlight-selected");
        } else {
            itemText.classList.add("inventory-summary");
        }

        totalInventory += product.currInventory;
        inventoryOverview.appendChild(itemText);    
    });

    totalText.textContent = "Total Inventory: " + totalInventory;
    totalText.classList.add("total-inv-text");
    inventoryOverview.appendChild(totalText);
}

// function to reset on-screen inventory levels back to orginal values
function resetInventoryDisplay(){
    selectedItem.currInventory = selectedItem.startingInventory;
}

// function to validate that quantity is within bounds, otherwise throws error
function validateUserInput(input){
    let error = false;

    if (Number.isNaN(input) || input > 10 || input <= 0){
        error = true;
    }

    // disable buttons if input is invalid
    if (error) {
        errorMessage.textContent = "Please input a number between 1-10";
        removeButton.disabled = true;
        addButton.disabled = true; 
    } else {
        errorMessage.textContent = "";
        removeButton.disabled = false;
        addButton.disabled = false; 
    }
}

// function to increase quantity value 
function increaseQuantityInput(value) {
    value++;
    userInput.value = value;
    return value;
}

// function to decrease quantity value 
function decreaseQuantityInput(value) {
    value--;
    userInput.value = value;
    return value;
}

// call to init inventory displays on the site
updateInventoryDisplay();
updateInventorySummary();

// event listener for dropdown list; waits for updates
selectionElement.addEventListener("change", (event) => {
    selectedProduct = event.target.value;
    selectedItem = matchSelectedValue(selectedProduct);
    updateInventoryDisplay();
    updateInventorySummary();
});

// event listener for product search filter 
searchProductElement.addEventListener("input", (event) => {
    let searchTerm = event.target.value.toLowerCase();
    filterProducts(searchTerm);
});

// event listener for input quantity form
userInput.addEventListener("change", (event) => {
    quantity = Number(event.target.value);
    validateUserInput(quantity);
}); 

// event listener for up arrow quantity form
increaseQButton.addEventListener("click", function(){
    quantity = increaseQuantityInput(quantity); 
    validateUserInput(quantity);
});

// event listener for down arrow quantity form
decreaseQButton.addEventListener("click", function(){
    quantity = decreaseQuantityInput(quantity); 
    validateUserInput(quantity);
});

// event listener for 'add one' button
addButton.addEventListener("click", function(){
    addInv(quantity);
    updateInventoryDisplay();
    saveInventory();
    updateInventorySummary();
});

// event listener for 'remove one' button
removeButton.addEventListener("click", function() {
    remInv(quantity);
    updateInventoryDisplay();
    saveInventory();
    updateInventorySummary();
});

// event listener for 'reset inventory' button
resetButton.addEventListener("click", function() {
    resetInventoryDisplay();
    updateInventoryDisplay();
    saveInventory();
    updateInventorySummary();
});
