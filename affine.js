// Affine Cipher Implementation

function affineEncrypt() {
    const message = document.getElementById('affineInput').value;
    const a = parseInt(document.getElementById('affineA').value);
    const b = parseInt(document.getElementById('affineB').value);
    
    if (!message) {
        document.getElementById('affineOutput').innerHTML = '<span style="color: #ff4444;">Please enter a message</span>';
        return;
    }
    
    if (gcd(a, 26) !== 1) {
        document.getElementById('affineOutput').innerHTML = '<span style="color: #ff4444;">Key A must be coprime to 26</span>';
        return;
    }
    
    const result = affineTransform(message, a, b, true);
    document.getElementById('affineOutput').textContent = result;
}

function affineDecrypt() {
    const message = document.getElementById('affineInput').value;
    const a = parseInt(document.getElementById('affineA').value);
    const b = parseInt(document.getElementById('affineB').value);
    
    if (!message) {
        document.getElementById('affineOutput').innerHTML = '<span style="color: #ff4444;">Please enter a message</span>';
        return;
    }
    
    if (gcd(a, 26) !== 1) {
        document.getElementById('affineOutput').innerHTML = '<span style="color: #ff4444;">Key A must be coprime to 26</span>';
        return;
    }
    
    const result = affineTransform(message, a, b, false);
    document.getElementById('affineOutput').textContent = result;
}

function affineTransform(text, a, b, encrypt) {
    let result = '';
    
    for (let char of text) {
        if (char.match(/[A-Za-z]/)) {
            const isUpperCase = char === char.toUpperCase();
            const charCode = char.toUpperCase().charCodeAt(0) - 65;
            
            let newCharCode;
            if (encrypt) {
                newCharCode = (a * charCode + b) % 26;
            } else {
                const aInverse = modInverse(a, 26);
                newCharCode = (aInverse * (charCode - b + 26)) % 26;
            }
            
            const newChar = String.fromCharCode(newCharCode + 65);
            result += isUpperCase ? newChar : newChar.toLowerCase();
        } else {
            result += char;
        }
    }
    
    return result;
}

function gcd(a, b) {
    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function modInverse(a, m) {
    for (let i = 1; i < m; i++) {
        if ((a * i) % m === 1) {
            return i;
        }
    }
    return 1;
}

function affineBruteForce() {
    const message = document.getElementById('affineInput').value;
    
    if (!message) {
        document.getElementById('affineOutput').innerHTML = '<span style="color: #ff4444;">Please enter a message</span>';
        return;
    }
    
    let results = 'BRUTE FORCE RESULTS:\n\n';
    const validAValues = [1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25]; // Coprime to 26
    
    for (let a of validAValues) {
        for (let b = 0; b < 26; b++) {
            const result = affineTransform(message, a, b, false);
            results += `a=${a}, b=${b}: ${result}\n`;
        }
    }
    
    document.getElementById('affineOutput').textContent = results;
}

function clearAffine() {
    document.getElementById('affineInput').value = '';
    document.getElementById('affineOutput').textContent = 'Result will be displayed here';
}