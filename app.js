// Royal Celebration Birthday Webpage - JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 Royal Celebration initializing... 👑');
    
    // Initialize all royal features
    initRoyalPreloader();
    initCursorTrail();
    initFloatingQuotes();
    initHeroEffects();
    initEnvelopeExperience();
    initTimelineAnimations();
    initGalleryEffects();
    initPoetryGenerator();
    initCosmicMessages();
    initJewelryBoxFinale();
    initEasterEggs();
    initScrollAnimations();
    
    console.log('✨ All royal features initialized successfully! ✨');
});

// Royal Preloader
function initRoyalPreloader() {
    const preloader = document.getElementById('preloader');
    
    // Show preloader for 4 seconds
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = 'auto';
        
        // Start hero animations after preloader
        setTimeout(() => {
            startHeroAnimations();
        }, 1000);
    }, 4000);
}

// Magical Cursor Trail
function initCursorTrail() {
    const cursorTrail = document.getElementById('cursorTrail');
    const trailParticles = [];
    const hearts = ['💖', '💕', '✨', '⭐', '💝'];
    
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create trail particle
        if (Math.random() > 0.7) {
            createTrailParticle(mouseX, mouseY);
        }
    });
    
    function createTrailParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'trail-particle';
        particle.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        particle.style.left = (x - 3) + 'px';
        particle.style.top = (y - 3) + 'px';
        particle.style.fontSize = (Math.random() * 8 + 8) + 'px';
        
        cursorTrail.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
}

// Floating Love Quotes
function initFloatingQuotes() {
    const quotesContainer = document.getElementById('floatingQuotes');
    const quotes = [
        "You are my today and all of my tomorrows ✨",
        "In your eyes, I found my home 🏠💕",
        "Every love song finally made sense when I met you 🎵",
        "You are the dream I never want to wake up from 💤✨",
        "My heart knew you before my eyes ever saw you 👁️💖",
        "With you, every moment feels like magic 🪄💕",
        "You are the missing piece I never knew I was looking for 🧩💖",
        "In a sea of people, my eyes will always search for you 👀💕"
    ];
    
    let quoteIndex = 0;
    
    function showFloatingQuote() {
        const quote = document.createElement('div');
        quote.className = 'floating-quote';
        quote.textContent = quotes[quoteIndex];
        quote.style.left = (Math.random() * 60 + 20) + '%';
        quote.style.top = '100%';
        
        quotesContainer.appendChild(quote);
        
        // Move to next quote
        quoteIndex = (quoteIndex + 1) % quotes.length;
        
        // Remove quote after animation
        setTimeout(() => {
            if (quote.parentNode) {
                quote.parentNode.removeChild(quote);
            }
        }, 8000);
    }
    
    // Show first quote after preloader
    setTimeout(() => {
        showFloatingQuote();
        // Continue showing quotes every 12 seconds
        setInterval(showFloatingQuote, 12000);
    }, 6000);
}

// Hero Effects and Typing Animation
function initHeroEffects() {
    // Will be called after preloader
}

function startHeroAnimations() {
    const heroTitle = document.getElementById('heroTitle');
    const royalCrown = document.getElementById('royalCrown');
    const text = 'Happy Birthday, Vaishnavi';
    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 120);
        } else {
            // Show crown after typing completes
            setTimeout(() => {
                royalCrown.style.opacity = '1';
            }, 1000);
        }
    }

    // Start typing
    setTimeout(typeWriter, 1000);
}

