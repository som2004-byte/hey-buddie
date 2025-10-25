// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    initializePage();
    
    // Start love meter animation
    setTimeout(() => {
        updateLoveMeter();
    }, 3000);
    
    // Add click effects to buttons
    addClickEffects();
    
    // Create floating hearts periodically
    setInterval(createFloatingHeart, 2000);
});

function initializePage() {
    // Add entrance animations
    const elements = document.querySelectorAll('.point, .forgive-btn, .hug-button');
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
    });
}

function showForgiveness() {
    // Hide main content
    document.querySelector('.main-content').style.display = 'none';
    
    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'flex';
    
    // Create confetti effect
    createConfetti();
    
    // Play success sound (if available)
    playSuccessSound();
    
    // Update love meter to 100%
    setTimeout(() => {
        document.getElementById('loveMeter').style.width = '100%';
        document.querySelector('.meter-text').textContent = 'Epicness level: MAXIMUM! 🚀';
    }, 500);
    
    // Add funny messages
    showFunnyMessages();
}

function showMoreApology() {
    const moreApology = document.getElementById('moreApology');
    moreApology.style.display = 'flex';
    
    // Add gentle shake animation to the card
    const card = document.querySelector('.apology-card');
    card.style.animation = 'shake 0.5s ease-in-out';
    
    setTimeout(() => {
        card.style.animation = '';
    }, 500);
}

function closeMoreApology() {
    const moreApology = document.getElementById('moreApology');
    moreApology.style.display = 'none';
}

function sendHug() {
    const hugButton = document.querySelector('.hug-button');
    
    // Add high-five animation
    hugButton.style.transform = 'scale(1.2)';
    hugButton.innerHTML = '<i class="fas fa-hands"></i><span>High-Five Sent! 🖐️</span>';
    
    // Create heart burst effect
    createHeartBurst();
    
    // Reset button after animation
    setTimeout(() => {
        hugButton.style.transform = 'scale(1)';
        hugButton.innerHTML = '<i class="fas fa-hands"></i><span>Send Virtual High-Five! 🖐️</span>';
    }, 2000);
    
    // Show funny messages
    const messages = [
        'High-five delivered with maximum energy! 🚀',
        'That was the most epic high-five ever! 💥',
        'High-five so good it broke the internet! 🌐',
        'Virtual high-five: 10/10 would high-five again! 🎯'
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    showTemporaryMessage(randomMessage);
}

function updateLoveMeter() {
    const meter = document.getElementById('loveMeter');
    const meterText = document.querySelector('.meter-text');
    
    // Animate the meter filling up
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            meterText.textContent = 'Ready to accept your awesomeness? 🚀';
        }
        meter.style.width = progress + '%';
    }, 100);
}

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    const emojis = ['🔥', '💯', '🎊', '⚡', '🌟', '🚀', '💥', '🎉'];
    heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '100vh';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1';
    heart.style.animation = 'floatUp 4s linear forwards';
    
    document.body.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 4000);
}

function createHeartBurst() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const emojis = ['🔥', '💯', '🎊', '⚡', '🌟', '🚀', '💥', '🎉'];
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = emojis[i];
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = '24px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        heart.style.animation = `heartBurst 1s ease-out forwards`;
        heart.style.animationDelay = `${i * 0.1}s`;
        
        // Calculate burst direction
        const angle = (i * 45) * (Math.PI / 180);
        const distance = 100;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;
        
        heart.style.setProperty('--endX', endX + 'px');
        heart.style.setProperty('--endY', endY + 'px');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 1000);
    }
}

function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `confettiFall 3s linear forwards`;
        confetti.style.animationDelay = Math.random() * 2 + 's';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
}

function showTemporaryMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '20px';
    messageDiv.style.left = '50%';
    messageDiv.style.transform = 'translateX(-50%)';
    messageDiv.style.background = 'rgba(0, 0, 0, 0.8)';
    messageDiv.style.color = 'white';
    messageDiv.style.padding = '15px 25px';
    messageDiv.style.borderRadius = '25px';
    messageDiv.style.zIndex = '1000';
    messageDiv.style.fontWeight = '500';
    messageDiv.style.animation = 'slideDown 0.3s ease-out';
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'slideUp 0.3s ease-out forwards';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 2000);
}

