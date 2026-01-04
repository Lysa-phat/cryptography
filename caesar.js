// Caesar Cipher Functions
function caesarEncrypt() {
    const text = document.getElementById('caesarInput').value;
    const shift = parseInt(document.getElementById('caesarShift').value);
    
    if (!text) {
        showMessageError('Please enter a message to encrypt');
        return;
    }
    
    if (isNaN(shift)) {
        showShiftError('Please enter a number');
        return;
    }
    
    setLoadingText('caesarAnimation', 'ENCRYPTING...');
    showHackingAnimation('caesarAnimation', 1500);
    
    setTimeout(() => {
        const result = caesarCipher(text, shift);
        document.getElementById('caesarOutput').textContent = result;
    }, 1500);
}

function caesarDecrypt() {
    const text = document.getElementById('caesarInput').value;
    const shift = parseInt(document.getElementById('caesarShift').value);
    
    if (!text) {
        showMessageError('Please enter a message to decrypt');
        return;
    }
    
    if (isNaN(shift)) {
        showShiftError('Please enter a number');
        return;
    }
    
    setLoadingText('caesarAnimation', 'DECRYPTING...');
    showHackingAnimation('caesarAnimation', 1500);
    
    setTimeout(() => {
        const result = caesarCipher(text, -shift);
        document.getElementById('caesarOutput').textContent = result;
    }, 1500);
}

function showMessageError(message) {
    const messageInput = document.getElementById('caesarInput');
    messageInput.classList.add('error');
    messageInput.value = '';
    messageInput.placeholder = message;
}

function clearMessageError() {
    const messageInput = document.getElementById('caesarInput');
    messageInput.classList.remove('error');
    messageInput.placeholder = 'Enter your message...';
}

function showShiftError(message) {
    const shiftInput = document.getElementById('caesarShift');
    shiftInput.classList.add('error');
    shiftInput.value = '';
    shiftInput.placeholder = message;
}

function clearShiftError() {
    const shiftInput = document.getElementById('caesarShift');
    shiftInput.classList.remove('error');
    shiftInput.placeholder = '';
}

function caesarCipher(text, shift) {
    let result = '';
    shift = ((shift % 26) + 26) % 26;
    
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        
        if (char.match(/[a-z]/i)) {
            const code = text.charCodeAt(i);
            
            if (code >= 65 && code <= 90) {
                char = String.fromCharCode(((code - 65 + shift) % 26) + 65);
            } else if (code >= 97 && code <= 122) {
                char = String.fromCharCode(((code - 97 + shift) % 26) + 97);
            }
        }
        
        result += char;
    }
    
    return result;
}

function caesarBruteForce() {
    const text = document.getElementById('caesarInput').value;
    
    if (!text) {
        alert('Please enter a message to brute force');
        return;
    }
    
    setLoadingText('caesarAnimation', 'BRUTE FORCING...');
    showHackingAnimation('caesarAnimation', 2000);
    
    setTimeout(() => {
        let results = '<strong>BRUTE FORCE RESULTS:</strong><br><br>';
        
        for (let shift = 1; shift <= 25; shift++) {
            const decrypted = caesarCipher(text, -shift);
            results += `<strong>Shift ${shift}:</strong> ${decrypted}<br>`;
        }
        
        document.getElementById('caesarOutput').innerHTML = results;
    }, 2000);
}

function clearCaesar() {
    document.getElementById('caesarInput').value = '';
    document.getElementById('caesarOutput').innerHTML = 'Result will be displayed here';
}