// App State
let selectedFlowers = [];
let currentArrangement = 0;
let bouquetData = {
    flowers: [],
    message: '',
    recipientName: '',
    senderName: '',
    arrangementType: 0
};

// Arrangement templates (positions for 5 flowers + stem)
const arrangements = [
    // Normal - Artistic asymmetric
    [
        { x: 45, y: 25, size: 110, rotation: -15, zIndex: 5 },
        { x: 55, y: 30, size: 120, rotation: 10, zIndex: 4 },
        { x: 35, y: 40, size: 100, rotation: -25, zIndex: 3 },
        { x: 65, y: 42, size: 105, rotation: 20, zIndex: 2 },
        { x: 50, y: 50, size: 95, rotation: 0, zIndex: 1 }
    ],
    // Heart shape
    [
        { x: 35, y: 25, size: 105, rotation: -20, zIndex: 4 },  // Left top
        { x: 65, y: 25, size: 105, rotation: 20, zIndex: 4 },   // Right top
        { x: 50, y: 22, size: 100, rotation: 0, zIndex: 5 },    // Center top
        { x: 40, y: 40, size: 95, rotation: -10, zIndex: 2 },   // Left
        { x: 60, y: 40, size: 95, rotation: 10, zIndex: 2 }     // Right
    ],
    // Random scatter
    [
        { x: 50, y: 28, size: 125, rotation: 0, zIndex: 5 },
        { x: 30, y: 35, size: 100, rotation: -30, zIndex: 3 },
        { x: 70, y: 38, size: 105, rotation: 25, zIndex: 3 },
        { x: 42, y: 48, size: 95, rotation: -15, zIndex: 2 },
        { x: 58, y: 45, size: 98, rotation: 15, zIndex: 2 }
    ]
];

// Screen Navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
        screen.focus();
    }
}

function goToHomepage() {
    resetApp();
}

function goToCreator() {
    showScreen('creation');
}

function goToPreview() {
    if (selectedFlowers.length !== 5) {
        alert('Please select exactly 5 flowers');
        return;
    }
    bouquetData.flowers = [...selectedFlowers];
    showScreen('preview');
    renderBouquet('bouquetDisplay');
}

function goToLetter() {
    showScreen('letter');
    document.getElementById('recipientName').focus();
}

// Flower Selection
function toggleFlower(element) {
    const flowerId = element.dataset.flower;
    const isSelected = element.classList.contains('selected');
    
    if (isSelected) {
        // Deselect
        element.classList.remove('selected');
        element.setAttribute('aria-pressed', 'false');
        selectedFlowers = selectedFlowers.filter(f => f !== flowerId);
    } else {
        // Check limit
        if (selectedFlowers.length >= 5) {
            // Visual feedback for limit
            element.style.transform = 'scale(0.9)';
            setTimeout(() => element.style.transform = '', 200);
            return;
        }
        // Select
        element.classList.add('selected');
        element.setAttribute('aria-pressed', 'true');
        selectedFlowers.push(flowerId);
    }
    
    updateFlowerCount();
}

// Keyboard support for flower selection
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.flower-option').forEach(option => {
        option.setAttribute('role', 'button');
        option.setAttribute('aria-pressed', 'false');
        
        option.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlower(option);
            }
        });
    });
});

function updateFlowerCount() {
    const count = selectedFlowers.length;
    document.getElementById('flowerCount').textContent = count;
    
    // Enable/disable button
    const btn = document.getElementById('doneBtn1');
    if (count === 5) {
        btn.disabled = false;
    } else {
        btn.disabled = true;
    }
}

// Bouquet Rendering
function renderBouquet(containerId, isLarge = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // Clear existing flowers (keep stem)
    const existingFlowers = container.querySelectorAll('.bouquet-flower');
    existingFlowers.forEach(f => f.remove());
    
    const arrangement = arrangements[currentArrangement];
    const sizeMultiplier = isLarge ? 1.2 : 1;
    
    bouquetData.flowers.forEach((flowerId, idx) => {
        if (idx < arrangement.length) {
            const pos = arrangement[idx];
            const flowerDiv = document.createElement('div');
            flowerDiv.className = 'bouquet-flower';
            flowerDiv.style.cssText = `
                left: ${pos.x}%;
                top: ${pos.y}%;
                width: ${pos.size * sizeMultiplier}px;
                height: ${pos.size * sizeMultiplier}px;
                transform: translate(-50%, -50%) rotate(${pos.rotation}deg);
                z-index: ${pos.zIndex};
                opacity: 0;
            `;
            
            const img = document.createElement('img');
            img.src = `public/flowers/${flowerId}.png`;
            img.alt = '';
            img.setAttribute('aria-hidden', 'true');
            
            flowerDiv.appendChild(img);
            container.appendChild(flowerDiv);
            
            // Staggered reveal
            setTimeout(() => {
                flowerDiv.style.opacity = '1';
            }, idx * 150);
        }
    });
}

