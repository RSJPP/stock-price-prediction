let chart;

function checkOtherStock() {
    const stockType = document.getElementById("stockType").value;
    const otherStock = document.getElementById("otherStock");
    const logo = document.getElementById("stockLogo");

    const logos = {
        Amazon: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        Tesla: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
        Apple: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
        Flipkart: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Flipkart_logo.png"
    };

    if (stockType === "Other") {
        otherStock.style.display = "block";
        logo.style.display = "none";
    } else {
        otherStock.style.display = "none";
        if (logos[stockType]) {
            logo.src = logos[stockType];
            logo.style.display = "block";
        } else {
            logo.style.display = "none";
        }
    }
}

function predictPrice() {

    const loader = document.getElementById("loader");
    const result = document.getElementById("result");

    result.innerHTML = "";
    loader.style.display = "block";

    setTimeout(() => {

        const name = document.getElementById("username").value;
        const stockType = document.getElementById("stockType").value;
        const otherStock = document.getElementById("otherStock").value;

        if (!name || !stockType) {
            loader.style.display = "none";
            alert("Please enter your name and select a stock");
            return;
        }

        const prices = [
            Number(p1.value),
            Number(p2.value),
            Number(p3.value),
            Number(p4.value),
            Number(p5.value)
        ];

        if (prices.some(p => p <= 0)) {
            loader.style.display = "none";
            alert("Please enter all 5 prices correctly");
            return;
        }

        const stockName = stockType === "Other" ? otherStock : stockType;

        const sum = prices.reduce((a, b) => a + b, 0);
        const predictedPrice = sum / prices.length;

        loader.style.display = "none";

        result.innerHTML =
            `Hello <b>${name}</b> 👋<br>
             AI predicts next day price for <b>${stockName}</b> stock as 
             <b>$${predictedPrice.toFixed(2)}</b>`;

        drawChart(prices, predictedPrice);

    }, 1200); // AI thinking delay
} 

function drawChart(prices, predictedPrice) {
    const ctx = document.getElementById("priceChart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Predicted"],
            datasets: [{
                label: "Stock Price",
                data: [...prices, predictedPrice],
                borderWidth: 3,
                fill: false,
                tension: 0.4,   // smooth curve
                pointRadius: 5
            }]
        },
        options: {
            animation: {
                duration: 1200,
                easing: "easeOutQuart"
            },
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });
}