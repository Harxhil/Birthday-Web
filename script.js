// 🎵 Music Toggle
const musicBtn = document.getElementById("music-toggle");
const music = document.getElementById("bg-music");

musicBtn.onclick = () => {
    if (music.paused) {
        music.play();
        musicBtn.textContent = "🔊";
        musicBtn.style.animation = "pulse 1s infinite";
    } else {
        music.pause();
        musicBtn.textContent = "🎵";
        musicBtn.style.animation = "pulse 2s infinite";
    }
};

// Smooth Scroll with animation
document.getElementById("hero-button").onclick = () => {
    const loveLetterSection = document.getElementById("love-letter");
    loveLetterSection.scrollIntoView({ behavior: "smooth", block: "center" });

    // Add a little celebration animation
    createHeartBurst();
};

// 📸 Gallery Modal with smooth transitions
const imgs = document.querySelectorAll(".gallery-img");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeModal = document.getElementById("close-modal");

imgs.forEach((img, index) => {
    // Stagger gallery image animations
    img.style.animationDelay = `${index * 0.1}s`;

    img.onclick = () => {
        modal.style.display = "flex";
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        document.body.style.overflow = "hidden"; // Prevent scrolling
    };
});

closeModal.onclick = () => {
    modal.style.display = "none";
    document.body.style.overflow = "auto"; // Re-enable scrolling
};

// Close modal on background click
modal.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
};

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// 😏 NO Button Run Away with smooth movement
const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
let noBtnClicks = 0;

noBtn.onmouseover = () => {
    noBtnClicks++;

    // Get the container dimensions
    const container = noBtn.parentElement;
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate safe positions (keep button within viewport)
    const maxX = Math.min(window.innerWidth - btnRect.width - 20, containerRect.width - btnRect.width);
    const maxY = Math.min(window.innerHeight - btnRect.height - 20, containerRect.height - btnRect.height);

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    noBtn.style.left = newX + "px";
    noBtn.style.top = newY + "px";
    noBtn.style.transition = "all 0.3s ease";

    // Make YES button bigger each time NO is avoided
    if (noBtnClicks % 3 === 0) {
        const currentScale = 1 + (noBtnClicks / 10);
        yesBtn.style.transform = `scale(${Math.min(currentScale, 1.5)})`;
    }

    // Create hearts around the NO button
    createFloatingHeart(newX, newY);
};

noBtn.onclick = (e) => {
    e.preventDefault();
    // Even if they click, move it away!
    noBtn.onmouseover();
};

// YES Button celebration
yesBtn.onclick = () => {
    // Create heart explosion
    createHeartExplosion(yesBtn);

    // Show success message
    setTimeout(() => {
        alert("Yay! 💖 I knew you'd say yes! You've made me the happiest person alive! 💕");
    }, 500);
};

// 💍 Hidden Proposal Feature
let heartClicks = 0;
const tinyHeart = document.getElementById("tiny-heart");
const proposal = document.getElementById("proposal");

tinyHeart.onclick = () => {
    heartClicks++;

    // Visual feedback
    tinyHeart.style.transform = `scale(${1 + heartClicks * 0.2}) rotate(${heartClicks * 45}deg)`;

    // Create a small heart animation
    createFloatingHeart(
        tinyHeart.getBoundingClientRect().left,
        tinyHeart.getBoundingClientRect().top
    );

    if (heartClicks === 7) {
        proposal.style.display = "flex";
        document.body.style.overflow = "hidden";
        createHeartExplosion(proposal.querySelector('.proposal-box'));
    }
};

// Proposal button handlers
const proposalButtons = proposal.querySelectorAll('.btn');
proposalButtons.forEach(btn => {
    btn.onclick = () => {
        createMassiveHeartExplosion();
        setTimeout(() => {
            alert("💍 Forever and always, my love! 💕✨");
        }, 800);
    };
});

// 🎨 Helper Functions for Animations

// Create floating heart at position
function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '30px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = 'floatUp 2s ease-out forwards';

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
}

// Create heart burst effect
function createHeartBurst() {
    const hearts = ['❤️', '💖', '💕', '💗', '💝', '💞'];

    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = '40px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.transform = 'translate(-50%, -50%)';

            const angle = (i / 8) * Math.PI * 2;
            const distance = 100 + Math.random() * 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            heart.style.animation = `burstOut 1.5s ease-out forwards`;
            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 1500);
        }, i * 50);
    }
}

// Create heart explosion around element
function createHeartExplosion(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const hearts = ['❤️', '💖', '💕', '💗', '💝', '💞'];

    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = centerX + 'px';
            heart.style.top = centerY + 'px';
            heart.style.fontSize = (20 + Math.random() * 30) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';

            const angle = Math.random() * Math.PI * 2;
            const distance = 50 + Math.random() * 200;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            heart.animate([
                { transform: 'translate(0, 0) scale(0) rotate(0deg)', opacity: 1 },
                { transform: `translate(${tx}px, ${ty}px) scale(1.5) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
            });

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 2000);
        }, i * 30);
    }
}

// Massive heart explosion for proposal
function createMassiveHeartExplosion() {
    const hearts = ['❤️', '💖', '💕', '💗', '💝', '💞', '💘', '💓'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = '-50px';
            heart.style.fontSize = (30 + Math.random() * 50) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';

            heart.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight + 100}px) rotate(${360 + Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'ease-in'
            });

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 5000);
        }, i * 50);
    }
}

// Add CSS for custom animations
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-200px) scale(0.5);
            opacity: 0;
        }
    }
    
    @keyframes burstOut {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeUp 1s ease forwards';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Add parallax effect to floating hearts
document.addEventListener('mousemove', (e) => {
    const hearts = document.querySelectorAll('.floating-hearts .heart');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    hearts.forEach((heart, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed * 20;
        const y = (mouseY - 0.5) * speed * 20;

        heart.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Create random floating hearts occasionally
setInterval(() => {
    if (Math.random() > 0.7) {
        const x = Math.random() * window.innerWidth;
        const y = window.innerHeight + 50;
        createFloatingHeart(x, y);
    }
}, 3000);

// Smooth scroll reveal for love items
const loveItems = document.querySelectorAll('.love-item');
loveItems.forEach((item, index) => {
    setTimeout(() => {
        observer.observe(item);
    }, index * 100);
});

console.log('💖 Made with love for Gulab Jamun 💖');

yesBtn.onclick = () => {
    createHeartExplosion(yesBtn);
    // The link in the HTML will handle the redirection automatically
};

/*yes file*/
window.onload = () => {
    createHeartRain();
};

function createHeartRain() {
    const container = document.querySelector('.stars-container');
    const heartIcons = ['💖', '❤️', '💞', '✨'];

    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = heartIcons[Math.floor(Math.random() * heartIcons.length)];
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-50px';
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        heart.style.zIndex = '1000';
        heart.style.opacity = Math.random();

        const duration = Math.random() * 3 + 2;
        heart.animate([
            { transform: 'translateY(0) rotate(0deg)' },
            { transform: `translateY(110vh) rotate(${Math.random() * 360}deg)` }
        ], {
            duration: duration * 1000,
            easing: 'linear',
            iterations: Infinity,
            delay: Math.random() * 5000
        });

        document.body.appendChild(heart);
    }
}