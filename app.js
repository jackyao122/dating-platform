/**
 * Loview - AI Dating Platform
 * Interactive JavaScript Application
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the app
    initApp();
});

function initApp() {
    // Create background particles
    createParticles();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize home chat
    initHomeChat();
    
    // Initialize discover page
    initDiscover();
    
    // Initialize AI chat page
    initAIChat();
    
    // Initialize messages page
    initMessages();
    
    // Initialize square page
    initSquare();
    
    // Initialize modals
    initModals();
}

// ============================================
// Background Particles
// ============================================

function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// ============================================
// Navigation
// ============================================

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetPage = item.dataset.page;
            
            // Update nav active state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Update page visibility
            pages.forEach(page => {
                if (page.id === `page-${targetPage}`) {
                    page.classList.add('active');
                } else {
                    page.classList.remove('active');
                }
            });
        });
    });
}

function navigateToPage(pageName) {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    
    navItems.forEach(nav => {
        if (nav.dataset.page === pageName) {
            nav.classList.add('active');
        } else {
            nav.classList.remove('active');
        }
    });
    
    pages.forEach(page => {
        if (page.id === `page-${pageName}`) {
            page.classList.add('active');
        } else {
            page.classList.remove('active');
        }
    });
}

// ============================================
// Home Chat (AI分身对话)
// ============================================

function initHomeChat() {
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const messagesContainer = document.getElementById('chat-messages');
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');
    
    // Send message on button click
    sendBtn.addEventListener('click', () => sendHomeMessage());
    
    // Send message on Enter key
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendHomeMessage();
        }
    });
    
    // Quick action buttons
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const message = btn.dataset.message;
            chatInput.value = message;
            sendHomeMessage();
        });
    });
    
    function sendHomeMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        addMessage(messagesContainer, message, 'user');
        chatInput.value = '';
        
        // Show typing indicator
        const typingDiv = showTypingIndicator(messagesContainer);
        
        // Simulate AI response
        setTimeout(() => {
            typingDiv.remove();
            const response = getAIResponse(message);
            addMessage(messagesContainer, response, 'ai');
        }, 1500);
    }
    
    function getAIResponse(message) {
        // Simple response logic based on keywords
        if (message.includes('心情') || message.includes('累') || message.includes('聊聊')) {
            return '我能感受到你想分享一些心事。最近是工作压力大，还是有什么其他的烦恼呢？不管是什么，我都在这里听你说 ❤️';
        } else if (message.includes('推荐') || message.includes('合适的人') || message.includes('看看')) {
            return '好的～根据我对你的了解，我发现了几个可能和你很合拍的人。要不要去"发现"页面看看他们？我已经分析了你们的契合度 ✨';
        } else if (message.includes('了解自己') || message.includes('探索')) {
            return '这是个很棒的想法！了解自己是找到合适的人的第一步。我注意到你最近对文艺电影和深度对话比较感兴趣。你觉得这些能代表你吗？';
        } else if (message.includes('你好') || message.includes('嗨')) {
            return '嗨～很高兴见到你！我是你的AI分身，会慢慢了解你，帮你找到那个对的人。有什么想聊的吗？';
        } else {
            const responses = [
                '嗯嗯，我明白了。能再多说一些吗？我想更了解你的想法～',
                '这很有意思！我记下了。这些细节能帮我更好地了解你 📝',
                '谢谢你的分享！每次聊天我都对你了解更多一点。对了，最近有没有想认识新朋友的想法？',
                '我理解～生活有时候就是这样。需要我帮你找找能聊得来的人吗？'
            ];
            return responses[Math.floor(Math.random() * responses.length)];
        }
    }
}

// ============================================
// Discover Page
// ============================================

function initDiscover() {
    const chatAIBtns = document.querySelectorAll('.chat-ai-btn');
    const refreshBtn = document.querySelector('.refresh-btn');
    
    chatAIBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const userId = btn.dataset.user;
            openAIChat(userId);
        });
    });
    
    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            // Add rotation animation
            refreshBtn.style.transform = 'rotate(360deg)';
            refreshBtn.style.transition = 'transform 0.5s ease';
            
            setTimeout(() => {
                refreshBtn.style.transform = '';
                // Could add logic to refresh match cards here
            }, 500);
        });
    }
}

function openAIChat(userId) {
    // Update AI chat page with user info
    const userData = getUserData(userId);
    
    document.getElementById('target-avatar-text').textContent = userData.name.charAt(0);
    document.getElementById('target-name').textContent = userData.name + '的AI分身';
    
    // Clear previous messages and add initial
    const messagesContainer = document.getElementById('ai-chat-messages');
    messagesContainer.innerHTML = `
        <div class="chat-notice">
            <div class="notice-icon">ℹ️</div>
            <p>你正在和<strong>${userData.name}的AI分身</strong>聊天。AI会根据${userData.name}的资料和偏好回答，但有些问题可能需要问真人哦~</p>
        </div>
        
        <div class="message ai-message">
            <div class="message-avatar">
                <div class="mini-user-avatar">${userData.name.charAt(0)}</div>
            </div>
            <div class="message-content">
                <p>嗨！我是${userData.name}的AI分身 👋</p>
                <p>${userData.name}平时比较忙，让我先和你聊聊。你想了解${userData.gender === 'male' ? '他' : '她'}什么呢？</p>
            </div>
        </div>
    `;
    
    // Navigate to AI chat page
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById('page-ai-chat').classList.add('active');
    
    // Update nav (none selected since it's a sub-page)
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
}

function getUserData(userId) {
    const users = {
        xiaoming: { name: '小明', gender: 'male', interests: ['旅行', '摄影', '咖啡'] },
        xiaoli: { name: '小丽', gender: 'female', interests: ['电影', '设计', '猫咪'] },
        xiaohua: { name: '小华', gender: 'male', interests: ['科技', '游戏', '健身'] }
    };
    return users[userId] || { name: '用户', gender: 'male', interests: [] };
}

// ============================================
// AI Chat Page
// ============================================

function initAIChat() {
    const backBtn = document.getElementById('back-to-discover');
    const requestRealBtn = document.getElementById('request-real');
    const chatInput = document.getElementById('ai-chat-input');
    const sendBtn = document.getElementById('ai-send-btn');
    const suggestBtns = document.querySelectorAll('.suggest-btn');
    const messagesContainer = document.getElementById('ai-chat-messages');
    
    // Back button
    backBtn.addEventListener('click', () => {
        navigateToPage('discover');
    });
    
    // Request real person
    requestRealBtn.addEventListener('click', () => {
        openModal('request-modal');
    });
    
    // Send message
    sendBtn.addEventListener('click', () => sendAIChatMessage());
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendAIChatMessage();
    });
    
    // Suggested questions
    suggestBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            chatInput.value = btn.dataset.question;
            sendAIChatMessage();
        });
    });
    
    function sendAIChatMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        addMessage(messagesContainer, message, 'user');
        chatInput.value = '';
        
        const typingDiv = showTypingIndicator(messagesContainer);
        
        setTimeout(() => {
            typingDiv.remove();
            const response = getTargetAIResponse(message);
            addTargetAIMessage(messagesContainer, response);
        }, 1200);
    }
    
    function getTargetAIResponse(message) {
        if (message.includes('喜欢做什么') || message.includes('爱好')) {
            return '据我所知，他平时很喜欢摄影和旅行。周末经常会去探索新的咖啡店，拍一些城市风光。对了，他最近迷上了胶片摄影 📷';
        } else if (message.includes('周末') || message.includes('休息')) {
            return '他理想的周末是睡到自然醒，然后去一家安静的咖啡店看看书或者修图。如果天气好，可能会出去拍照。他说过喜欢慢节奏的生活～';
        } else if (message.includes('感情') || message.includes('期待') || message.includes('恋爱')) {
            return '嗯...这个问题我不太确定能完全代表他回答。但我知道他希望找到一个能聊得来的人，比起外在条件更看重精神契合。具体的你可能需要问问他本人哦～';
        } else if (message.includes('工作')) {
            return '他是一名产品经理，在一家互联网公司工作。虽然工作挺忙的，但他说很喜欢思考用户需求和产品设计。也许这就是为什么他能理解人吧~';
        } else {
            const responses = [
                '让我想想...这个我可能了解得不太全面，你可以直接问问他本人！我觉得你们应该有很多共同话题可以聊～',
                '这是个好问题！他没有具体跟我说过这个，不过我感觉他是一个很真诚的人。要不要发个请求和他直接聊聊？',
                '嗯，据我对他的了解，他应该会很乐意聊这个话题的。你可以点击上面的"请求真人对话"直接问他哦~'
            ];
            return responses[Math.floor(Math.random() * responses.length)];
        }
    }
    
    function addTargetAIMessage(container, text) {
        const userName = document.getElementById('target-name').textContent.replace('的AI分身', '');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai-message';
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <div class="mini-user-avatar">${userName.charAt(0)}</div>
            </div>
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;
    }
}

// ============================================
// Messages Page
// ============================================

function initMessages() {
    const tabBtns = document.querySelectorAll('.message-tabs .tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const conversationItems = document.querySelectorAll('.conversation-item');
    const notifAction = document.querySelector('.notif-action');
    
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            tabContents.forEach(content => {
                if (content.id === `tab-${targetTab}`) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });
    
    // Conversation item click
    conversationItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove unread state
            item.classList.remove('unread');
            const badge = item.querySelector('.unread-badge');
            if (badge) badge.remove();
            
            // Could navigate to chat detail here
            alert('进入对话详情页（功能演示）');
        });
    });
    
    // Notification action
    if (notifAction) {
        notifAction.addEventListener('click', () => {
            // Switch to AI tab
            tabBtns.forEach(b => b.classList.remove('active'));
            document.querySelector('[data-tab="ai"]').classList.add('active');
            
            tabContents.forEach(content => {
                content.classList.toggle('active', content.id === 'tab-ai');
            });
        });
    }
    
    // Answer buttons
    const answerBtns = document.querySelectorAll('.answer-btn');
    answerBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const question = btn.closest('.question-left').querySelector('p').textContent;
            const answer = prompt(`回答问题：${question}`);
            if (answer) {
                btn.textContent = '已回答 ✓';
                btn.disabled = true;
                btn.style.background = '#10b981';
            }
        });
    });
}

// ============================================
// Square Page
// ============================================

function initSquare() {
    const topicBtns = document.querySelectorAll('.topic-btn');
    const likeBtns = document.querySelectorAll('.like-btn');
    const interestedBtns = document.querySelectorAll('.interested-btn');
    const createPostFab = document.querySelector('.create-post-fab');
    
    // Topic filter
    topicBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            topicBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Like buttons
    likeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('liked');
            const countSpan = btn.querySelector('span');
            let count = parseInt(countSpan.textContent);
            
            if (btn.classList.contains('liked')) {
                count++;
                btn.querySelector('svg').setAttribute('fill', 'currentColor');
            } else {
                count--;
                btn.querySelector('svg').setAttribute('fill', 'none');
            }
            countSpan.textContent = count;
        });
    });
    
    // Interested buttons
    interestedBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            if (btn.classList.contains('active')) {
                btn.querySelector('span').textContent = '已感兴趣';
                btn.querySelector('svg').setAttribute('fill', 'currentColor');
                btn.style.color = 'var(--accent-pink)';
            } else {
                btn.querySelector('span').textContent = '感兴趣';
                btn.querySelector('svg').setAttribute('fill', 'none');
                btn.style.color = '';
            }
        });
    });
    
    // Create post
    if (createPostFab) {
        createPostFab.addEventListener('click', () => {
            alert('发布新帖子（功能演示）');
        });
    }
}

// ============================================
// Modal Functions
// ============================================

function initModals() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        // Close on overlay click
        const overlay = modal.querySelector('.modal-overlay');
        overlay.addEventListener('click', () => closeModal(modal.id));
        
        // Close button
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => closeModal(modal.id));
        }
    });
    
    // Request modal specific
    const cancelRequest = document.getElementById('cancel-request');
    const confirmRequest = document.getElementById('confirm-request');
    
    if (cancelRequest) {
        cancelRequest.addEventListener('click', () => closeModal('request-modal'));
    }
    
    if (confirmRequest) {
        confirmRequest.addEventListener('click', () => {
            closeModal('request-modal');
            showToast('请求已发送！等待对方回复 💌');
        });
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// ============================================
// Helper Functions
// ============================================

function addMessage(container, text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type === 'user' ? 'user-message' : 'ai-message'}`;
    
    if (type === 'user') {
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${escapeHtml(text)}</p>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <div class="mini-ai-avatar"></div>
            </div>
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
    }
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
}

function showTypingIndicator(container) {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message';
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <div class="mini-ai-avatar"></div>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    container.appendChild(typingDiv);
    container.scrollTop = container.scrollHeight;
    return typingDiv;
}

function showToast(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 12px 24px;
        border-radius: 24px;
        font-size: 14px;
        z-index: 300;
        animation: fadeInUp 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Add animation keyframes if not exists
    if (!document.getElementById('toast-animation')) {
        const style = document.createElement('style');
        style.id = 'toast-animation';
        style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateX(-50%) translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Remove after delay
    setTimeout(() => {
        toast.style.animation = 'fadeInUp 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
