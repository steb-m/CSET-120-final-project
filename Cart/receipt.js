
const reference = document.querySelector("#receipt-reference")
const name = document.querySelector("#receipt-user-name")
const orderedItems = document.querySelector("#receipt-items-ordered")
const itemInfo = document.querySelectorAll(".receipt-item-info")[1].cloneNode(true)
document.querySelectorAll(".receipt-item-info")[1].remove()
const subtotal = document.querySelector(".receipt-subtotal-amount")
const tip = document.querySelector(".receipt-tip-amount")
const total = document.querySelector(".receipt-total-amount")
const currentUser = JSON.parse(localStorage.getItem("currentUser"))

function renderReceiptInfo() {
    reference.innerHTML += currentUser.orders[currentUser.orders.length - 1].orderNumber
    name.innerHTML += `${currentUser.firstName} ${currentUser.lastName}`
    let tempSubtotal = 0.00
    for (const item of currentUser.orders[currentUser.orders.length - 1].items) {
        const newItemInfo = itemInfo.cloneNode(true)
        const title = newItemInfo.querySelector(".receipt-item-title")
        const quantity = newItemInfo.querySelector(".receipt-item-quantity")
        const price = newItemInfo.querySelector(".receipt-item-price")
        title.innerHTML = item[0].title;
        quantity.innerHTML = item[1];
        price.innerHTML += item[0].price.toFixed(2);
        tempSubtotal += item[0].price;
        orderedItems.appendChild(newItemInfo)
    }
    subtotal.innerHTML += tempSubtotal.toFixed(2);
    tip.innerHTML += (currentUser.orders[currentUser.orders.length - 1].tip).toFixed(2);
    total.innerHTML += (tempSubtotal + currentUser.orders[currentUser.orders.length - 1].tip).toFixed(2);
}

function printReceipt() {
    let receipt = document.querySelector("#receipt");
    receipt.classList.add('print-target');
    window.print();
    receipt.classList.remove('print-target');
}
renderReceiptInfo()
document.querySelector('.print-button').addEventListener('click', () => {
    printReceipt();
});