function playSuccessSound() {
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
        console.log('Audio not supported');
    }
}

function showFunnyMessages() {
    const funnyMessages = [
        "You're so awesome, even unicorns are jealous! 🦄",
        "Your awesomeness level just broke the scale! 📊",
        "You're basically a walking, talking legend! 🏆",
        "Scientists are studying your coolness! 🔬",
        "You're so epic, you should have your own theme song! 🎵",
        "Your awesomeness is off the charts! 📈",
        "You're the human equivalent of a perfect pizza! 🍕",
        "You're so cool, penguins are taking notes! 🐧"
    ];
    
    let messageIndex = 0;
    const interval = setInterval(() => {
        if (messageIndex < funnyMessages.length) {
            showTemporaryMessage(funnyMessages[messageIndex]);
            messageIndex++;
        } else {
            clearInterval(interval);
        }
    }, 2000);
}

// EPIC FEATURES FUNCTIONS

// Voice Recognition Feature
let recognition = null;
let isListening = false;

function startVoiceGame() {
    document.getElementById('voiceModal').style.display = 'flex';
    initializeVoiceRecognition();
}

function initializeVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = function() {
            document.getElementById('voiceStatus').textContent = '🎤 Listening... Say something funny!';
            isListening = true;
        };

        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            document.getElementById('voiceResult').textContent = `You said: "${transcript}"`;
            
            // Analyze what they said and respond
            analyzeVoiceInput(transcript);
        };

        recognition.onerror = function(event) {
            document.getElementById('voiceStatus').textContent = 'Error occurred. Try again!';
            isListening = false;
        };

        recognition.onend = function() {
            isListening = false;
            document.getElementById('voiceStatus').textContent = 'Click to start listening again...';
        };
    } else {
        document.getElementById('voiceStatus').textContent = 'Voice recognition not supported in this browser.';
    }
}

function toggleVoiceRecognition() {
    if (!recognition) {
        initializeVoiceRecognition();
        return;
    }
    
    if (isListening) {
        recognition.stop();
    } else {
        recognition.start();
    }
}

function analyzeVoiceInput(transcript) {
    const lowerTranscript = transcript.toLowerCase();
    let response = '';
    
    if (lowerTranscript.includes('awesome') || lowerTranscript.includes('amazing')) {
        response = '🔥 You ARE awesome! The voice recognition agrees!';
    } else if (lowerTranscript.includes('pizza') || lowerTranscript.includes('food')) {
        response = '🍕 Pizza is life! You have excellent taste!';
    } else if (lowerTranscript.includes('dance') || lowerTranscript.includes('party')) {
        response = '💃 Let\'s dance! You\'re the life of the party!';
    } else if (lowerTranscript.includes('funny') || lowerTranscript.includes('joke')) {
        response = '😂 You\'re hilarious! You should be a comedian!';
    } else {
        response = `🎉 "${transcript}" - That's so cool! You're amazing!`;
    }
    
    document.getElementById('voiceResult').innerHTML = response;
    createConfetti();
}

// Drawing Game Feature
let isDrawing = false;
let canvas, ctx;

function startDrawingGame() {
    document.getElementById('drawingModal').style.display = 'flex';
    initializeDrawingCanvas();
}

function initializeDrawingCanvas() {
    canvas = document.getElementById('drawingCanvas');
    ctx = canvas.getContext('2d');
    
    // Set up drawing
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Touch events for mobile
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);
}

function startDrawing(e) {
    isDrawing = true;
    draw(e);
}