function shuffleArrangement() {
    currentArrangement = (currentArrangement + 1) % arrangements.length;
    bouquetData.arrangementType = currentArrangement;
    
    // Animate shuffle
    const container = document.getElementById('bouquetDisplay');
    container.style.transform = 'scale(0.95)';
    container.style.opacity = '0.6';
    
    setTimeout(() => {
        renderBouquet('bouquetDisplay');
        container.style.transform = 'scale(1)';
        container.style.opacity = '1';
    }, 300);
    
    // Announce to screen readers
    const arrangementNames = ['Normal bouquet', 'Heart-shaped bouquet', 'Random arrangement'];
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = `Shuffled to ${arrangementNames[currentArrangement]}`;
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
}

// Word Counter
const messageInput = document.getElementById('messageText');
if (messageInput) {
    messageInput.addEventListener('input', updateWordCount);
}

function updateWordCount() {
    const text = document.getElementById('messageText').value.trim();
    const words = text === '' ? 0 : text.split(/\s+/).length;
    const counter = document.getElementById('wordCountNum');
    const counterDiv = document.querySelector('.word-counter');
    
    counter.textContent = words;
    
    // Visual feedback
    if (words > 60) {
        counterDiv.classList.add('warning');
        counter.setAttribute('aria-label', `${words} words, exceeds limit of 60`);
    } else {
        counterDiv.classList.remove('warning');
        counter.setAttribute('aria-label', `${words} words`);
    }
    
    // Enable/disable done button
    const btn = document.getElementById('doneBtn2');
    const recipientName = document.getElementById('recipientName').value.trim();
    const senderName = document.getElementById('senderName').value.trim();
    
    if (words > 0 && words <= 60 && recipientName && senderName) {
        btn.disabled = false;
    } else {
        btn.disabled = true;
    }
}

// Real-time validation for letter inputs
document.addEventListener('DOMContentLoaded', () => {
    const recipientInput = document.getElementById('recipientName');
    const senderInput = document.getElementById('senderName');
    
    if (recipientInput) recipientInput.addEventListener('input', updateWordCount);
    if (senderInput) senderInput.addEventListener('input', updateWordCount);
});

// Generate & Share
function generateBouquet() {
    const recipientName = document.getElementById('recipientName').value.trim();
    const message = document.getElementById('messageText').value.trim();
    const senderName = document.getElementById('senderName').value.trim();
    
    // Validate
    const wordCount = message.split(/\s+/).length;
    if (!recipientName || !senderName) {
        alert('Please fill in all names');
        return;
    }
    if (wordCount > 60) {
        alert('Message is too long (max 60 words)');
        return;
    }
    
    // Save data
    bouquetData.recipientName = recipientName;
    bouquetData.message = message;
    bouquetData.senderName = senderName;
    
    // Generate unique ID
    const bouquetId = Date.now().toString(36) + Math.random().toString(36).substr(2);
    
    // Store in localStorage
    localStorage.setItem(`bouquet_${bouquetId}`, JSON.stringify(bouquetData));
    
    // Generate link
    const baseUrl = window.location.origin + window.location.pathname;
    const link = `${baseUrl}?bouquet=${bouquetId}`;
    document.getElementById('shareLink').value = link;
    
    // Render mini bouquet
    renderMiniBouquet();
    
    // Show share screen
    showScreen('share');
}

function renderMiniBouquet() {
    const container = document.getElementById('shareBouquet');
    container.innerHTML = `<img src="public/assets/stemm.png" alt="" class="stem-base" style="width: 120px;" aria-hidden="true">`;
    
    const arrangement = arrangements[bouquetData.arrangementType];
    
    bouquetData.flowers.forEach((flowerId, idx) => {
        if (idx < arrangement.length) {
            const pos = arrangement[idx];
            const flowerDiv = document.createElement('div');
            flowerDiv.style.cssText = `
                position: absolute;
                left: ${pos.x}%;
                top: ${pos.y}%;
                width: ${pos.size * 0.6}px;
                height: ${pos.size * 0.6}px;
                transform: translate(-50%, -50%) rotate(${pos.rotation}deg);
                z-index: ${pos.zIndex};
            `;
            
            const img = document.createElement('img');
            img.src = `public/flowers/${flowerId}.png`;
            img.alt = '';
            img.style.cssText = 'width: 100%; height: 100%; object-fit: contain;';
            
            flowerDiv.appendChild(img);
            container.appendChild(flowerDiv);
        }
    });
}

