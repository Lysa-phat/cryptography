let rsaKeys = null;

/**
 * Extended Euclidean Algorithm
 * Given a and b, returns { gcd, x, y } such that a*x + b*y = gcd(a, b)
 */
function extendedGcd(a, b) {
    if (b === 0) {
        return { gcd: a, x: 1, y: 0 };
    }
    const result = extendedGcd(b, a % b);
    return {
        gcd: result.gcd,
        x: result.y,
        y: result.x - Math.floor(a / b) * result.y
    };
}

/**
 * Compute GCD of two numbers
 */
function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

/**
 * Modular inverse using Extended Euclidean Algorithm
 * Returns d such that (a * d) ≡ 1 (mod m)
 */
function modInverse(a, m) {
    const result = extendedGcd(a % m, m);
    if (result.gcd !== 1) {
        return null; // No inverse exists
    }
    return ((result.x % m) + m) % m;
}

/**
 * Modular exponentiation: (base^exp) mod mod
 * Uses fast exponentiation (square and multiply)
 */
function modPow(base, exp, mod) {
    let result = 1n;
    base = BigInt(base) % BigInt(mod);
    exp = BigInt(exp);
    mod = BigInt(mod);
    while (exp > 0n) {
        if (exp % 2n === 1n) {
            result = (result * base) % mod;
        }
        exp = exp / 2n;
        base = (base * base) % mod;
    }
    return Number(result);
}

// Punctuation lookup: char → code (36-49)
const punctuationEncode = {
    '.': 36, ',': 37, '!': 38, '?': 39, ':': 40,
    ';': 41, "'": 42, '"': 43, '-': 44, '(': 45,
    ')': 46, '@': 47, '#': 48, '/': 49
};
// Reverse lookup: code → char
const punctuationDecode = {};
for (const [ch, code] of Object.entries(punctuationEncode)) {
    punctuationDecode[code] = ch;
}

function letterToCode(ch) {
    ch = ch.toUpperCase();
    if (ch === ' ') return '99';
    const code = ch.charCodeAt(0) - 65; // A=0
    if (code >= 0 && code <= 25) {
        return code.toString().padStart(2, '0');
    }
    // Digits 0-9 → codes 26-35
    if (ch >= '0' && ch <= '9') {
        return (parseInt(ch) + 26).toString().padStart(2, '0');
    }
    // Punctuation → codes 36-49
    if (punctuationEncode[ch] !== undefined) {
        return punctuationEncode[ch].toString().padStart(2, '0');
    }
    return null;
}

function codeToLetter(code) {
    const num = parseInt(code, 10);
    if (num === 99) return ' ';
    if (num >= 0 && num <= 25) {
        return String.fromCharCode(65 + num);
    }
    // Codes 26-35 → digits 0-9
    if (num >= 26 && num <= 35) {
        return (num - 26).toString();
    }
    // Codes 36-49 → punctuation
    if (punctuationDecode[num]) {
        return punctuationDecode[num];
    }
    return '?';
}

function getBlockSize(n) {
    const nDigits = n.toString().length;
    let blockDigits = nDigits;
    if (blockDigits % 2 !== 0) {
        blockDigits -= 1;
    }
    return blockDigits;
}

function textToBlocks(text, n) {
    let digitString = '';
    for (let ch of text) {
        const code = letterToCode(ch);
        if (code === null) continue;
        digitString += code;
    }

    const blockDigits = getBlockSize(n);
    const blocks = [];

    for (let i = 0; i < digitString.length; i += blockDigits) {
        let block = digitString.substring(i, i + blockDigits);
        while (block.length < blockDigits) {
            block += '9';
        }
        blocks.push(parseInt(block, 10));
    }

    return { blocks, digitString, blockDigits };
}

function blocksToText(blocks, blockDigits) {
    let digitString = '';
    for (const block of blocks) {
        digitString += block.toString().padStart(blockDigits, '0');
    }

    let text = '';
    for (let i = 0; i < digitString.length; i += 2) {
        const pair = digitString.substring(i, i + 2);
        text += codeToLetter(pair);
    }
    return text;
}