function draw(e) {
    if (!isDrawing) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.lineWidth = document.getElementById('brushSize').value;
    ctx.lineCap = 'round';
    ctx.strokeStyle = document.getElementById('colorPicker').value;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

function stopDrawing() {
    if (isDrawing) {
        isDrawing = false;
        ctx.beginPath();
    }
}

function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 
                                    e.type === 'touchmove' ? 'mousemove' : 'mouseup', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function saveDrawing() {
    const dataURL = canvas.toDataURL();
    const link = document.createElement('a');
    link.download = 'bestie-art.png';
    link.href = dataURL;
    link.click();
    showTemporaryMessage('Art saved! You\'re an amazing artist! 🎨');
}

// Meme Generator Feature
let selectedTemplate = null;

function startMemeGenerator() {
    document.getElementById('memeModal').style.display = 'flex';
}

function selectMemeTemplate(template) {
    selectedTemplate = template;
    document.getElementById('memeEditor').style.display = 'block';
    showTemporaryMessage('Template selected! Now add your funny text! 😂');
}

function generateMeme() {
    const topText = document.getElementById('topText').value;
    const bottomText = document.getElementById('bottomText').value;
    
    if (!topText && !bottomText) {
        showTemporaryMessage('Add some text to make it funny! 😄');
        return;
    }
    
    const memeResult = document.getElementById('memeResult');
    memeResult.innerHTML = `
        <div style="background: #333; color: white; padding: 20px; border-radius: 10px; text-align: center;">
            <div style="font-size: 1.2rem; font-weight: bold; margin-bottom: 10px;">${topText || 'Top Text'}</div>
            <div style="font-size: 2rem; margin: 20px 0;">${selectedTemplate === 'drake' ? '👆' : '👀'}</div>
            <div style="font-size: 1.2rem; font-weight: bold; margin-top: 10px;">${bottomText || 'Bottom Text'}</div>
        </div>
    `;
    
    showTemporaryMessage('Epic meme created! You\'re a meme master! 🎭');
    createConfetti();
}

// Dance Party Feature
let danceScore = 0;

function startDanceParty() {
    document.getElementById('danceModal').style.display = 'flex';
    danceScore = 0;
    updateDanceScore();
}

function danceMove(move) {
    const dancer = document.getElementById('dancer');
    
    // Remove any existing animation classes
    dancer.className = 'dancer';
    
    switch(move) {
        case 'spin':
            dancer.style.transform = 'rotate(720deg) scale(1.2)';
            dancer.textContent = '🔄';
            danceScore += 10;
            break;
        case 'jump':
            dancer.style.transform = 'translateY(-50px) scale(1.3)';
            dancer.textContent = '⬆️';
            danceScore += 15;
            break;
        case 'shake':
            dancer.style.transform = 'translateX(-20px) translateX(20px) translateX(-20px) translateX(20px)';
            dancer.textContent = '🕺';
            danceScore += 8;
            break;
        case 'wave':
            dancer.style.transform = 'rotate(20deg) scale(1.1)';
            dancer.textContent = '👋';
            danceScore += 5;
            break;
        case 'random':
            const moves = ['🔄', '⬆️', '🕺', '👋', '💃', '🕺', '🎭', '🌟'];
            dancer.textContent = moves[Math.floor(Math.random() * moves.length)];
            dancer.style.transform = `rotate(${Math.random() * 360}deg) scale(${1 + Math.random() * 0.5})`;
            danceScore += Math.floor(Math.random() * 20) + 5;
            break;
    }
    
    // Reset after animation
    setTimeout(() => {
        dancer.style.transform = '';
        dancer.textContent = '💃';
    }, 1000);
    
    updateDanceScore();
    
    if (danceScore >= 100) {
        showTemporaryMessage('Dance champion! You\'re the best dancer ever! 🏆');
        createConfetti();
    }
}

function updateDanceScore() {
    document.getElementById('danceScore').textContent = danceScore;
}

// Secret Easter Egg Feature
function startSecretEasterEgg() {
    document.getElementById('secretModal').style.display = 'flex';
}

function checkSecretCode(event) {
    if (event.key === 'Enter') {
        const code = document.getElementById('secretCode').value.toLowerCase();
        const result = document.getElementById('secretResult');
        
        if (code === 'best friends forever' || code === 'bff' || code === 'awesome bestie') {
            result.innerHTML = `
                <div style="color: #4CAF50; font-size: 1.2rem;">
                    🎉 SECRET UNLOCKED! 🎉<br>
                    You found the secret code!<br>
                    You're officially the most awesome bestie ever!<br>
                    Here's your secret message:<br>
                    <strong>"You make every day brighter just by being you!"</strong> ✨
                </div>
            `;
            createConfetti();
            showTemporaryMessage('Secret unlocked! You\'re amazing! 🔐✨');
        } else {
            result.innerHTML = `
                <div style="color: #ff6b6b;">
                    🤔 Not quite right! Try again!<br>
                    Hint: Think about what we call each other...
                </div>
            `;
        }
    }
}

// Webcam Fun Feature
let webcamStream = null;
let currentFilter = null;

function startWebcamFun() {
    document.getElementById('webcamModal').style.display = 'flex';
    initializeWebcam();
}

function initializeWebcam() {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            webcamStream = stream;
            const video = document.getElementById('webcamVideo');
            video.srcObject = stream;
        })
        .catch(err => {
            document.querySelector('.webcam-container').innerHTML = 
                '<div style="padding: 50px; text-align: center; color: white;">Webcam not available. But you\'re still awesome! 📸</div>';
        });
}

