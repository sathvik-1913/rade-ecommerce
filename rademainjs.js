// rademainjs.js - Complete JavaScript for RaDe Navigation

document.addEventListener('DOMContentLoaded', function () {
    // ==================== SOUND TOGGLE ====================
    const soundToggle = document.getElementById('soundToggle');
    let soundEnabled = localStorage.getItem('soundEnabled') !== 'false';

    function updateSoundButton() {
        if (soundEnabled) {
            soundToggle.classList.remove('muted');
            soundToggle.querySelector('i').className = 'fas fa-volume-up';
            soundToggle.querySelector('.sound-text').textContent = 'Sound On';
        } else {
            soundToggle.classList.add('muted');
            soundToggle.querySelector('i').className = 'fas fa-volume-mute';
            soundToggle.querySelector('.sound-text').textContent = 'Sound Off';
        }
    }

    soundToggle.addEventListener('click', function () {
        soundEnabled = !soundEnabled;
        localStorage.setItem('soundEnabled', soundEnabled);
        updateSoundButton();
        playSound('toggle', 0.3);
    });

    updateSoundButton();

    // ==================== MOBILE MENU ====================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navItems = document.querySelector('.nav-items');
    const searchContainer = document.querySelector('.search-container');

    mobileToggle.addEventListener('click', function () {
        this.classList.toggle('active');
        navItems.classList.toggle('active');
        searchContainer.classList.toggle('active');
    });

    // ==================== LOGO INTERACTION ====================
    const logoButton = document.querySelector('.logo-button');
    const logoContainer = document.querySelector('.logo-container');

    logoButton.addEventListener('click', function (e) {
        e.preventDefault();
        playSound('logo-click', 0.3);
        createRipple(this, e, 'logo-ripple');

        // Navigate to home
        const homeItem = document.querySelector('.nav-item.home');
        if (homeItem) {
            document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
            homeItem.classList.add('active');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    logoButton.addEventListener('mouseenter', function () {
        playSound('logo-hover', 0.2);
        createLogoSparkle(this);
    });

    // ==================== NAVIGATION ITEMS ====================
    const navItemsList = document.querySelectorAll('.nav-item');

    navItemsList.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();

            // Remove active class from all items
            navItemsList.forEach(i => i.classList.remove('active'));

            // Add active class to clicked item
            this.classList.add('active');

            // Add click sound
            playSound('click', 0.3);

            // Ripple effect
            createRipple(this, e, 'nav-ripple');

            // Mobile: Close menu after click
            if (window.innerWidth <= 992) {
                mobileToggle.classList.remove('active');
                navItems.classList.remove('active');
                searchContainer.classList.remove('active');
            }
        });

        // Hover sound effect
        item.addEventListener('mouseenter', function () {
            playSound('hover', 0.2);
        });
    });

    // ==================== AI BUTTON INTERACTION ====================
    const aiButton = document.querySelector('.ai-button');
    const aiButtonContainer = document.querySelector('.ai-button-container');
    const aiTooltip = document.querySelector('.ai-hover-tooltip');

    // Show/hide AI tooltip on hover
    if (aiButtonContainer && aiTooltip) {
        aiButtonContainer.addEventListener('mouseenter', function () {
            aiTooltip.style.opacity = '1';
            aiTooltip.style.transform = 'translateY(0)';
            aiTooltip.style.pointerEvents = 'auto';
        });

        aiButtonContainer.addEventListener('mouseleave', function () {
            aiTooltip.style.opacity = '0';
            aiTooltip.style.transform = 'translateY(-10px)';
            aiTooltip.style.pointerEvents = 'none';
        });
    }

    aiButton.addEventListener('click', function (e) {
        e.stopPropagation();
        playSound('ai-click', 0.4);
        createRipple(this, e, 'ai-ripple');

        // Show Sat AI chat interface
        showSatAIChat();
    });

    // Try AI Button in tooltip
    const tryAiBtn = document.querySelector('.try-ai');
    if (tryAiBtn) {
        tryAiBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            playSound('ai-click', 0.4);
            showSatAIChat();
        });
    }

    // ==================== NOTIFICATION BELL ====================
    const notificationBell = document.querySelector('.notification-bell');
    const notificationContainer = document.querySelector('.notification-container');
    const notificationDropdown = document.querySelector('.notification-dropdown');
    const bellBadge = document.querySelector('.bell-notification-badge .bell-count');
    const markAllReadBtn = document.querySelector('.mark-all-read');

    if (notificationContainer && notificationDropdown) {
        // Show dropdown on hover/click
        notificationContainer.addEventListener('mouseenter', function () {
            notificationDropdown.style.opacity = '1';
            notificationDropdown.style.transform = 'translateY(0)';
            notificationDropdown.style.visibility = 'visible';
        });

        notificationContainer.addEventListener('mouseleave', function (e) {
            // Check if mouse is leaving to outside the dropdown
            setTimeout(() => {
                if (!notificationContainer.contains(e.relatedTarget)) {
                    notificationDropdown.style.opacity = '0';
                    notificationDropdown.style.transform = 'translateY(-15px)';
                    notificationDropdown.style.visibility = 'hidden';
                }
            }, 100);
        });

        // Bell click to toggle dropdown
        notificationBell.addEventListener('click', function (e) {
            e.stopPropagation();
            playSound('bell-click', 0.4);
            createRipple(this, e, 'bell-ripple');

            const isVisible = notificationDropdown.style.opacity === '1';
            notificationDropdown.style.opacity = isVisible ? '0' : '1';
            notificationDropdown.style.transform = isVisible ? 'translateY(-15px)' : 'translateY(0)';
            notificationDropdown.style.visibility = isVisible ? 'hidden' : 'visible';
        });
    }

    // Mark all as read
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            playSound('mark-read', 0.3);

            // Mark all notifications as read
            document.querySelectorAll('.notif-item.unread').forEach(item => {
                item.classList.remove('unread');
            });

            // Update badge count to 0
            if (bellBadge) {
                bellBadge.textContent = '0';
            }

            // Update account badge too
            const accountBadge = document.querySelector('.account-notification-badge .notification-count');
            if (accountBadge) {
                accountBadge.textContent = '0';
            }
        });
    }

    // ==================== ACCOUNT SECTION ====================
    const accountButton = document.querySelector('.account-button');
    const accountContainer = document.querySelector('.account-container');
    const accountDropdown = document.querySelector('.account-dropdown');
    const accountTooltip = document.querySelector('.account-hover-tooltip');

    if (accountContainer && accountDropdown) {
        // Show tooltip on hover
        accountContainer.addEventListener('mouseenter', function () {
            if (!accountDropdown.classList.contains('active')) {
                accountTooltip.style.opacity = '1';
                accountTooltip.style.transform = 'translateY(0)';
                accountTooltip.style.pointerEvents = 'auto';
            }
        });

        accountContainer.addEventListener('mouseleave', function (e) {
            setTimeout(() => {
                if (!accountDropdown.classList.contains('active')) {
                    accountTooltip.style.opacity = '0';
                    accountTooltip.style.transform = 'translateY(-10px)';
                    accountTooltip.style.pointerEvents = 'none';
                }
            }, 100);
        });

        // Toggle dropdown on click
        accountButton.addEventListener('click', function (e) {
            e.stopPropagation();
            playSound('account-click', 0.3);
            createRipple(this, e, 'account-ripple');

            // Toggle dropdown
            accountDropdown.classList.toggle('active');
            if (accountDropdown.classList.contains('active')) {
                accountTooltip.style.opacity = '0';
                accountTooltip.style.transform = 'translateY(-10px)';
                accountTooltip.style.pointerEvents = 'none';
            }
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function (e) {
            if (!accountContainer.contains(e.target)) {
                accountDropdown.classList.remove('active');
            }
            if (!notificationContainer.contains(e.target)) {
                notificationDropdown.style.opacity = '0';
                notificationDropdown.style.transform = 'translateY(-15px)';
                notificationDropdown.style.visibility = 'hidden';
            }
        });
    }

    // Logout functionality
    const logoutBtn = document.querySelector('.dropdown-item.logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
            playSound('click', 0.3);
            // Add logout logic here
            console.log('Logging out...');
            // window.location.href = '/logout';
        });
    }

    // ==================== SEARCH FUNCTIONALITY ====================
    const searchInput = document.querySelector('.search-input');
    const searchSuggestions = document.querySelector('.search-suggestions');
    const suggestionItems = document.querySelectorAll('.suggestion-item');

    if (searchInput && searchSuggestions) {
        searchInput.addEventListener('focus', function () {
            searchSuggestions.style.opacity = '1';
            searchSuggestions.style.transform = 'translateY(0)';
            searchSuggestions.style.pointerEvents = 'auto';
            playSound('search-focus', 0.2);
        });

        searchInput.addEventListener('blur', function () {
            setTimeout(() => {
                searchSuggestions.style.opacity = '0';
                searchSuggestions.style.transform = 'translateY(-10px)';
                searchSuggestions.style.pointerEvents = 'none';
            }, 200);
        });

        // Search when pressing Enter
        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }

    // Suggestion click
    suggestionItems.forEach(item => {
        item.addEventListener('click', function () {
            searchInput.value = this.textContent;
            playSound('suggestion-click', 0.3);
            searchInput.focus();
            performSearch(this.textContent);
        });
    });

    // ==================== NAVBAR SCROLL EFFECT ====================
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', function () {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scroll down
                navbar.style.transform = 'translateX(-50%) translateY(-100px)';
                navbar.style.opacity = '0';
            } else {
                // Scroll up
                navbar.style.transform = 'translateX(-50%) translateY(20px)';
                navbar.style.opacity = '1';
            }

            lastScrollTop = scrollTop;
        });
    }

    // ==================== SOUND EFFECTS SYSTEM ====================
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    function playSound(type, volume) {
        if (!soundEnabled) return;

        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }

        let frequency = 600;
        let waveType = 'sine';
        let duration = 0.1;

        // Sound presets
        const sounds = {
            'logo-click': { frequency: 800, waveType: 'sine', duration: 0.15 },
            'logo-hover': { frequency: 750, waveType: 'sine', duration: 0.08 },
            'click': { frequency: 600, waveType: 'sine', duration: 0.1 },
            'hover': { frequency: 700, waveType: 'sine', duration: 0.05 },
            'ai-click': { frequency: 1000, waveType: 'sawtooth', duration: 0.2 },
            'ai-hover': { frequency: 900, waveType: 'sawtooth', duration: 0.1 },
            'account-click': { frequency: 700, waveType: 'triangle', duration: 0.12 },
            'bell-click': { frequency: 1200, waveType: 'square', duration: 0.15 },
            'search-focus': { frequency: 800, waveType: 'sine', duration: 0.08 },
            'suggestion-click': { frequency: 650, waveType: 'sine', duration: 0.09 },
            'mark-read': { frequency: 500, waveType: 'sine', duration: 0.07 },
            'toggle': { frequency: soundEnabled ? 400 : 300, waveType: 'sine', duration: 0.1 }
        };

        if (sounds[type]) {
            ({ frequency, waveType, duration } = sounds[type]);
        }

        createSound(frequency, waveType, duration, volume);
    }

    function createSound(frequency, waveType, duration, volume) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = waveType;

        gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    }

    // ==================== HELPER FUNCTIONS ====================
    function createRipple(element, event, className) {
        const ripple = document.createElement('div');
        ripple.className = className;

        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
            z-index: 1;
        `;

        element.appendChild(ripple);

        setTimeout(() => {
            if (ripple.parentNode === element) {
                element.removeChild(ripple);
            }
        }, 600);
    }

    function createLogoSparkle(element) {
        for (let i = 0; i < 3; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'logo-sparkle sparkle-temp';

            const rect = element.getBoundingClientRect();
            const x = Math.random() * (rect.width - 12) + 6;
            const y = Math.random() * (rect.height - 12) + 6;

            sparkle.style.cssText = `
                position: absolute;
                width: 6px;
                height: 6px;
                background: ${i === 0 ? 'linear-gradient(45deg, #ff6b9d, #ffa726)' :
                    i === 1 ? 'linear-gradient(45deg, #00d4ff, #00ff9d)' :
                        'linear-gradient(45deg, #8a2be2, #a855f7)'};
                border-radius: 50%;
                filter: blur(1px);
                animation: temp-sparkle 1s ease-out;
                z-index: 3;
                left: ${x}px;
                top: ${y}px;
            `;

            element.appendChild(sparkle);

            setTimeout(() => {
                if (sparkle.parentNode === element) {
                    element.removeChild(sparkle);
                }
            }, 1000);
        }
    }

    function performSearch(query) {
        if (query.trim()) {
            console.log('Searching for:', query);
            playSound('suggestion-click', 0.3);
            // Implement search functionality here
            // window.location.href = `/search?q=${encodeURIComponent(query)}`;
        }
    }

    // ==================== BACKGROUND PARTICLES ====================
    function initBackgroundParticles() {
        const particlesContainer = document.querySelector('.background-particles');
        if (!particlesContainer) return;

        const particleCount = 8; // Already have 8 in HTML

        for (let i = 0; i < particleCount; i++) {
            if (i < 8) continue; // Skip first 8 that are already in HTML

            const particle = document.createElement('div');
            particle.className = 'bg-particle';

            const size = Math.random() * 100 + 50;
            const colors = [
                'rgba(138, 43, 226, 0.1)',
                'rgba(0, 212, 255, 0.1)',
                'rgba(255, 107, 157, 0.1)',
                'rgba(0, 255, 157, 0.1)'
            ];
            const color = colors[Math.floor(Math.random() * colors.length)];

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: radial-gradient(circle, ${color} 0%, transparent 70%);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float-particle ${Math.random() * 30 + 20}s infinite linear;
                opacity: ${Math.random() * 0.2 + 0.1};
                filter: blur(${Math.random() * 20 + 10}px);
            `;

            particlesContainer.appendChild(particle);
        }
    }

    initBackgroundParticles();

    // ==================== SAT AI CHAT ====================
    function showSatAIChat() {
        // Remove any existing chat
        const existingChat = document.querySelector('.ai-chat-interface');
        if (existingChat) {
            existingChat.remove();
        }

        const chatInterface = document.createElement('div');
        chatInterface.className = 'ai-chat-interface';
        chatInterface.innerHTML = `
            <div class="chat-header">
                <div class="chat-ai-info">
                    <div class="chat-ai-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div>
                        <h3>Sat AI Assistant</h3>
                        <p class="chat-status">Online • Ready to help</p>
                    </div>
                </div>
                <button class="chat-close-btn">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="chat-messages">
                <div class="message ai-message">
                    <div class="message-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="message-content">
                        <p>Hello! I'm Sat AI, your shopping assistant. How can I help you today?</p>
                        <p>I can help you with:</p>
                        <ul>
                            <li>Product recommendations</li>
                            <li>Price comparisons</li>
                            <li>Finding the best deals</li>
                            <li>Answering product questions</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div class="chat-input-container">
                <input type="text" class="chat-input" placeholder="Ask me anything...">
                <button class="chat-send-btn">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
        `;

        // Add styles
        chatInterface.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            width: 350px;
            height: 500px;
            background: rgba(30, 30, 60, 0.98);
            backdrop-filter: blur(30px);
            border-radius: 20px;
            border: 1px solid var(--glass-border);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
            z-index: 10000;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            animation: chatSlideIn 0.3s ease;
        `;

        document.body.appendChild(chatInterface);

        // Add close functionality
        const closeBtn = chatInterface.querySelector('.chat-close-btn');
        closeBtn.addEventListener('click', () => {
            chatInterface.style.animation = 'chatSlideOut 0.3s ease';
            setTimeout(() => chatInterface.remove(), 300);
        });

        // Chat input functionality
        const chatInput = chatInterface.querySelector('.chat-input');
        const sendBtn = chatInterface.querySelector('.chat-send-btn');

        function sendMessage() {
            const message = chatInput.value.trim();
            if (message) {
                addUserMessage(chatInterface, message);
                chatInput.value = '';

                // Simulate AI response
                setTimeout(() => {
                    addAIMessage(chatInterface, getAIResponse(message));
                }, 1000);
            }
        }

        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });

        // Add CSS for chat
        addChatStyles();
    }

    function addUserMessage(chatInterface, text) {
        const chatMessages = chatInterface.querySelector('.chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${text}</p>
            </div>
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
        `;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addAIMessage(chatInterface, text) {
        const chatMessages = chatInterface.querySelector('.chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai-message';
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                ${text}
            </div>
        `;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getAIResponse(query) {
        const queryLower = query.toLowerCase();

        if (queryLower.includes('laptop') || queryLower.includes('computer')) {
            return `<p>Here are some laptop recommendations:</p>
                   <ul>
                       <li><strong>Gaming:</strong> ASUS ROG Zephyrus - $1,299</li>
                       <li><strong>Business:</strong> Dell XPS 13 - $999</li>
                       <li><strong>Budget:</strong> Acer Aspire 5 - $599</li>
                   </ul>
                   <p>Which category interests you?</p>`;
        } else if (queryLower.includes('phone') || queryLower.includes('mobile')) {
            return `<p>Top smartphone recommendations:</p>
                   <ul>
                       <li><strong>Flagship:</strong> iPhone 15 Pro - $999</li>
                       <li><strong>Android:</strong> Samsung Galaxy S24 - $899</li>
                       <li><strong>Budget:</strong> Google Pixel 7a - $499</li>
                   </ul>`;
        } else if (queryLower.includes('price') || queryLower.includes('cost')) {
            return `<p>I can help you find the best prices. Please specify which product you're looking for.</p>`;
        } else if (queryLower.includes('deal') || queryLower.includes('discount')) {
            return `<p>Current deals:</p>
                   <ul>
                       <li>📱 Smartphones: Up to 40% off</li>
                       <li>💻 Laptops: Get $200 cashback</li>
                       <li>🎧 Audio: Buy one get one free</li>
                   </ul>
                   <p>Would you like details on any specific deal?</p>`;
        } else {
            return `<p>I understand you're asking about "${query}". I can help you find products, compare prices, or answer questions. Could you be more specific about what you're looking for?</p>`;
        }
    }

    function addChatStyles() {
        if (!document.getElementById('chat-styles')) {
            const style = document.createElement('style');
            style.id = 'chat-styles';
            style.textContent = `
                @keyframes chatSlideIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                
                @keyframes chatSlideOut {
                    from {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                    to {
                        opacity: 0;
                        transform: translateY(20px) scale(0.95);
                    }
                }
                
                @keyframes ripple-animation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                
                @keyframes temp-sparkle {
                    0% { transform: scale(0) rotate(0deg); opacity: 0; }
                    50% { transform: scale(1) rotate(180deg); opacity: 1; }
                    100% { transform: scale(0) rotate(360deg); opacity: 0; }
                }
                
                .chat-header {
                    padding: 20px;
                    background: linear-gradient(135deg, 
                        rgba(138, 43, 226, 0.3),
                        rgba(0, 212, 255, 0.3));
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                }
                
                .chat-ai-info {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }
                
                .chat-ai-avatar {
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(45deg, var(--primary), var(--secondary));
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .chat-ai-avatar i {
                    color: white;
                    font-size: 20px;
                }
                
                .chat-ai-info h3 {
                    font-size: 18px;
                    font-weight: 600;
                    background: linear-gradient(45deg, var(--secondary), var(--primary-light));
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                
                .chat-status {
                    font-size: 12px;
                    opacity: 0.8;
                }
                
                .chat-close-btn {
                    background: transparent;
                    border: none;
                    color: var(--text);
                    font-size: 20px;
                    cursor: pointer;
                    opacity: 0.7;
                    transition: all 0.3s ease;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .chat-close-btn:hover {
                    opacity: 1;
                    background: rgba(255, 255, 255, 0.1);
                }
                
                .chat-messages {
                    flex: 1;
                    padding: 20px;
                    overflow-y: auto;
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }
                
                .message {
                    display: flex;
                    gap: 10px;
                    max-width: 85%;
                    animation: messageSlideIn 0.3s ease;
                }
                
                @keyframes messageSlideIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .ai-message {
                    align-self: flex-start;
                }
                
                .user-message {
                    align-self: flex-end;
                    flex-direction: row-reverse;
                }
                
                .message-avatar {
                    width: 35px;
                    height: 35px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                
                .ai-message .message-avatar {
                    background: linear-gradient(45deg, var(--primary), var(--secondary));
                }
                
                .user-message .message-avatar {
                    background: linear-gradient(45deg, var(--accent), var(--warning));
                }
                
                .message-avatar i {
                    color: white;
                    font-size: 16px;
                }
                
                .message-content {
                    padding: 15px;
                    border-radius: 15px;
                    line-height: 1.5;
                }
                
                .ai-message .message-content {
                    background: rgba(138, 43, 226, 0.15);
                    border-bottom-left-radius: 5px;
                }
                
                .user-message .message-content {
                    background: rgba(0, 212, 255, 0.15);
                    border-bottom-right-radius: 5px;
                }
                
                .message-content p {
                    margin-bottom: 10px;
                }
                
                .message-content ul {
                    margin: 10px 0 10px 20px;
                    list-style: disc;
                }
                
                .message-content li {
                    margin-bottom: 5px;
                    font-size: 14px;
                }
                
                .chat-input-container {
                    padding: 20px;
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    display: flex;
                    gap: 10px;
                }
                
                .chat-input {
                    flex: 1;
                    padding: 15px 20px;
                    background: rgba(255, 255, 255, 0.08);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    border-radius: 25px;
                    color: var(--text);
                    font-size: 14px;
                }
                
                .chat-input:focus {
                    outline: none;
                    border-color: var(--primary-light);
                    background: rgba(255, 255, 255, 0.12);
                }
                
                .chat-send-btn {
                    width: 50px;
                    height: 50px;
                    background: linear-gradient(135deg, var(--primary), var(--primary-light));
                    border: none;
                    border-radius: 50%;
                    color: white;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .chat-send-btn:hover {
                    transform: scale(1.1);
                    box-shadow: 0 5px 20px rgba(138, 43, 226, 0.5);
                }
                
                /* Mobile responsive chat */
                @media (max-width: 768px) {
                    .ai-chat-interface {
                        width: calc(100% - 40px) !important;
                        right: 20px !important;
                        bottom: 80px !important;
                        height: 400px !important;
                    }
                }
                
                @media (max-width: 480px) {
                    .ai-chat-interface {
                        width: calc(100% - 20px) !important;
                        right: 10px !important;
                        bottom: 70px !important;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Initialize sound on first user interaction
    document.addEventListener('click', function initSound() {
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }
        document.removeEventListener('click', initSound);
    }, { once: true });
});