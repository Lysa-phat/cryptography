// Simple RSA Implementation for Educational Purposes
let rsaKeys = null;

// Simple prime numbers for demonstration
const primes = [61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157];

function getRandomPrime() {
    return primes[Math.floor(Math.random() * primes.length)];
}

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function modInverse(a, m) {
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) {
            return x;
        }
    }
    return 1;
}

function modPow(base, exp, mod) {
    let result = 1;
    base = base % mod;
    while (exp > 0) {
        if (exp % 2 === 1) {
            result = (result * base) % mod;
        }
        exp = Math.floor(exp / 2);
        base = (base * base) % mod;
    }
    return result;
}

function generateRSAKeys() {
    setLoadingText('keyGenAnimation', 'GENERATING KEYS...');
    showHackingAnimation('keyGenAnimation', 2500);
    
    setTimeout(() => {
        // Generate two different prime numbers
        let p = getRandomPrime();
        let q = getRandomPrime();
        while (p === q) {
            q = getRandomPrime();
        }
        
        // Calculate n and phi(n)
        const n = p * q;
        const phi = (p - 1) * (q - 1);
        
        // Choose e (commonly 65537, but we'll use 65537 or find a smaller one)
        let e = 65537;
        if (e >= phi || gcd(e, phi) !== 1) {
            e = 3;
            while (gcd(e, phi) !== 1) {
                e += 2;
            }
        }
        
        // Calculate d (private exponent)
        const d = modInverse(e, phi);
        
        rsaKeys = {
            n: n,
            e: e,
            d: d,
            p: p,
            q: q
        };
        
        // Display keys
        document.getElementById('rsaKeys').style.display = 'block';
        document.getElementById('publicKey').textContent = `n = ${n}, e = ${e}`;
        document.getElementById('privateKey').textContent = `n = ${n}, d = ${d}`;
    }, 2500);
}

function rsaEncrypt() {
    if (!rsaKeys) {
        showRsaMessageError('Please generate keys first');
        return;
    }
    
    const message = document.getElementById('rsaInput').value;
    if (!message) {
        showRsaMessageError('Please enter a message to encrypt');
        return;
    }
    
    setLoadingText('rsaAnimation', 'ENCRYPTING...');
    showHackingAnimation('rsaAnimation', 2000);
    
    setTimeout(() => {
        // Convert text to numbers (ASCII values)
        const encrypted = [];
        for (let i = 0; i < message.length; i++) {
            const charCode = message.charCodeAt(i);
            if (charCode >= rsaKeys.n) {
                showRsaMessageError(`Message too long for current keys`);
                return;
            }
            const encryptedChar = modPow(charCode, rsaKeys.e, rsaKeys.n);
            encrypted.push(encryptedChar);
        }
        
        document.getElementById('rsaOutput').textContent = encrypted.join(' ');
    }, 2000);
}

function rsaDecrypt() {
    if (!rsaKeys) {
        showRsaMessageError('Please generate keys first');
        return;
    }
    
    const ciphertext = document.getElementById('rsaInput').value;
    if (!ciphertext) {
        showRsaMessageError('Please enter encrypted text to decrypt');
        return;
    }
    
    setLoadingText('rsaAnimation', 'DECRYPTING...');
    showHackingAnimation('rsaAnimation', 2000);
    
    setTimeout(() => {
        try {
            // Split encrypted numbers and decrypt each
            const encryptedNumbers = ciphertext.split(' ').map(num => parseInt(num));
            let decrypted = '';
            
            for (let encryptedChar of encryptedNumbers) {
                if (isNaN(encryptedChar)) {
                    showRsaMessageError('Invalid encrypted format');
                    return;
                }
                const decryptedChar = modPow(encryptedChar, rsaKeys.d, rsaKeys.n);
                decrypted += String.fromCharCode(decryptedChar);
            }
            
            document.getElementById('rsaOutput').textContent = decrypted;
        } catch (error) {
            showRsaMessageError('Decryption error');
        }
    }, 2000);
}

function showRsaMessageError(message) {
    const messageInput = document.getElementById('rsaInput');
    messageInput.classList.add('error');
    messageInput.value = '';
    messageInput.placeholder = message;
}

function clearRsaMessageError() {
    const messageInput = document.getElementById('rsaInput');
    messageInput.classList.remove('error');
    messageInput.placeholder = 'Generate keys, then enter your message...';
}

function clearRSA() {
    document.getElementById('rsaInput').value = '';
    document.getElementById('rsaOutput').textContent = 'Result will be displayed here';
    clearRsaMessageError();
}