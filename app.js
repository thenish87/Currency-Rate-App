const btn = document.getElementById('btn');
const amountInput = document.getElementById('original-currency-amount');
const selectOne = document.getElementById('original-currency');
const selectTwo = document.getElementById('to');
const outputText = document.getElementById('output-text');
const swapButton = document.querySelector('.swap');

async function loadCurrencies() {
    const conversionRateURL = 'https://v6.exchangerate-api.com/v6/a5486e6c85dd7502972d98b8/latest/PKR';
    const res = await fetch(conversionRateURL);
    const data = await res.json();
    const currencies = Object.keys(data.conversion_rates);

    currencies.forEach(currency => {
        let option1 = document.createElement('option');
        option1.value = currency;
        option1.textContent = currency;
        selectOne.appendChild(option1);

        let option2 = document.createElement('option');
        option2.value = currency;
        option2.textContent = currency;
        selectTwo.appendChild(option2);
    });

    selectOne.value = "PKR";
    selectTwo.value = "USD";
}

async function convertCurrency() {
    let amount = amountInput.value;
    let from = selectOne.value;
    let to = selectTwo.value;

    if (amount === "" || amount <= 0) {
        outputText.textContent = "Enter a valid amount.";
        return;
    }

    const res = await fetch(`https://v6.exchangerate-api.com/v6/a5486e6c85dd7502972d98b8/latest/${from}`);
    const data = await res.json();
    const rate = data.conversion_rates[to];
    const converted = (amount * rate).toFixed(2);

    outputText.textContent = `${amount} ${from} = ${converted} ${to}`;
}

function swapCurrencies() {
    const fromValue = selectOne.value;
    const toValue = selectTwo.value;
    selectOne.value = toValue;
    selectTwo.value = fromValue;
    convertCurrency();
}

loadCurrencies();
btn.addEventListener('click', convertCurrency);
swapButton.addEventListener('click', swapCurrencies);