// Premium Envelope Experience
function initEnvelopeExperience() {
    const waxSeal = document.getElementById('waxSeal');
    const sealCrack = document.getElementById('sealCrack');
    const luxuryEnvelope = document.getElementById('luxuryEnvelope');
    const parchmentLetter = document.getElementById('parchmentLetter');
    const rosePetalShower = document.getElementById('rosePetalShower');
    const goldenSparkles = document.getElementById('goldenSparkles');
    const heartBurst = document.getElementById('heartBurst');
    const prevButton = document.getElementById('prevLetter');
    const nextButton = document.getElementById('nextLetter');
    const letterBody = document.getElementById('letterBody');
    const letterCounter = document.getElementById('letterCounter');
    
    let currentLetterIndex = 0;
    let sealBroken = false;
    
    const letterMessages = [
        {
            content: `<p>✨ To the woman who transformed my ordinary world into an extraordinary fairy tale ✨</p>
                     <p>Every sunrise is more beautiful because I get to share it with you. Every moment becomes a treasured memory when you're by my side. You are not just my girlfriend, you are my best friend, my partner in all adventures, and the love of my entire existence.</p>
                     <p>On this special day, I want you to know that you deserve all the happiness, love, and magic this world has to offer. You bring such light and joy into my life, and I am endlessly grateful for the gift of loving you.</p>
                     <p>Happy Birthday, my beautiful Panda! 🎉✨</p>`
        },
        {
            content: `<p>Every day with you feels like a celebration, but today we celebrate YOU! 💖</p>
                     <p>You bring such warmth and light into every room you enter. Your laughter is the most beautiful melody, and your smile brightens even the gloomiest days.</p>
                     <p>You deserve all the magic in the world, my beautiful Panda! 🎉✨</p>`
        },
        {
            content: `<p>You are the poetry my heart never knew how to write 📝✨</p>
                     <p>Every moment with you feels like discovering a new verse of the most beautiful poem. You inspire me in ways I never thought possible.</p>
                     <p>Happy Birthday to my muse, my inspiration, my everything! 🌟</p>`
        },
        {
            content: `<p>In a world full of ordinary, you are my extraordinary 🌟</p>
                     <p>You have this incredible ability to make the mundane magical, to find wonder in the simplest things. Being with you is like living in a fairy tale.</p>
                     <p>Thank you for making life so wonderfully extraordinary! 💫</p>`
        }
    ];
    
    waxSeal.addEventListener('click', breakSeal);
    prevButton.addEventListener('click', () => navigateLetter(-1));
    nextButton.addEventListener('click', () => navigateLetter(1));
    
    function breakSeal() {
        if (sealBroken) return;
        
        sealBroken = true;
        
        // Show crack animation
        sealCrack.classList.remove('hidden');
        
        // Play romantic chime sound
        playRomanticChime();
        
        setTimeout(() => {
            // Hide wax seal
            waxSeal.style.opacity = '0';
            waxSeal.style.transform = 'scale(0.8)';
            
            // Open envelope
            luxuryEnvelope.classList.add('opened');
            
            // Show celebration effects
            createRosePetalShower();
            createGoldenSparkles();
            createHeartBurst();
            
            // Show letter after delay
            setTimeout(() => {
                parchmentLetter.classList.remove('hidden');
                parchmentLetter.classList.add('visible');
                updateLetterContent();
            }, 1500);
            
        }, 800);
    }
    
    function navigateLetter(direction) {
        currentLetterIndex = (currentLetterIndex + direction + letterMessages.length) % letterMessages.length;
        updateLetterContent();
    }
    
    function updateLetterContent() {
        letterBody.innerHTML = letterMessages[currentLetterIndex].content;
        letterCounter.textContent = `${currentLetterIndex + 1} of ${letterMessages.length}`;
    }
    
    function createRosePetalShower() {
        const petals = [];
        for (let i = 0; i < 25; i++) {
            const petal = document.createElement('div');
            petal.style.position = 'absolute';
            petal.style.width = '12px';
            petal.style.height = '12px';
            petal.style.background = '#F4C2C2';
            petal.style.borderRadius = '50% 0 50% 0';
            petal.style.left = (Math.random() * 200 - 100) + 'px';
            petal.style.top = '-50px';
            petal.style.opacity = '0.8';
            petal.style.animation = `petalShower 3s ease-out forwards`;
            petal.style.animationDelay = (Math.random() * 2) + 's';
            
            rosePetalShower.appendChild(petal);
            
            setTimeout(() => {
                if (petal.parentNode) petal.parentNode.removeChild(petal);
            }, 5000);
        }
    }
    
    function createGoldenSparkles() {
        const sparkles = [];
        for (let i = 0; i < 20; i++) {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'absolute';
            sparkle.style.width = '6px';
            sparkle.style.height = '6px';
            sparkle.style.background = '#D4AF37';
            sparkle.style.borderRadius = '50%';
            sparkle.style.boxShadow = '0 0 10px rgba(212, 175, 55, 0.8)';
            sparkle.style.left = (Math.random() * 300 - 150) + 'px';
            sparkle.style.top = (Math.random() * 300 - 150) + 'px';
            sparkle.style.animation = `sparkleExplode 2s ease-out forwards`;
            sparkle.style.animationDelay = (Math.random() * 1) + 's';
            
            goldenSparkles.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) sparkle.parentNode.removeChild(sparkle);
            }, 3000);
        }
    }
    
    function createHeartBurst() {
        const hearts = ['💖', '💕', '💝', '💗', '💘'];
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'absolute';
            heart.style.fontSize = '20px';
            heart.style.left = '0';
            heart.style.top = '0';
            
            const angle = (360 / 15) * i;
            const distance = 100 + Math.random() * 50;
            const x = Math.cos(angle * Math.PI / 180) * distance;
            const y = Math.sin(angle * Math.PI / 180) * distance;
            
            heart.style.animation = `heartBurstOut 2s ease-out forwards`;
            heart.style.setProperty('--end-x', x + 'px');
            heart.style.setProperty('--end-y', y + 'px');
            
            heartBurst.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) heart.parentNode.removeChild(heart);
            }, 2500);
        }
    }
    
    function playRomanticChime() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const notes = [
                { freq: 523.25, duration: 0.3 }, // C5
                { freq: 659.25, duration: 0.3 }, // E5
                { freq: 783.99, duration: 0.6 }  // G5
            ];
            
            let currentTime = audioContext.currentTime;
            
            notes.forEach(note => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(note.freq, currentTime);
                oscillator.type = 'triangle';
                
                gainNode.gain.setValueAtTime(0, currentTime);
                gainNode.gain.linearRampToValueAtTime(0.1, currentTime + 0.05);
                gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + note.duration);
                
                oscillator.start(currentTime);
                oscillator.stop(currentTime + note.duration);
                
                currentTime += note.duration * 0.7;
            });
        } catch (error) {
            console.log('Audio context not available:', error);
        }
    }
}