// Copy Link
function copyLink() {
    const linkInput = document.getElementById('shareLink');
    linkInput.select();
    linkInput.setSelectionRange(0, 99999); // Mobile
    
    try {
        // Modern API
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(linkInput.value).then(() => {
                showCopySuccess();
            }).catch(() => {
                // Fallback
                document.execCommand('copy');
                showCopySuccess();
            });
        } else {
            // Fallback for older browsers
            document.execCommand('copy');
            showCopySuccess();
        }
    } catch (err) {
        alert('Link: ' + linkInput.value);
    }
}

function showCopySuccess() {
    const btn = document.querySelector('.btn-copy');
    const originalText = btn.textContent;
    btn.textContent = '✓ COPIED!';
    btn.classList.add('copied');
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('copied');
    }, 2000);
}

// Share Functions
function shareWhatsApp() {
    const link = document.getElementById('shareLink').value;
    const text = `I sent you a beautiful bouquet! 💐 ${link}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
}

function shareSMS() {
    const link = document.getElementById('shareLink').value;
    const text = `I sent you a beautiful bouquet! 💐 ${link}`;
    const smsUrl = `sms:?body=${encodeURIComponent(text)}`;
    window.location.href = smsUrl;
}

function shareEmail() {
    const link = document.getElementById('shareLink').value;
    const subject = 'You received a bouquet! 💐';
    const body = `I sent you a beautiful digital bouquet!\n\nOpen it here: ${link}\n\nMade with Flowies 🌸`;
    const mailUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailUrl;
}

// Reset App
function resetApp() {
    selectedFlowers = [];
    currentArrangement = 0;
    bouquetData = {
        flowers: [],
        message: '',
        recipientName: '',
        senderName: '',
        arrangementType: 0
    };
    
    // Clear UI
    document.querySelectorAll('.flower-option').forEach(f => {
        f.classList.remove('selected');
        f.setAttribute('aria-pressed', 'false');
    });
    document.getElementById('flowerCount').textContent = '0';
    document.getElementById('doneBtn1').disabled = true;
    
    if (document.getElementById('recipientName')) document.getElementById('recipientName').value = '';
    if (document.getElementById('messageText')) document.getElementById('messageText').value = '';
    if (document.getElementById('senderName')) document.getElementById('senderName').value = '';
    if (document.getElementById('wordCountNum')) document.getElementById('wordCountNum').textContent = '0';
    
    showScreen('homepage');
}

// Recipient View
function loadBouquet() {
    const urlParams = new URLSearchParams(window.location.search);
    const bouquetId = urlParams.get('bouquet');
    
    if (bouquetId) {
        const data = localStorage.getItem(`bouquet_${bouquetId}`);
        
        if (data) {
            bouquetData = JSON.parse(data);
            currentArrangement = bouquetData.arrangementType;
            
            // Show recipient landing
            document.getElementById('senderNameDisplay').textContent = bouquetData.senderName;
            showScreen('recipient-landing');
            
            return true;
        } else {
            // Bouquet not found
            alert('This bouquet link is invalid or has expired.');
            showScreen('homepage');
            return false;
        }
    }
    
    return false;
}

function revealBouquet() {
    // Show recipient view
    showScreen('recipient-view');
    
    // Render bouquet
    const container = document.getElementById('recipientBouquet');
    container.innerHTML = `<img src="public/assets/stemm.png" alt="" class="stem-base" aria-hidden="true">`;
    renderBouquet('recipientBouquet', true);
    
    // Display message
    document.getElementById('recipientNameDisplay').textContent = bouquetData.recipientName;
    document.getElementById('messageDisplay').textContent = bouquetData.message;
    document.getElementById('senderNameDisplay2').textContent = bouquetData.senderName;
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Check if this is a recipient view
    if (!loadBouquet()) {
        // Show landing page
        showScreen('homepage');
    }
    
    // Set up accessibility attributes
    document.querySelectorAll('button').forEach(btn => {
        if (!btn.hasAttribute('aria-label') && btn.textContent) {
            btn.setAttribute('aria-label', btn.textContent.trim());
        }
    });
});

// Handle browser back button
window.addEventListener('popstate', () => {
    if (!loadBouquet()) {
        showScreen('homepage');
    }
});