function applyFilter(filter) {
    currentFilter = filter;
    const video = document.getElementById('webcamVideo');
    const canvas = document.getElementById('webcamCanvas');
    const ctx = canvas.getContext('2d');
    
    // Simple filter effects
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    switch(filter) {
        case 'rainbow':
            ctx.filter = 'hue-rotate(180deg) saturate(2)';
            break;
        case 'bigeyes':
            // Draw big eyes
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(150, 100, 30, 0, 2 * Math.PI);
            ctx.arc(250, 100, 30, 0, 2 * Math.PI);
            ctx.fill();
            break;
        case 'mustache':
            // Draw mustache
            ctx.fillStyle = 'black';
            ctx.fillRect(180, 150, 80, 20);
            break;
        case 'hat':
            // Draw hat
            ctx.fillStyle = 'red';
            ctx.fillRect(150, 50, 100, 30);
            break;
    }
    
    showTemporaryMessage(`Filter applied! You look ${filter}! 📸`);
}

function takePhoto() {
    const canvas = document.getElementById('webcamCanvas');
    const dataURL = canvas.toDataURL();
    const link = document.createElement('a');
    link.download = 'bestie-photo.png';
    link.href = dataURL;
    link.click();
    showTemporaryMessage('Photo saved! You\'re so photogenic! 📸✨');
}

// Modal Management
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    
    // Stop webcam if it's the webcam modal
    if (modalId === 'webcamModal' && webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop());
    }
}

function addClickEffects() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.forgive-btn, .hug-button, .close-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes heartBurst {
        to {
            transform: translate(var(--endX, 0), var(--endY, 0)) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add keyboard support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const yesBtn = document.querySelector('.yes-btn');
        if (yesBtn && document.activeElement === yesBtn) {
            showForgiveness();
        }
    }
    
    if (e.key === 'Escape') {
        closeMoreApology();
    }
});

// Add mouse movement effects
document.addEventListener('mousemove', function(e) {
    const hearts = document.querySelectorAll('.heart');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    hearts.forEach((heart, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        heart.style.transform = `translate(${x}px, ${y}px) rotate(45deg)`;
    });
});

// Add scroll effects
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hearts-container');
    const speed = scrolled * 0.5;
    parallax.style.transform = `translateY(${speed}px)`;
});

// Add touch support for mobile
let touchStartY = 0;
document.addEventListener('touchstart', function(e) {
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', function(e) {
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > 50) {
        if (diff > 0) {
            // Swipe up - send hug
            sendHug();
        }
    }
});

// Initialize with a gentle entrance
setTimeout(() => {
    document.body.style.opacity = '1';
}, 100);