// Timeline Animations
function initTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = (index * 0.3) + 's';
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.2 });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

// Gallery Effects
function initGalleryEffects() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        // Intersection observer for reveal animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(item);
        
        // Hover effects
        const frame = item.querySelector('.golden-frame');
        const sparkleTrail = item.querySelector('.sparkle-trail');
        
        frame.addEventListener('mouseenter', () => {
            createSparkleTrail(sparkleTrail);
        });
        
        frame.addEventListener('click', () => {
            createPhotoAppreciationEffect(frame);
        });
    });
    
    function createSparkleTrail(container) {
        for (let i = 0; i < 10; i++) {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'absolute';
            sparkle.style.width = '4px';
            sparkle.style.height = '4px';
            sparkle.style.background = '#D4AF37';
            sparkle.style.borderRadius = '50%';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animation = 'sparkleTrailFade 1s ease-out forwards';
            sparkle.style.animationDelay = (Math.random() * 0.5) + 's';
            sparkle.style.boxShadow = '0 0 8px rgba(212, 175, 55, 0.8)';
            
            container.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) sparkle.parentNode.removeChild(sparkle);
            }, 1500);
        }
    }
    
    function createPhotoAppreciationEffect(frame) {
        const hearts = ['💖', '✨', '💕'];
        for (let i = 0; i < 5; i++) {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'absolute';
            heart.style.fontSize = '16px';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.pointerEvents = 'none';
            heart.style.animation = 'heartAppreciation 2s ease-out forwards';
            heart.style.zIndex = '10';
            
            frame.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) heart.parentNode.removeChild(heart);
            }, 2000);
        }
    }
}

