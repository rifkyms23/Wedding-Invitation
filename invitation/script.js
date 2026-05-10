document.addEventListener('DOMContentLoaded', () => {
    // 1. Parse URL Parameter for Guest Name
    const urlParams = new URLSearchParams(window.location.search);
    const guestNameParam = urlParams.get('to');
    const guestNameEl = document.getElementById('guest-name');
    
    if (guestNameParam) {
        // Replace dashes or underscores with spaces, and capitalize words
        const formattedName = guestNameParam
            .replace(/[-_]/g, ' ')
            .replace(/\b\w/g, l => l.toUpperCase());
        guestNameEl.textContent = formattedName;
    }

    // 2. Loading Screen Logic
    const loadingScreen = document.getElementById('loading-screen');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800);
        }, 1000); // Minimum 1s display for aesthetic
    });

    // 3. Open Invitation Logic
    const openBtn = document.getElementById('open-btn');
    const coverScreen = document.getElementById('cover-screen');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    
    let isPlaying = false;

    openBtn.addEventListener('click', () => {
        coverScreen.classList.add('opened');
        mainContent.classList.remove('hidden');
        
        // Remove cover from DOM after animation to prevent scrolling issues
        setTimeout(() => {
            coverScreen.style.display = 'none';
            // Start observing scroll elements once main content is visible
            observeElements();
        }, 1000);

        // Start music
        bgMusic.play().then(() => {
            isPlaying = true;
            musicToggle.classList.add('playing');
        }).catch(err => {
            console.log("Audio autoplay was prevented by browser.");
        });
    });

    // 4. Music Player Toggle
    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.classList.remove('playing');
        } else {
            bgMusic.play();
            musicToggle.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });

    // 5. Dark Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });

    // 6. Countdown Timer
    // Set wedding date: October 24, 2026 09:00:00
    const countDownDate = new Date("Oct 24, 2026 09:00:00").getTime();

    const updateCountdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if (distance < 0) {
            clearInterval(updateCountdown);
            document.getElementById("countdown").innerHTML = "<h3>Happily Ever After</h3>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("mins").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("secs").innerText = seconds.toString().padStart(2, '0');
    }, 1000);

    // 7. Scroll Reveal Animation using Intersection Observer
    function observeElements() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Run once
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });
    }

    // 8. RSVP Form Dynamic Field
    const attendanceSelect = document.getElementById('attendance');
    const guestsGroup = document.getElementById('guests-group');
    
    attendanceSelect.addEventListener('change', (e) => {
        if (e.target.value === 'yes') {
            guestsGroup.style.display = 'block';
        } else {
            guestsGroup.style.display = 'none';
        }
    });

    // Form Submissions (Mock)
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpSuccess = document.getElementById('rsvp-success');

    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = rsvpForm.querySelector('button');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        // Mock API Call
        setTimeout(() => {
            rsvpForm.style.display = 'none';
            rsvpSuccess.classList.remove('hidden');
        }, 1500);
    });

    const wishesForm = document.getElementById('wishes-form');
    const wishesList = document.querySelector('.wishes-list');

    wishesForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('wish-name').value;
        const message = document.getElementById('wish-message').value;
        
        // Add new wish to DOM
        const newWish = document.createElement('div');
        newWish.className = 'wish-card glass-panel';
        newWish.innerHTML = `
            <h5 class="wish-author">${name}</h5>
            <p class="wish-text">"${message}"</p>
            <span class="wish-time">Just now</span>
        `;
        
        wishesList.insertBefore(newWish, wishesList.firstChild);
        wishesForm.reset();
    });

    // Copy to clipboard is available globally
});

// Global function for copying text
window.copyText = function(elementId) {
    const text = document.getElementById(elementId).innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert("Account number copied to clipboard!");
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
};
