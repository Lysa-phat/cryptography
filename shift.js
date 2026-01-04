// General Shift Cipher Implementation

function shiftEncrypt() {
    const message = document.getElementById('shiftInput').value;
    const alphabet = document.getElementById('shiftAlphabet').value;
    const shift = parseInt(document.getElementById('shiftValue').value);
    
    if (!message) {
        document.getElementById('shiftOutput').innerHTML = '<span style="color: #ff4444;">Please enter a message</span>';
        return;
    }
    
    if (!alphabet) {
        document.getElementById('shiftOutput').innerHTML = '<span style="color: #ff4444;">Please define an alphabet</span>';
        return;
    }
    
    const result = generalShift(message, alphabet, shift);
    document.getElementById('shiftOutput').textContent = result;
}

function shiftDecrypt() {
    const message = document.getElementById('shiftInput').value;
    const alphabet = document.getElementById('shiftAlphabet').value;
    const shift = parseInt(document.getElementById('shiftValue').value);
    
    if (!message) {
        document.getElementById('shiftOutput').innerHTML = '<span style="color: #ff4444;">Please enter a message</span>';
        return;
    }
    
    if (!alphabet) {
        document.getElementById('shiftOutput').innerHTML = '<span style="color: #ff4444;">Please define an alphabet</span>';
        return;
    }
    
    const result = generalShift(message, alphabet, -shift);
    document.getElementById('shiftOutput').textContent = result;
}

function generalShift(text, alphabet, shift) {
    let result = '';
    const alphabetLength = alphabet.length;
    
    for (let char of text) {
        const index = alphabet.indexOf(char.toUpperCase());
        if (index !== -1) {
            const newIndex = (index + shift + alphabetLength) % alphabetLength;
            result += alphabet[newIndex];
        } else {
            result += char; // Keep characters not in alphabet unchanged
        }
    }
    
    return result;
}

function shiftBruteForce() {
    const message = document.getElementById('shiftInput').value;
    const alphabet = document.getElementById('shiftAlphabet').value;
    
    if (!message) {
        document.getElementById('shiftOutput').innerHTML = '<span style="color: #ff4444;">Please enter a message</span>';
        return;
    }
    
    if (!alphabet) {
        document.getElementById('shiftOutput').innerHTML = '<span style="color: #ff4444;">Please define an alphabet</span>';
        return;
    }
    
    let results = 'BRUTE FORCE RESULTS:\n\n';
    const maxShift = Math.min(alphabet.length - 1, 25); // Limit to reasonable range
    
    for (let shift = 1; shift <= maxShift; shift++) {
        const result = generalShift(message, alphabet, -shift);
        results += `Shift ${shift}: ${result}\n`;
    }
    
    document.getElementById('shiftOutput').textContent = results;
}

function clearShift() {
    document.getElementById('shiftInput').value = '';
    document.getElementById('shiftOutput').textContent = 'Result will be displayed here';
}