// Poetry Generator
function initPoetryGenerator() {
    const poetryBtn = document.getElementById('poetryBtn');
    const poetryLoading = document.getElementById('poetryLoading');
    const poetryContent = document.getElementById('poetryContent');
    const goldenPen = document.getElementById('goldenPen');
    const inkDrops = document.getElementById('inkDrops');
    const poemTitle = document.getElementById('poemTitle');
    const poemVerses = document.getElementById('poemVerses');
    
    let poemGenerated = false;
    
    const poemVariations = [
        {
            title: "For My Beloved Vaishnavi",
            verses: [
                [
                    "In gardens where the roses bloom so bright,",
                    "There walks a queen of beauty and of light,",
                    "Vaishnavi, my heart's eternal song,",
                    "With you is where my soul belongs."
                ],
                [
                    "Like precious pearls that grace the ocean floor,",
                    "Your laughter opens heaven's golden door,",
                    "My panda sweet, my treasure dear,",
                    "Forever shall I hold you near."
                ],
                [
                    "This birthday marks another year of grace,",
                    "Another year to love your radiant face,",
                    "So dance, my queen, let joy unfold,",
                    "Our love story worth more than gold."
                ]
            ]
        },
        {
            title: "A Birthday Sonnet for Vaishnavi",
            verses: [
                [
                    "Upon this day when stars aligned above,",
                    "To bring into this world my dearest love,",
                    "The universe conspired to make you whole,",
                    "A perfect match for my devoted soul."
                ],
                [
                    "Your eyes hold galaxies of dreams so bright,",
                    "Your smile can turn the darkness into light,",
                    "Sweet Panda, you're my morning and my night,",
                    "My compass true, my beacon burning bright."
                ],
                [
                    "So on this birthday, let the heavens sing,",
                    "Of all the joy and wonder that you bring,",
                    "Happy Birthday, love, my heart's delight,",
                    "You make my every day feel infinite."
                ]
            ]
        }
    ];
    
    poetryBtn.addEventListener('click', generatePoetry);
    
    function generatePoetry() {
        if (poemGenerated) return;
        
        // Hide button and show loading
        poetryBtn.style.display = 'none';
        poetryLoading.classList.remove('hidden');
        
        // Animate golden pen
        goldenPen.style.animation = 'penWriteFast 0.5s ease-in-out infinite';
        
        // Create ink drops
        createInkDrops();
        
        // Generate poem after delay
        setTimeout(() => {
            const selectedPoem = poemVariations[Math.floor(Math.random() * poemVariations.length)];
            
            poetryLoading.classList.add('hidden');
            poetryContent.classList.remove('hidden');
            
            poemTitle.textContent = selectedPoem.title;
            
            // Build verses HTML
            let versesHTML = '';
            selectedPoem.verses.forEach(verse => {
                versesHTML += '<div class="poem-verse">';
                verse.forEach(line => {
                    versesHTML += `<div class="poem-line">${line}</div>`;
                });
                versesHTML += '</div>';
            });
            
            poemVerses.innerHTML = versesHTML;
            
            // Animate poem appearance
            poetryContent.style.opacity = '0';
            poetryContent.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                poetryContent.style.transition = 'all 1s ease-out';
                poetryContent.style.opacity = '1';
                poetryContent.style.transform = 'translateY(0)';
            }, 100);
            
            poemGenerated = true;
            
        }, 3000);
    }
    
    function createInkDrops() {
        setInterval(() => {
            const drop = document.createElement('div');
            drop.className = 'ink-drop';
            inkDrops.appendChild(drop);
            
            setTimeout(() => {
                if (drop.parentNode) drop.parentNode.removeChild(drop);
            }, 1000);
        }, 200);
        
        setTimeout(() => {
            inkDrops.innerHTML = '';
        }, 3000);
    }
}

// Cosmic Messages
function initCosmicMessages() {
    const cosmicBtn = document.getElementById('cosmicBtn');
    const starMessage = document.getElementById('starMessage');
    const messageText = document.getElementById('messageText');
    
    const cosmicMessages = [
        "The stars whisper your name across the galaxies, celebrating the day you graced this universe with your presence ✨🌟",
        "From distant nebulae to shining constellations, all of space rejoices in your birthday, dear Vaishnavi 🌌💫",
        "The cosmos aligned perfectly the day you were born, creating the most beautiful star in my universe 🌟💖"
    ];
    
    cosmicBtn.addEventListener('click', () => {
        const randomMessage = cosmicMessages[Math.floor(Math.random() * cosmicMessages.length)];
        messageText.textContent = randomMessage;
        
        cosmicBtn.style.display = 'none';
        starMessage.classList.remove('hidden');
    });
}

