const ticketPrice = 250;
const adminFee = 50;

function calculateTotal() {

let ticketQTY = Number(document.getElementById("quantity").value);
let subtotal = ticketPrice * ticketQTY;
let total = subtotal + adminFee;

    document.getElementById("subtotal").value = subtotal.toFixed(2);
    document.getElementById("adminFee").value = adminFee.toFixed(2);
    document.getElementById("total").value = total.toFixed(2);
}

document.getElementById("quantity").addEventListener("input", calculateTotal);

document.getElementById("registerBtn").addEventListener("click", function(){

    let randomID = "MEM" + Math.floor(Math.random()*10000);
    document.getElementById("memberId").value = randomID;

    calculateTotal();

});