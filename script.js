let form = document.getElementById("orderForm");
let totalDisplay = document.getElementById("total");

if (form) {

    form.addEventListener("change", calculateTotal);

    function calculateTotal() {
        let items = document.querySelectorAll(".menu-item");
        let total = 0;

        items.forEach(item => {
            let checkbox = item.querySelector("input[type='checkbox']");
            let qtyInput = item.querySelector(".qty");

            if (checkbox && checkbox.checked) {
                let price = parseInt(checkbox.dataset.price) || 0;
                let qty = parseInt(qtyInput.value);

                // Fix invalid quantity
                if (!qty || qty < 1) qty = 1;

                total += price * qty;
            }
        });

        totalDisplay.textContent = total;
    }

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let items = document.querySelectorAll(".menu-item");
        let order = [];

        items.forEach(item => {
            let checkbox = item.querySelector("input[type='checkbox']");
            let qtyInput = item.querySelector(".qty");

            if (checkbox && checkbox.checked) {
                let price = parseInt(checkbox.dataset.price) || 0;
                let qty = parseInt(qtyInput.value);

                // Fix invalid quantity
                if (!qty || qty < 1) qty = 1;

                order.push({
                    name: checkbox.value,
                    price: price,
                    qty: qty
                });
            }
        });

        if (order.length === 0) {
            alert("Please select at least one item!");
            return;
        }

        localStorage.setItem("order", JSON.stringify(order));
        window.location.href = "confirm.html";
    });
}