document.addEventListener("DOMContentLoaded", () => {
    let quoteDisplay = document.getElementById("quote-display");
    let textQuote = document.getElementById("text-quote");
    let displayTime = document.getElementById("time-display");
    let wpm = document.getElementById("wpm-display");
    let accuracy = document.getElementById("accuracy-display");
    let restartButton = document.getElementById("restart");
    let submitButton = document.getElementById("submit");
    let startTime;
    let currentQuote = '';
    let timerInterval;

    async function fetchQuote() {
        try {
            let response = await fetch("https://api.api-ninjas.com/v1/quotes", {
                headers: { "X-Api-Key": "2jJXN0AFAxlIzwKl0l3ZmA==rvvdyKE24BcWpV5V" }
            });
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            let data = await response.json();
            return data[0].quote;
        } catch (error) {
            console.error("Error fetching quote:", error);
            return "Failed to load quote. Try again!";
        }
    }

    async function start() {
        clearInterval(timerInterval);
        textQuote.value = "";
        displayTime.textContent = '0';
        wpm.textContent = '0';
        accuracy.textContent = '0';
        startTime = null;
        quoteDisplay.textContent = "Loading new quote...";
        fetchQuote().then(quote => {
            currentQuote = quote;
            quoteDisplay.textContent = currentQuote;
        });
    }

    function timer() {
        startTime = new Date();
        timerInterval = setInterval(() => {
            const elapsedTime = Math.floor((new Date() - startTime) / 1000);
            displayTime.textContent = elapsedTime;
            const words = textQuote.value.trim().split(/\s+/).length;
            const wpmValue = Math.floor((words / elapsedTime) * 60) || 0;
            wpm.textContent = wpmValue;
        }, 1000);
    }

    function calculateAccuracy() {
        let typedText = textQuote.value.trim();
        let originalText = currentQuote.trim();
        let correctChars = 0;
        for (let i = 0; i < typedText.length; i++) {
            if (typedText[i] === originalText[i]) correctChars++;
        }
        let accuracyPercentage = (correctChars / originalText.length) * 100 || 0;
        accuracy.textContent = accuracyPercentage.toFixed(2);
    }

    textQuote.addEventListener("input", () => {
        if (!startTime) timer();
    });

    submitButton.addEventListener("click", () => {
        clearInterval(timerInterval);
        calculateAccuracy();
    });

    restartButton.addEventListener("click", async () => {
        await start();
    });

    start();
});