// Jewelry Box Finale
function initJewelryBoxFinale() {
    const jewelryBox = document.getElementById('jewelryBox');
    const musicBoxDancer = document.getElementById('musicBoxDancer');
    
    let finaleActivated = false;
    
    jewelryBox.addEventListener('click', activateFinale);
    
    function activateFinale() {
        if (finaleActivated) return;
        
        finaleActivated = true;
        
        // Open jewelry box
        jewelryBox.classList.add('opened');
        
        // Show music box dancer
        setTimeout(() => {
            musicBoxDancer.classList.remove('hidden');
        }, 800);
        
        // Start all celebration effects
        setTimeout(() => {
            createGoldenConfetti();
            createFloatingBalloons();
            createFireworks();
            createLoveMessages();
            createHeartRain();
            createFairyDust();
            playBirthdayMelody();
        }, 1200);
    }
    
    function createGoldenConfetti() {
        const container = document.getElementById('goldenConfettiContainer');
        const colors = ['#D4AF37', '#F7E7CE', '#E8B4B8', '#FAF9F6'];
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
            confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
            confetti.style.animationDelay = Math.random() * 3 + 's';
            
            container.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) confetti.parentNode.removeChild(confetti);
            }, 6000);
        }
        
        setTimeout(() => container.innerHTML = '', 10000);
    }
    
    function createFloatingBalloons() {
        const container = document.getElementById('floatingBalloonsContainer');
        const balloonColors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'];
        
        for (let i = 0; i < 20; i++) {
            const balloon = document.createElement('div');
            balloon.style.position = 'absolute';
            balloon.style.width = '40px';
            balloon.style.height = '60px';
            balloon.style.backgroundColor = balloonColors[Math.floor(Math.random() * balloonColors.length)];
            balloon.style.borderRadius = '50% 50% 50% 50% / 60% 60% 40% 40%';
            balloon.style.bottom = '-100px';
            balloon.style.left = Math.random() * 100 + '%';
            balloon.style.animation = `balloonFloat ${Math.random() * 4 + 6}s ease-out forwards`;
            balloon.style.animationDelay = Math.random() * 2 + 's';
            
            // Add balloon string
            const string = document.createElement('div');
            string.style.position = 'absolute';
            string.style.bottom = '-20px';
            string.style.left = '50%';
            string.style.width = '2px';
            string.style.height = '20px';
            string.style.backgroundColor = '#333';
            string.style.transform = 'translateX(-50%)';
            balloon.appendChild(string);
            
            container.appendChild(balloon);
            
            setTimeout(() => {
                if (balloon.parentNode) balloon.parentNode.removeChild(balloon);
            }, 8000);
        }
        
        setTimeout(() => container.innerHTML = '', 12000);
    }
    
    function createFireworks() {
        const container = document.getElementById('fireworksContainer');
        
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const firework = document.createElement('div');
                firework.style.position = 'absolute';
                firework.style.left = Math.random() * 80 + 10 + '%';
                firework.style.top = Math.random() * 60 + 20 + '%';
                firework.style.width = '4px';
                firework.style.height = '4px';
                
                // Create explosion effect
                for (let j = 0; j < 20; j++) {
                    const spark = document.createElement('div');
                    spark.style.position = 'absolute';
                    spark.style.width = '3px';
                    spark.style.height = '3px';
                    spark.style.backgroundColor = '#D4AF37';
                    spark.style.borderRadius = '50%';
                    spark.style.boxShadow = '0 0 6px rgba(212, 175, 55, 0.8)';
                    
                    const angle = (360 / 20) * j;
                    const distance = Math.random() * 100 + 50;
                    const x = Math.cos(angle * Math.PI / 180) * distance;
                    const y = Math.sin(angle * Math.PI / 180) * distance;
                    
                    spark.style.animation = 'fireworkSpark 2s ease-out forwards';
                    spark.style.setProperty('--spark-x', x + 'px');
                    spark.style.setProperty('--spark-y', y + 'px');
                    
                    firework.appendChild(spark);
                }
                
                container.appendChild(firework);
                
                setTimeout(() => {
                    if (firework.parentNode) firework.parentNode.removeChild(firework);
                }, 3000);
                
            }, i * 800);
        }
    }
    
    function createLoveMessages() {
        const container = document.getElementById('loveMessagesContainer');
        const messages = ['I LOVE YOU', 'HAPPY BIRTHDAY', 'MY QUEEN', 'FOREVER YOURS', '💖', '👑', '✨'];
        
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                const message = document.createElement('div');
                message.textContent = messages[Math.floor(Math.random() * messages.length)];
                message.style.position = 'absolute';
                message.style.left = Math.random() * 90 + 5 + '%';
                message.style.top = '100%';
                message.style.fontSize = '1.5rem';
                message.style.color = '#722F37';
                message.style.fontWeight = 'bold';
                message.style.textShadow = '2px 2px 4px rgba(0,0,0,0.3)';
                message.style.animation = 'loveMessageFloat 4s ease-out forwards';
                
                container.appendChild(message);
                
                setTimeout(() => {
                    if (message.parentNode) message.parentNode.removeChild(message);
                }, 5000);
                
            }, i * 300);
        }
    }
    
    function createHeartRain() {
        const container = document.getElementById('heartRainContainer');
        const hearts = ['💖', '💕', '💝', '💗', '💘', '💞', '💓'];
        
        for (let i = 0; i < 60; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.position = 'absolute';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.top = '-20px';
                heart.style.fontSize = Math.random() * 15 + 15 + 'px';
                heart.style.animation = `heartRain ${Math.random() * 3 + 3}s linear forwards`;
                heart.style.animationDelay = Math.random() * 2 + 's';
                
                container.appendChild(heart);
                
                setTimeout(() => {
                    if (heart.parentNode) heart.parentNode.removeChild(heart);
                }, 6000);
                
            }, i * 50);
        }
    }
    
    function createFairyDust() {
        const container = document.getElementById('fairyDustContainer');
        
        for (let i = 0; i < 40; i++) {
            const dust = document.createElement('div');
            dust.style.position = 'absolute';
            dust.style.width = '3px';
            dust.style.height = '3px';
            dust.style.backgroundColor = '#D4AF37';
            dust.style.borderRadius = '50%';
            dust.style.boxShadow = '0 0 10px rgba(212, 175, 55, 0.8)';
            dust.style.left = Math.random() * 100 + '%';
            dust.style.top = Math.random() * 100 + '%';
            dust.style.animation = 'fairyDustShimmer 3s ease-in-out infinite';
            dust.style.animationDelay = Math.random() * 3 + 's';
            
            container.appendChild(dust);
        }
        
        setTimeout(() => container.innerHTML = '', 15000);
    }
    
    function playBirthdayMelody() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Extended birthday melody
            const melody = [
                { freq: 261.63, duration: 0.4 }, // C
                { freq: 261.63, duration: 0.2 }, // C
                { freq: 293.66, duration: 0.6 }, // D
                { freq: 261.63, duration: 0.6 }, // C
                { freq: 349.23, duration: 0.6 }, // F
                { freq: 329.63, duration: 1.2 }, // E
                { freq: 261.63, duration: 0.4 }, // C
                { freq: 261.63, duration: 0.2 }, // C
                { freq: 293.66, duration: 0.6 }, // D
                { freq: 261.63, duration: 0.6 }, // C
                { freq: 392.00, duration: 0.6 }, // G
                { freq: 349.23, duration: 1.2 }, // F
                { freq: 261.63, duration: 0.4 }, // C
                { freq: 261.63, duration: 0.2 }, // C
                { freq: 523.25, duration: 0.6 }, // C5
                { freq: 440.00, duration: 0.6 }, // A
                { freq: 349.23, duration: 0.6 }, // F
                { freq: 329.63, duration: 0.6 }, // E
                { freq: 293.66, duration: 1.2 }  // D
            ];
            
            let currentTime = audioContext.currentTime + 0.1;
            
            melody.forEach(note => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(note.freq, currentTime);
                oscillator.type = 'triangle';
                
                gainNode.gain.setValueAtTime(0, currentTime);
                gainNode.gain.linearRampToValueAtTime(0.15, currentTime + 0.05);
                gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + note.duration - 0.05);
                
                oscillator.start(currentTime);
                oscillator.stop(currentTime + note.duration);
                
                currentTime += note.duration;
            });
        } catch (error) {
            console.log('Audio not supported:', error);
        }
    }
}

