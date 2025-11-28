// Timeline Data
const timelineData = [
    {
        year: "1945",
        event: "Born in a small town, the eldest of five children. Life was simple but filled with love and laughter."
    },
    {
        year: "1963",
        event: "Graduated high school with honors. Dreamed of becoming a teacher, inspired by a favorite mentor."
    },
    {
        year: "1970",
        event: "Married the love of their life in a beautiful ceremony surrounded by family and friends."
    },
    {
        year: "1975",
        event: "Welcomed their first child, a moment that changed everything. Parenthood brought new purpose and joy."
    },
    {
        year: "1985",
        event: "Started a small business that would become a family legacy, teaching valuable lessons about hard work and perseverance."
    },
    {
        year: "2000",
        event: "Became a grandparent for the first time, discovering a new kind of love and the joy of passing down family traditions."
    },
    {
        year: "2015",
        event: "Celebrated 45 years of marriage, surrounded by children, grandchildren, and countless cherished memories."
    }
];

// Q&A Responses Database
const qaResponses = {
    "childhood": [
        "Growing up, we didn't have much, but we had each other. My siblings and I would play in the fields behind our house until the sun went down.",
        "I remember my mother's cooking - the smell of fresh bread baking in the oven. Those were simpler times, but they were good times.",
        "School was my escape. I loved reading and learning. My teacher, Mrs. Johnson, saw something in me and encouraged me to dream big."
    ],
    "career": [
        "I started working at 16 to help support my family. That work ethic stayed with me my whole life.",
        "My career wasn't always easy, but I learned that persistence pays off. I'm proud of what I built.",
        "The best part of my work was the people I met along the way. Those relationships meant more than any paycheck."
    ],
    "memories": [
        "The day I met my spouse - I knew instantly they were special. That moment changed my life forever.",
        "Holding my first grandchild was indescribable. All the struggles felt worth it in that moment.",
        "Family dinners on Sundays - everyone gathered around the table, sharing stories and laughter. Those are the moments I treasure most."
    ],
    "default": [
        "That's a wonderful question. Let me think about that...",
        "I remember that time fondly. It was a significant moment in my life.",
        "That brings back so many memories. Life has been quite a journey.",
        "Those were different times, but the lessons learned have stayed with me always."
    ]
};

// Initialize Timeline
function initTimeline() {
    const timelineContainer = document.getElementById('timelineEvents');
    
    timelineData.forEach((item, index) => {
        const eventDiv = document.createElement('div');
        eventDiv.className = 'timeline-event';
        
        const dot = document.createElement('div');
        dot.className = 'timeline-dot';
        
        const content = document.createElement('div');
        content.className = 'timeline-content';
        content.innerHTML = `
            <div class="timeline-year">${item.year}</div>
            <div class="timeline-text">${item.event}</div>
        `;
        
        eventDiv.appendChild(content);
        eventDiv.appendChild(dot);
        
        timelineContainer.appendChild(eventDiv);
    });
}

// Q&A Simulator Functions
function getResponse(question) {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('childhood') || lowerQuestion.includes('grew up') || lowerQuestion.includes('young')) {
        return qaResponses.childhood[Math.floor(Math.random() * qaResponses.childhood.length)];
    } else if (lowerQuestion.includes('career') || lowerQuestion.includes('work') || lowerQuestion.includes('job')) {
        return qaResponses.career[Math.floor(Math.random() * qaResponses.career.length)];
    } else if (lowerQuestion.includes('memory') || lowerQuestion.includes('favorite') || lowerQuestion.includes('remember') || lowerQuestion.includes('treasure')) {
        return qaResponses.memories[Math.floor(Math.random() * qaResponses.memories.length)];
    } else {
        return qaResponses.default[Math.floor(Math.random() * qaResponses.default.length)];
    }
}

function addMessage(text, isUser) {
    const chatContainer = document.getElementById('qaChat');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = text;
    
    messageDiv.appendChild(content);
    chatContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function sendQuestion() {
    const input = document.getElementById('qaInput');
    const question = input.value.trim();
    
    if (question === '') return;
    
    // Add user message
    addMessage(question, true);
    input.value = '';
    
    // Simulate thinking delay
    setTimeout(() => {
        const response = getResponse(question);
        addMessage(response, false);
    }, 800);
}

// Audio Player Simulation
function initAudioPlayer() {
    const playButton = document.getElementById('playAudio');
    let isPlaying = false;
    
    playButton.addEventListener('click', () => {
        if (!isPlaying) {
            isPlaying = true;
            playButton.innerHTML = '<span class="play-icon">⏸</span> Playing...';
            playButton.style.backgroundColor = 'var(--life-story-red)';
            
            // Simulate audio playback
            setTimeout(() => {
                isPlaying = false;
                playButton.innerHTML = '<span class="play-icon">▶</span> Play Sample';
                playButton.style.backgroundColor = 'var(--memory-blue)';
            }, 5000);
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Timeline
    initTimeline();
    
    // Initialize Q&A
    const sendButton = document.getElementById('sendQuestion');
    const qaInput = document.getElementById('qaInput');
    
    sendButton.addEventListener('click', sendQuestion);
    
    qaInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendQuestion();
        }
    });
    
    // Suggestion buttons
    const suggestionButtons = document.querySelectorAll('.btn-suggestion');
    suggestionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const question = button.getAttribute('data-question');
            qaInput.value = question;
            sendQuestion();
        });
    });
    
    // Initialize Audio Player
    initAudioPlayer();
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .timeline-event, .qa-container');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

