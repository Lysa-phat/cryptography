// Transposition Cipher Implementation

function transEncrypt() {
    const message = document.getElementById('transInput').value;
    const key = document.getElementById('transKey').value;
    
    if (!message) {
        document.getElementById('transOutput').innerHTML = '<span style="color: #ff4444;">Please enter a message</span>';
        return;
    }
    
    if (!key) {
        document.getElementById('transOutput').innerHTML = '<span style="color: #ff4444;">Please enter a key</span>';
        return;
    }
    
    const result = isNumericKey(key) ? 
        numericTransposition(message, key, true) : 
        columnarTransposition(message, key, true);
    document.getElementById('transOutput').textContent = result;
}

function transDecrypt() {
    const message = document.getElementById('transInput').value;
    const key = document.getElementById('transKey').value;
    
    if (!message) {
        document.getElementById('transOutput').innerHTML = '<span style="color: #ff4444;">Please enter a message</span>';
        return;
    }
    
    if (!key) {
        document.getElementById('transOutput').innerHTML = '<span style="color: #ff4444;">Please enter a key</span>';
        return;
    }
    
    const result = isNumericKey(key) ? 
        numericTransposition(message, key, false) : 
        columnarTransposition(message, key, false);
    document.getElementById('transOutput').textContent = result;
}

function isNumericKey(key) {
    return /^[0-9]+$/.test(key);
}

function numericTransposition(text, key, encrypt) {
    const cleanText = text.replace(/[^A-Za-z]/g, '').toUpperCase();
    const keyArray = key.split('').map(Number);
    const keyLength = keyArray.length;
    
    if (encrypt) {
        // Pad text to fill complete rows
        const rows = Math.ceil(cleanText.length / keyLength);
        const paddedText = cleanText.padEnd(rows * keyLength, 'X');
        
        // Create grid
        const grid = [];
        for (let i = 0; i < rows; i++) {
            grid.push(paddedText.slice(i * keyLength, (i + 1) * keyLength).split(''));
        }
        
        // Read columns in key order
        let result = '';
        for (let keyPos of keyArray) {
            const colIndex = keyPos - 1; // Convert to 0-based index
            if (colIndex >= 0 && colIndex < keyLength) {
                for (let row = 0; row < rows; row++) {
                    if (grid[row][colIndex]) {
                        result += grid[row][colIndex];
                    }
                }
            }
        }
        
        return result;
    } else {
        // Decryption - reverse the process
        const rows = Math.ceil(cleanText.length / keyLength);
        const grid = Array(rows).fill().map(() => Array(keyLength).fill(''));
        
        // Fill grid column by column in key order
        let textIndex = 0;
        for (let keyPos of keyArray) {
            const colIndex = keyPos - 1;
            if (colIndex >= 0 && colIndex < keyLength) {
                for (let row = 0; row < rows; row++) {
                    if (textIndex < cleanText.length) {
                        grid[row][colIndex] = cleanText[textIndex++];
                    }
                }
            }
        }
        
        // Read row by row
        let result = '';
        for (let row = 0; row < rows; row++) {
            result += grid[row].join('');
        }
        
        return result.replace(/X+$/, ''); // Remove padding
    }
}

function columnarTransposition(text, keyword, encrypt) {
    const cleanText = text.replace(/[^A-Za-z]/g, '').toUpperCase();
    const keywordUpper = keyword.toUpperCase();
    const keyLength = keywordUpper.length;
    
    // Create column order based on alphabetical order of keyword
    const keyOrder = [...keywordUpper]
        .map((char, index) => ({ char, index }))
        .sort((a, b) => a.char.localeCompare(b.char))
        .map((item, sortedIndex) => ({ originalIndex: item.index, sortedIndex }));
    
    if (encrypt) {
        // Pad text to fill complete rows
        const rows = Math.ceil(cleanText.length / keyLength);
        const paddedText = cleanText.padEnd(rows * keyLength, 'X');
        
        // Create grid
        const grid = [];
        for (let i = 0; i < rows; i++) {
            grid.push(paddedText.slice(i * keyLength, (i + 1) * keyLength).split(''));
        }
        
        // Read columns in sorted order
        let result = '';
        keyOrder.sort((a, b) => a.sortedIndex - b.sortedIndex);
        
        for (let order of keyOrder) {
            for (let row = 0; row < rows; row++) {
                if (grid[row][order.originalIndex]) {
                    result += grid[row][order.originalIndex];
                }
            }
        }
        
        return result;
    } else {
        // Decryption
        const rows = Math.ceil(cleanText.length / keyLength);
        const grid = Array(rows).fill().map(() => Array(keyLength).fill(''));
        
        // Fill grid column by column in sorted order
        let textIndex = 0;
        keyOrder.sort((a, b) => a.sortedIndex - b.sortedIndex);
        
        for (let order of keyOrder) {
            for (let row = 0; row < rows; row++) {
                if (textIndex < cleanText.length) {
                    grid[row][order.originalIndex] = cleanText[textIndex++];
                }
            }
        }
        
        // Read row by row
        let result = '';
        for (let row = 0; row < rows; row++) {
            result += grid[row].join('');
        }
        
        return result.replace(/X+$/, ''); // Remove padding
    }
}

function clearTrans() {
    document.getElementById('transInput').value = '';
    document.getElementById('transOutput').textContent = 'Result will be displayed here';
}