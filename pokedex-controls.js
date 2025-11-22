// Pokedex Control Functions
// This script adds functionality to the Pokedex control buttons

document.addEventListener('DOMContentLoaded', function () {
    // Get all pill buttons
    const pillButtons = document.querySelectorAll('.pill-btn');
    const blackButton = document.querySelector('.black-button-round');

    // Red Pill Button (First one) - Toggle Dark/Light Mode
    if (pillButtons[0]) {
        pillButtons[0].style.cursor = 'pointer';
        pillButtons[0].addEventListener('click', function () {
            document.body.classList.toggle('light-mode');

            // Visual feedback
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    }

    // Blue Pill Button (Second one) - Toggle Sound Effects
    if (pillButtons[1]) {
        let soundEnabled = true;
        pillButtons[1].style.cursor = 'pointer';
        pillButtons[1].addEventListener('click', function () {
            soundEnabled = !soundEnabled;

            // Visual feedback
            this.style.transform = 'scale(0.9)';
            this.style.opacity = soundEnabled ? '1' : '0.5';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    }

    // Black Round Button - Power/Reset (Refresh Page)
    if (blackButton) {
        blackButton.style.cursor = 'pointer';
        blackButton.addEventListener('click', function (e) {
            e.stopPropagation();

            // Visual feedback - pulse effect
            this.style.transform = 'scale(0.85)';
            this.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.8), inset 0 0 10px rgba(255, 255, 255, 0.5)';

            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '';
                // Refresh the page
                location.reload();
            }, 200);
        });
    }

    // Yellow Circle Button - Toggle Fullscreen
    const yellowCircle = document.querySelector('.yellow-circle');
    if (yellowCircle) {
        // Remove existing onclick attribute
        yellowCircle.removeAttribute('onclick');
        yellowCircle.style.cursor = 'pointer';

        yellowCircle.addEventListener('click', function (e) {
            e.stopPropagation();

            // Visual feedback
            this.style.transform = 'scale(0.9)';
            this.style.boxShadow = '0 0 15px rgba(250, 204, 21, 0.8), inset 0 0 8px rgba(250, 204, 21, 0.5)';

            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '';
            }, 150);

            // Toggle fullscreen
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(err => {
                    console.log('Fullscreen request failed:', err);
                });
            } else {
                document.exitFullscreen();
            }
        });
    }
    // D-Pad functionality
    const dPad = document.querySelector('.d-pad');
    if (dPad) {
        const up = dPad.querySelector('.up');
        const down = dPad.querySelector('.down');
        const left = dPad.querySelector('.left');
        const right = dPad.querySelector('.right');
        const center = dPad.querySelector('.center');

        if (up) {
            up.style.cursor = 'pointer';
            up.addEventListener('click', () => {
                window.scrollBy({ top: -100, behavior: 'smooth' });
            });
        }

        if (down) {
            down.style.cursor = 'pointer';
            down.addEventListener('click', () => {
                window.scrollBy({ top: 100, behavior: 'smooth' });
            });
        }

        if (left) {
            left.style.cursor = 'pointer';
            left.addEventListener('click', () => {
                window.history.back();
            });
        }

        if (right) {
            right.style.cursor = 'pointer';
            right.addEventListener('click', () => {
                window.history.forward();
            });
        }

        if (center) {
            center.style.cursor = 'pointer';
            center.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }
});

// Add animations
const style = document.createElement('style');
style.textContent = `    
    .pill-btn {
        transition: all 0.2s;
    }
    
    .black-button-round {
        transition: all 0.2s;
    }
`;
document.head.appendChild(style);