// Easter Eggs
function initEasterEggs() {
    const easterEggs = document.querySelectorAll('.easter-egg');
    
    easterEggs.forEach(egg => {
        egg.addEventListener('click', () => {
            const message = egg.getAttribute('data-message');
            showEasterEggMessage(message, egg);
        });
    });
    
    function showEasterEggMessage(message, element) {
        const messageDiv = document.createElement('div');
        messageDiv.style.position = 'fixed';
        messageDiv.style.background = 'rgba(250, 249, 246, 0.95)';
        messageDiv.style.border = '2px solid #E8B4B8';
        messageDiv.style.borderRadius = '15px';
        messageDiv.style.padding = '1rem';
        messageDiv.style.maxWidth = '300px';
        messageDiv.style.fontSize = '1rem';
        messageDiv.style.color = '#722F37';
        messageDiv.style.fontFamily = 'Cormorant Garamond, serif';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.zIndex = '10000';
        messageDiv.style.boxShadow = '0 10px 30px rgba(114, 47, 55, 0.3)';
        messageDiv.style.backdrop = 'blur(10px)';
        messageDiv.textContent = message;
        
        const rect = element.getBoundingClientRect();
        messageDiv.style.left = rect.left + 'px';
        messageDiv.style.top = (rect.top - 100) + 'px';
        
        document.body.appendChild(messageDiv);
        
        // Add sparkle effect to easter egg
        element.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.3), transparent)';
        element.style.animation = 'easterEggFound 1s ease-out';
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
            element.style.background = 'transparent';
            element.style.animation = '';
        }, 3000);
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const elementsToObserve = document.querySelectorAll('.timeline-item, .gallery-item, .poetry-container, .cosmic-messages');
    elementsToObserve.forEach(element => {
        observer.observe(element);
    });
}