const primes = [
    29, 31, 37, 41, 43, 47, 53, 59, 61, 67,
    71, 73, 79, 83, 89, 97, 101, 103, 107, 109,
    113, 127, 131, 137, 139, 149, 151, 157, 163, 167
];

function getRandomPrime() {
    return primes[Math.floor(Math.random() * primes.length)];
}

function generateRSAKeys() {
    setLoadingText('keyGenAnimation', 'GENERATING KEYS...');
    showHackingAnimation('keyGenAnimation', 2500);

    setTimeout(() => {
        // Step 1: Pick two distinct primes p, q
        let p = getRandomPrime();
        let q = getRandomPrime();
        while (p === q) {
            q = getRandomPrime();
        }

        // Step 2: Compute n = p * q
        const n = p * q;

        // Step 3: Compute φ(n) = (p - 1)(q - 1)
        const phi = (p - 1) * (q - 1);

        // Step 4: Choose e such that 1 < e < φ(n) and gcd(e, φ(n)) = 1
        let e = 13;
        if (e >= phi || gcd(e, phi) !== 1) {
            e = 3;
            while (e < phi && gcd(e, phi) !== 1) {
                e += 2;
            }
        }

        // Step 5: Compute d = e⁻¹ mod φ(n) using Extended Euclidean Algorithm
        const d = modInverse(e, phi);

        rsaKeys = { n, e, d, p, q, phi };

        // Display keys with step-by-step details
        document.getElementById('rsaKeys').style.display = 'block';

        document.getElementById('publicKey').innerHTML =
            `Public Key: <strong>(n = ${n}, e = ${e})</strong>`;

        document.getElementById('privateKey').innerHTML =
            `Private Key: <strong>(n = ${n}, d = ${d})</strong>`;
    }, 2500);
}

// ============================================================
// RSA Encryption
// ============================================================

function rsaEncrypt() {
    if (!rsaKeys) {
        showRsaMessageError('Please generate keys first');
        return;
    }

    const message = document.getElementById('rsaInput').value.trim();
    if (!message) {
        showRsaMessageError('Please enter a message to encrypt');
        return;
    }



    setLoadingText('rsaAnimation', 'ENCRYPTING...');
    showHackingAnimation('rsaAnimation', 2000);

    setTimeout(() => {
        const { blocks, digitString, blockDigits } = textToBlocks(message, rsaKeys.n);

        // Encrypt each block: C = M^e mod n
        const encrypted = blocks.map(block => modPow(block, rsaKeys.e, rsaKeys.n));

        const result = `<strong>Ciphertext:</strong> ${encrypted.map(c => c.toString().padStart(blockDigits, '0')).join(' ')}`;

        document.getElementById('rsaOutput').innerHTML = result;
    }, 2000);
}

// ============================================================
// RSA Decryption
// ============================================================

function rsaDecrypt() {
    if (!rsaKeys) {
        showRsaMessageError('Please generate keys first');
        return;
    }

    const ciphertext = document.getElementById('rsaInput').value.trim();
    if (!ciphertext) {
        showRsaMessageError('Please enter ciphertext to decrypt');
        return;
    }

    setLoadingText('rsaAnimation', 'DECRYPTING...');
    showHackingAnimation('rsaAnimation', 2000);

    setTimeout(() => {
        try {
            const encryptedBlocks = ciphertext.split(/[\s,]+/).map(num => parseInt(num, 10));

            if (encryptedBlocks.some(b => isNaN(b))) {
                showRsaMessageError('Invalid ciphertext format. Use space-separated numbers.');
                return;
            }

            const blockDigits = getBlockSize(rsaKeys.n);

            const decryptedBlocks = encryptedBlocks.map(block => modPow(block, rsaKeys.d, rsaKeys.n));

            const plaintext = blocksToText(decryptedBlocks, blockDigits);

            const result = `<strong>Plaintext:</strong> "${plaintext.trim()}"`;

            document.getElementById('rsaOutput').innerHTML = result;
        } catch (error) {
            showRsaMessageError('Decryption error - check your input');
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
    messageInput.placeholder = 'Generate keys, then enter your message';
}

function clearRSA() {
    document.getElementById('rsaInput').value = '';
    document.getElementById('rsaOutput').innerHTML = 'Result will be displayed here';
    clearRsaMessageError();
}
