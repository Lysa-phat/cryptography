// Navigation functionality
function switchTab(tabName) {
    const navBtns = document.querySelectorAll('.nav-btn:not(.dropdown-btn)');
    const contents = document.querySelectorAll('.tab-content');
    
    navBtns.forEach(btn => btn.classList.remove('active'));
    contents.forEach(content => content.classList.remove('active'));
    
    // Handle dropdown selections
    if (['caesar', 'shift', 'affine', 'transposition'].includes(tabName)) {
        // Don't add active class to individual nav buttons for dropdown items
    } else {
        const clickedBtn = document.querySelector(`[onclick="switchTab('${tabName}')"]`);
        if (clickedBtn) clickedBtn.classList.add('active');
    }
    
    document.getElementById(tabName).classList.add('active');
}

function closeDropdown() {
    const dropdown = document.getElementById('dropdown');
    const dropdownContent = document.getElementById('dropdownContent');
    dropdown.classList.remove('show');
    dropdownContent.style.display = 'none';
}

function toggleDropdown() {
    const dropdown = document.getElementById('dropdown');
    const dropdownContent = document.getElementById('dropdownContent');
    
    if (dropdown.classList.contains('show')) {
        dropdown.classList.remove('show');
        dropdownContent.style.display = 'none';
    } else {
        dropdown.classList.add('show');
        dropdownContent.style.display = 'block';
    }
}

function selectDropdownItem(tabName) {
    switchTab(tabName);
    closeDropdown();
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('dropdown');
    if (!dropdown.contains(event.target)) {
        closeDropdown();
    }
});

// Copy to clipboard functionality
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;
    
    if (text === 'Result will be displayed here') {
        alert('No content to copy');
        return;
    }
    
    // Create temporary textarea
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        const copyBtn = event.target;
        const originalText = copyBtn.textContent;
        
        copyBtn.textContent = 'Copied!';
        copyBtn.classList.add('copied');
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
    } catch (err) {
        alert('Failed to copy');
    }
    
    document.body.removeChild(textarea);
}

// Hacking Animation Functions
function showHackingAnimation(elementId, duration = 2000) {
    const animation = document.getElementById(elementId);
    const matrixText = animation.querySelector('.matrix-text');
    const progressBar = animation.querySelector('.loading-progress');
    
    // Reset animation
    progressBar.style.animation = 'none';
    progressBar.offsetHeight; // Trigger reflow
    progressBar.style.animation = `loading ${duration/1000}s ease-in-out`;
    
    // Generate random matrix text
    const chars = '0123456789ABCDEF!@#$%^&*()_+-=[]{}|;:,.<>?';
    let matrixContent = '';
    
    for (let i = 0; i < 80; i++) {
        matrixContent += chars.charAt(Math.floor(Math.random() * chars.length));
        if (i % 20 === 19) matrixContent += '\n';
    }
    
    matrixText.textContent = matrixContent;
    animation.style.display = 'block';
    
    // Update matrix text periodically
    const matrixInterval = setInterval(() => {
        let newContent = '';
        for (let i = 0; i < 80; i++) {
            newContent += chars.charAt(Math.floor(Math.random() * chars.length));
            if (i % 20 === 19) newContent += '\n';
        }
        matrixText.textContent = newContent;
    }, 100);
    
    // Hide after duration
    setTimeout(() => {
        clearInterval(matrixInterval);
        animation.style.display = 'none';
    }, duration);
}

function setLoadingText(elementId, text) {
    const animation = document.getElementById(elementId);
    const loadingText = animation.querySelector('.loading-text');
    if (loadingText) {
        loadingText.textContent = text;
    }
}