// Additional CSS animations via JavaScript
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes petalShower {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: translateY(200px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes sparkleExplode {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(var(--end-x, 0), var(--end-y, 0)) scale(1);
            opacity: 0;
        }
    }
    
    @keyframes heartBurstOut {
        0% {
            transform: translate(0, 0) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(var(--end-x, 0), var(--end-y, 0)) scale(0.5);
            opacity: 0;
        }
    }
    
    @keyframes sparkleTrailFade {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0);
        }
    }
    
    @keyframes heartAppreciation {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-30px) scale(1.5);
        }
    }
    
    @keyframes penWriteFast {
        0%, 100% {
            transform: rotate(-15deg) translateX(0);
        }
        50% {
            transform: rotate(15deg) translateX(5px);
        }
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes balloonFloat {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes fireworkSpark {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--spark-x, 0), var(--spark-y, 0)) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes loveMessageFloat {
        0% {
            transform: translateY(0) scale(0.8);
            opacity: 0;
        }
        20% {
            opacity: 1;
            transform: translateY(-20vh) scale(1);
        }
        80% {
            opacity: 1;
            transform: translateY(-60vh) scale(1);
        }
        100% {
            transform: translateY(-80vh) scale(1.2);
            opacity: 0;
        }
    }
    
    @keyframes heartRain {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0.3;
        }
    }
    
    @keyframes fairyDustShimmer {
        0%, 100% {
            opacity: 0.3;
            transform: scale(0.5);
        }
        50% {
            opacity: 1;
            transform: scale(1.2);
        }
    }
    
    @keyframes easterEggFound {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.2);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(additionalStyles);

// Double-click effects for extra magic
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.getElementById('heroTitle');
    
    if (heroTitle) {
        heroTitle.addEventListener('dblclick', function() {
            createFloatingMagic(this);
        });
    }
    
    function createFloatingMagic(element) {
        const magicElements = ['👑', '✨', '💖', '🌟', '👸'];
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < 8; i++) {
            const magic = document.createElement('div');
            magic.textContent = magicElements[Math.floor(Math.random() * magicElements.length)];
            magic.style.position = 'fixed';
            magic.style.left = (rect.left + Math.random() * rect.width) + 'px';
            magic.style.top = rect.top + 'px';
            magic.style.fontSize = '24px';
            magic.style.pointerEvents = 'none';
            magic.style.zIndex = '9999';
            magic.style.animation = 'magicFloat 3s ease-out forwards';
            
            document.body.appendChild(magic);
            
            setTimeout(() => {
                if (magic.parentNode) {
                    magic.parentNode.removeChild(magic);
                }
            }, 3000);
        }
    }
});

// Add final magic float animation
const finalMagicStyle = document.createElement('style');
finalMagicStyle.textContent = `
    @keyframes magicFloat {
        0% {
            opacity: 1;
            transform: translateY(0) scale(0.5) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: translateY(-50px) scale(1.2) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(1.5) rotate(360deg);
        }
    }
`;
document.head.appendChild(finalMagicStyle);

console.log('🎂 Royal Celebration JavaScript loaded! Happy Birthday, Vaishnavi! 👑✨');

// Performance optimization for mobile
if (window.innerWidth < 768) {
    // Reduce particle count on mobile
    document.addEventListener('DOMContentLoaded', function() {
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            if (index > 5) {
                particle.style.display = 'none';
            }
        });
    });
}