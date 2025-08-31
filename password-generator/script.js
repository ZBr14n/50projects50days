const nouns = [
  'time', 'year', 'people', 'way', 'day', 'man', 'thing', 'woman', 'life', 'child',
  'world', 'school', 'state', 'family', 'student', 'group', 'country', 'problem', 'hand', 'part'
];

const resultEl = document.getElementById('result')
const lengthEl = document.getElementById('length')
const uppercaseEl = document.getElementById('uppercase')
const lowercaseEl = document.getElementById('lowercase')
const numbersEl = document.getElementById('numbers')
const symbolsEl = document.getElementById('symbols')
const generateEl = document.getElementById('generate')
const clipboardEl = document.getElementById('clipboard')

const randomFunc = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
}

clipboardEl.addEventListener('click', () => {
    const password = resultEl.innerText;
  if (!password) {
    return;
  }
  navigator.clipboard.writeText(password);
    alert('Password copied to clipboard!')
})

generateEl.addEventListener('click', () => {
    const length = +lengthEl.value
    const hasLower = lowercaseEl.checked
    const hasUpper = uppercaseEl.checked
    const hasNumber = numbersEl.checked
    const hasSymbol = symbolsEl.checked

    resultEl.innerText = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length)
})

function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = ''
    const typesCount = lower + upper + number + symbol
    const typesArr = [{lower}, {upper}, {number}, {symbol}].filter(item => Object.values(item)[0])
    
    if(typesCount === 0) {
        return ''
    }

    for(let i = 0; i < length; i += typesCount) {
        typesArr.forEach(type => {
            const funcName = Object.keys(type)[0]
            generatedPassword += randomFunc[funcName]()
        })
    }

    const finalPassword = generatedPassword.slice(0, length)

    return finalPassword
}

function getRandomLower() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97)
}

function getRandomUpper() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65)
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48)
}

function getRandomSymbol() {
    const symbols = '!@#$%^&*(){}[]=<>/,.'
    return symbols[Math.floor(Math.random() * symbols.length)]
}

// Username Generator Logic
const usernameResultEl = document.getElementById('username-result');
const generateUsernameEl = document.getElementById('generate-username');

generateUsernameEl.addEventListener('click', () => {
    usernameResultEl.innerText = generateUsername();
});

function generateUsername() {
    const useTwoNouns = Math.random() > 0.5;
    let username = '';

    if (useTwoNouns) {
        const noun1 = getRandomNoun();
        const noun2 = getRandomNoun();
        const capitalizedNoun1 = capitalizeNoun(noun1);
        const capitalizedNoun2 = capitalizeNoun(noun2);
        const numbers = generateRandomNumbers();
        username = `${capitalizedNoun1}${numbers}${capitalizedNoun2}`;
    } else {
        const noun = getRandomNoun();
        const capitalizedNoun = capitalizeNoun(noun);
        const numbers = generateRandomNumbers();
        username = `${capitalizedNoun}${numbers}`;
    }

    return username;
}

function getRandomNoun() {
    return nouns[Math.floor(Math.random() * nouns.length)];
}

function capitalizeNoun(noun) {
    if (Math.random() > 0.5) {
        return noun.charAt(0).toUpperCase() + noun.slice(1);
    }
    return noun;
}

function generateRandomNumbers() {
    const length = Math.floor(Math.random() * 5) + 1;
    let numbers = '';
    for (let i = 0; i < length; i++) {
        numbers += Math.floor(Math.random() * 10);
    }
    return numbers;
}
