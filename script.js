// Infinity Multiverse - Enhanced Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initThemeToggle();
    initWebsiteFilter();
    initSearch();
    initBackToTop();
    initPolicyPopup();
    initAnimations();
    initImageLoading();
    initLikeButtons();
    initAchievements();
    initEasterEggs();
    initSoundEffects();
    initVisitorCounter();
    init3DUniverse();
    initLiveCollaboration();
    initWallpaperDownload();
    initTimeline();
    initInstagramFeed();
    initPWAPrompt();
    initGravityEffects();
    initARPreview();
    
    // Set initial theme
    updateTheme();
    
    // Initialize Konami code listener
    initKonamiCode();
});

// Achievement System
const achievements = {
    'first_visit': {
        title: '🌌 Cosmic Explorer',
        message: 'First visit to the universe',
        unlocked: false,
        xp: 100,
        icon: 'fa-rocket'
    },
    'dark_matter': {
        title: '🌑 Dark Matter Dweller',
        message: 'Enabled Dark Matter theme',
        unlocked: false,
        xp: 250,
        icon: 'fa-moon'
    },
    'all_sites': {
        title: '🚀 Galaxy Navigator',
        message: 'Viewed all websites',
        unlocked: false,
        xp: 500,
        icon: 'fa-infinity'
    },
    'share': {
        title: '📡 Signal Booster',
        message: 'Shared on social media',
        unlocked: false,
        xp: 300,
        icon: 'fa-share-alt'
    },
    'ar_preview': {
        title: '👓 AR Pioneer',
        message: 'Tried AR preview on mobile',
        unlocked: false,
        xp: 400,
        icon: 'fa-vr-cardboard'
    },
    'clone_repo': {
        title: '💻 Code Quantum',
        message: 'Cloned a repository',
        unlocked: false,
        xp: 350,
        icon: 'fa-code'
    },
    'likes': {
        title: '❤️ Stellar Supporter',
        message: 'Liked 10 websites',
        unlocked: false,
        xp: 200,
        icon: 'fa-heart'
    },
    'all_achievements': {
        title: '👑 Multiverse Master',
        message: 'Unlocked all achievements',
        unlocked: false,
        xp: 1000,
        icon: 'fa-gem'
    }
};

let userXP = 350;
let visitedSites = new Set();
let likedSites = new Set();

// Mobile Menu Toggle
function initMobileMenu() {
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = menuButton.querySelector('i');
    
    menuButton.addEventListener('click', function() {
        const isOpen = mobileMenu.classList.toggle('hidden');
        menuIcon.className = isOpen ? 'fas fa-bars text-xl' : 'fas fa-times text-xl';
        
        // Toggle body scroll
        document.body.style.overflow = isOpen ? 'auto' : 'hidden';
        
        // Achievement check
        if (!isOpen) {
            checkAchievement('first_visit');
        }
    });
    
    // Close menu when clicking on links
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.className = 'fas fa-bars text-xl';
            document.body.style.overflow = 'auto';
        });
    });
}

// Enhanced Theme Toggle System with 3 themes
function initThemeToggle() {
    const themeToggleDesktop = document.getElementById('theme-toggle-desktop');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const themeIconDesktop = themeToggleDesktop.querySelector('i');
    const themeIconMobile = themeToggleMobile.querySelector('i');
    
    // Set initial theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);
    updateMetaThemeColor(savedTheme);
    
    // Theme options for desktop
    document.querySelectorAll('.theme-option').forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.dataset.theme;
            setTheme(theme);
            
            // Achievement check
            if (theme === 'dark-matter') {
                checkAchievement('dark_matter');
            }
        });
    });
    
    // Theme options for mobile
    document.querySelectorAll('.theme-option-mobile').forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.dataset.theme;
            setTheme(theme);
            
            // Achievement check
            if (theme === 'dark-matter') {
                checkAchievement('dark_matter');
            }
        });
    });
    
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        document.body.setAttribute('data-theme', theme);
        document.documentElement.classList.toggle('dark', theme !== 'light');
        
        localStorage.setItem('theme', theme);
        updateThemeIcons(theme);
        updateMetaThemeColor(theme);
        
        // Update stars based on theme
        updateStarDensity(theme);
    }
    
    function updateThemeIcons(theme) {
        const iconClass = theme === 'dark' ? 'fa-moon text-yellow-300' : 
                         theme === 'dark-matter' ? 'fa-moon text-quantum-blue' : 
                         'fa-sun text-yellow-500';
        themeIconDesktop.className = `fas ${iconClass}`;
        themeIconMobile.className = `fas ${iconClass}`;
    }
    
    function updateMetaThemeColor(theme) {
        const color = theme === 'dark' ? '#0f172a' : 
                     theme === 'dark-matter' ? '#000000' : 
                     '#f8fafc';
        document.querySelector('meta[name="theme-color"]').setAttribute('content', color);
    }
    
    function updateStarDensity(theme) {
        const stars = document.querySelector('.stars');
        if (theme === 'dark-matter') {
            stars.style.opacity = '0.8';
        } else if (theme === 'light') {
            stars.style.opacity = '0.1';
        } else {
            stars.style.opacity = '0.6';
        }
    }
}

// Website Category Filter with Gravity Effects
function initWebsiteFilter() {
    const filterButtons = document.querySelectorAll('.category-btn');
    const websiteCards = document.querySelectorAll('.website-card');
    const categoryCounts = document.querySelectorAll('.category-count');
    
    // Count websites per category
    const counts = {
        all: websiteCards.length,
        ecommerce: 0,
        portfolio: 0,
        webapp: 0,
        landing: 0
    };
    
    websiteCards.forEach(card => {
        const category = card.dataset.category;
        if (counts.hasOwnProperty(category)) {
            counts[category]++;
        }
    });
    
    // Update count display
    categoryCounts.forEach(span => {
        const category = span.parentElement.dataset.filter;
        span.textContent = counts[category] || 0;
    });
    
    // Filter functionality with gravity effects
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Gravity effect on button
            this.classList.add('animate-gravity-pull');
            setTimeout(() => {
                this.classList.remove('animate-gravity-pull');
            }, 500);
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter cards with dimension flip effect
            websiteCards.forEach((card, index) => {
                const category = card.dataset.category;
                const shouldShow = filter === 'all' || category === filter;
                
                if (shouldShow) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.classList.add('animate-dimension-flip');
                        setTimeout(() => {
                            card.classList.remove('animate-dimension-flip');
                        }, 800);
                    }, index * 100);
                } else {
                    card.style.display = 'none';
                }
                
                // Track visited sites for achievement
                if (shouldShow) {
                    visitedSites.add(card.querySelector('h3').textContent);
                    if (visitedSites.size >= 6) {
                        checkAchievement('all_sites');
                    }
                }
            });
        });
    });
}

// Enhanced Search Functionality with Particle Effects
function initSearch() {
    const searchDesktop = document.getElementById('search-desktop');
    const searchMobile = document.getElementById('search-mobile');
    const websiteCards = document.querySelectorAll('.website-card');
    
    function performSearch(query) {
        const searchTerm = query.toLowerCase().trim();
        
        websiteCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const category = card.dataset.category.toLowerCase();
            const techTags = Array.from(card.querySelectorAll('.tech-tag'))
                .map(tag => tag.textContent.toLowerCase())
                .join(' ');
            
            const match = title.includes(searchTerm) || 
                         description.includes(searchTerm) || 
                         category.includes(searchTerm) ||
                         techTags.includes(searchTerm);
            
            card.style.display = match ? 'block' : 'none';
            
            if (match && searchTerm) {
                highlightText(card, searchTerm);
                
                // Particle effect on match
                if (searchTerm.length > 2) {
                    createParticleEffect(card);
                }
            }
        });
    }
    
    // Debounce search function
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    const debouncedSearch = debounce(performSearch, 300);
    
    // Event listeners
    searchDesktop.addEventListener('input', (e) => debouncedSearch(e.target.value));
    searchMobile.addEventListener('input', (e) => debouncedSearch(e.target.value));
    
    // Keyboard shortcut
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchDesktop.focus();
        }
    });
}

// Particle Effect for Search Results
function createParticleEffect(element) {
    const rect = element.getBoundingClientRect();
    const particles = 10;
    
    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: ${i % 2 === 0 ? '#06b6d4' : '#8b5cf6'};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top}px;
        `;
        
        document.body.appendChild(particle);
        
        // Animate particle
        const angle = Math.random() * Math.PI * 2;
        const velocity = 2 + Math.random() * 3;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let x = rect.left + rect.width/2;
        let y = rect.top;
        let opacity = 1;
        
        function animate() {
            x += vx;
            y += vy;
            opacity -= 0.02;
            
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        }
        
        animate();
    }
}

// Back to Top Button with Warp Effect
function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    const warpEffect = document.getElementById('warp-effect');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });
    
    backToTop.addEventListener('click', function() {
        // Show warp effect
        warpEffect.classList.remove('hidden');
        
        // Animate warp
        setTimeout(() => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }, 500);
        
        // Hide warp effect
        setTimeout(() => {
            warpEffect.classList.add('hidden');
        }, 1500);
    });
}

// Achievements System
function initAchievements() {
    // Check for first visit achievement
    if (!localStorage.getItem('first_visit')) {
        setTimeout(() => {
            unlockAchievement('first_visit');
            localStorage.setItem('first_visit', 'true');
        }, 1000);
    }
}

function checkAchievement(achievementId) {
    if (!achievements[achievementId].unlocked) {
        unlockAchievement(achievementId);
    }
}

function unlockAchievement(achievementId) {
    const achievement = achievements[achievementId];
    achievement.unlocked = true;
    userXP += achievement.xp;
    
    // Show achievement toast
    showAchievementToast(achievement.title, achievement.message);
    
    // Update achievement UI
    updateAchievementUI(achievementId);
    
    // Check if all achievements are unlocked
    const allUnlocked = Object.values(achievements).every(a => a.unlocked);
    if (allUnlocked && !achievements.all_achievements.unlocked) {
        unlockAchievement('all_achievements');
    }
}

function showAchievementToast(title, message) {
    const toast = document.getElementById('achievement-toast');
    const messageEl = document.getElementById('achievement-message');
    
    messageEl.textContent = `${title}: ${message}`;
    
    toast.classList.remove('hidden');
    toast.classList.add('animate-achievement-pop');
    
    // Play sound if enabled
    playSound('achievement');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('animate-achievement-pop');
    }, 5000);
}

function updateAchievementUI(achievementId) {
    const achievementCards = document.querySelectorAll('.achievement-card');
    achievementCards.forEach(card => {
        const title = card.querySelector('h4').textContent;
        if (title === achievements[achievementId].title) {
            card.classList.remove('locked');
            card.classList.add('unlocked');
        }
    });
    
    // Update XP progress
    updateXPProgress();
}

function updateXPProgress() {
    const progressBar = document.querySelector('.bg-gradient-to-r');
    const xpText = document.querySelector('.text-cyan-400');
    const percentage = (userXP / 5000) * 100;
    
    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
    }
    
    if (xpText) {
        xpText.textContent = `${userXP}/5000 XP`;
    }
}

// Easter Eggs System
function initEasterEggs() {
    // Birthday detection (example: October 21)
    const today = new Date();
    if (today.getMonth() === 9 && today.getDate() === 21) {
        showEasterEgg('Happy Birthday! Special cosmic effects unlocked!');
    }
    
    // Click on specific stars
    const stars = document.querySelectorAll('.stars, .stars2, .stars3');
    stars.forEach(star => {
        star.addEventListener('click', function(e) {
            if (e.offsetX < 100 && e.offsetY < 100) {
                showEasterEgg('You found a hidden constellation!');
            }
        });
    });
}

function showEasterEgg(message) {
    const modal = document.getElementById('easter-egg-modal');
    const messageEl = document.getElementById('easter-egg-message');
    
    messageEl.textContent = message;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // Play sound
    playSound('discovery');
    
    document.getElementById('close-easter').addEventListener('click', () => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
}

// Konami Code Easter Egg
function initKonamiCode() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 
                       'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 
                       'KeyB', 'KeyA'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.code === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Konami code completed
                showEasterEgg('Secret Konami code activated! Welcome to the hidden dimension!');
                konamiIndex = 0;
                
                // Special effect
                document.body.classList.add('animate-cosmic-rift');
                setTimeout(() => {
                    document.body.classList.remove('animate-cosmic-rift');
                }, 3000);
            }
        } else {
            konamiIndex = 0;
        }
    });
}

// Sound Effects System
let soundEnabled = true;
const sounds = {};

function initSoundEffects() {
    // Preload sounds
    const soundFiles = {
        'click': 'https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3',
        'hover': 'https://assets.mixkit.co/sfx/preview/mixkit-hover-sci-fi-914.mp3',
        'achievement': 'https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3',
        'discovery': 'https://assets.mixkit.co/sfx/preview/mixkit-magic-sparkles-300.mp3',
        'warp': 'https://assets.mixkit.co/sfx/preview/mixkit-sci-fi-warp-909.mp3'
    };
    
    // Toggle sound
    const soundToggle = document.getElementById('sound-toggle');
    const soundIcon = soundToggle.querySelector('i');
    
    soundToggle.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundIcon.className = soundEnabled ? 'fas fa-volume-up text-cyan-400' : 'fas fa-volume-mute text-gray-400';
        localStorage.setItem('soundEnabled', soundEnabled);
    });
    
    // Set initial state
    soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
    soundIcon.className = soundEnabled ? 'fas fa-volume-up text-cyan-400' : 'fas fa-volume-mute text-gray-400';
}

function playSound(soundName) {
    if (!soundEnabled) return;
    
    // Create audio element dynamically
    const audio = new Audio();
    
    // Use appropriate sound based on name
    let soundUrl;
    switch(soundName) {
        case 'click':
            soundUrl = 'https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3';
            break;
        case 'hover':
            soundUrl = 'https://assets.mixkit.co/sfx/preview/mixkit-hover-sci-fi-914.mp3';
            break;
        case 'achievement':
            soundUrl = 'https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3';
            break;
        case 'discovery':
            soundUrl = 'https://assets.mixkit.co/sfx/preview/mixkit-magic-sparkles-300.mp3';
            break;
        case 'warp':
            soundUrl = 'https://assets.mixkit.co/sfx/preview/mixkit-sci-fi-warp-909.mp3';
            break;
        default:
            return;
    }
    
    audio.src = soundUrl;
    audio.volume = 0.3;
    audio.play().catch(e => console.log('Audio play failed:', e));
}

// Visitor Counter System
function initVisitorCounter() {
    const visitorCount = document.getElementById('visitor-count');
    const visitorCountMobile = document.getElementById('visitor-count-mobile');
    const heroVisitors = document.getElementById('hero-visitors');
    const visitorTotal = document.getElementById('visitor-total');
    
    // Simulate live visitor count (in real app, this would be from a server)
    let count = 42;
    let total = 1234;
    
    // Update all visitor counters
    function updateCounters() {
        count = Math.max(42, Math.floor(count + Math.random() * 3 - 1));
        total += Math.floor(Math.random() * 2);
        
        if (visitorCount) visitorCount.textContent = count;
        if (visitorCountMobile) visitorCountMobile.textContent = count;
        if (heroVisitors) heroVisitors.textContent = count;
        if (visitorTotal) visitorTotal.textContent = total.toLocaleString();
    }
    
    // Update every 10-30 seconds
    setInterval(updateCounters, 10000 + Math.random() * 20000);
    updateCounters();
}

// 3D Universe System with Three.js
function init3DUniverse() {
    const container = document.getElementById('three-container');
    if (!container) return;
    
    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
        console.warn('Three.js not loaded, skipping 3D universe');
        container.innerHTML = '<div class="text-center p-8"><p class="text-gray-400">3D universe requires Three.js. Please check your connection.</p></div>';
        return;
    }
    
    // Create scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    
    // Create camera
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    
    // Create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    
    // Create controls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    
    // Create stars
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1000;
    const starPositions = new Float32Array(starCount * 3);
    
    for (let i = 0; i < starCount * 3; i += 3) {
        starPositions[i] = (Math.random() - 0.5) * 100;
        starPositions[i + 1] = (Math.random() - 0.5) * 100;
        starPositions[i + 2] = (Math.random() - 0.5) * 100;
    }
    
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    
    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.1,
        transparent: true
    });
    
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    
    // Create planets (websites)
    const planets = [];
    const websiteCategories = {
        ecommerce: 0xff6b6b,
        portfolio: 0x4ecdc4,
        webapp: 0xffd166,
        landing: 0x06d6a0
    };
    
    // Create 24 planets in a sphere
    for (let i = 0; i < 24; i++) {
        const radius = 3 + Math.random() * 2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);
        
        const category = Object.keys(websiteCategories)[Math.floor(Math.random() * 4)];
        const color = websiteCategories[category];
        
        const geometry = new THREE.SphereGeometry(0.2 + Math.random() * 0.1, 32, 32);
        const material = new THREE.MeshPhongMaterial({
            color: color,
            shininess: 100,
            emissive: color,
            emissiveIntensity: 0.2
        });
        
        const planet = new THREE.Mesh(geometry, material);
        planet.position.set(x, y, z);
        
        // Add ring for some planets
        if (Math.random() > 0.7) {
            const ringGeometry = new THREE.RingGeometry(0.3, 0.4, 32);
            const ringMaterial = new THREE.MeshBasicMaterial({
                color: color,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.5
            });
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);
            ring.rotation.x = Math.PI / 2;
            planet.add(ring);
        }
        
        scene.add(planet);
        planets.push({
            mesh: planet,
            category: category,
            originalPosition: { x, y, z }
        });
    }
    
    // Add lighting
    const ambientLight = new THREE.AmbientLight(0x333333);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);
    
    // Add nebula effect
    const nebulaGeometry = new THREE.SphereGeometry(8, 32, 32);
    const nebulaMaterial = new THREE.MeshBasicMaterial({
        color: 0x8a2be2,
        transparent: true,
        opacity: 0.05,
        side: THREE.BackSide
    });
    const nebula = new THREE.Mesh(nebulaGeometry, nebulaMaterial);
    scene.add(nebula);
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        // Rotate stars slowly
        stars.rotation.y += 0.0005;
        
        // Rotate planets
        planets.forEach(planet => {
            planet.mesh.rotation.y += 0.01;
            
            // Gentle floating motion
            const time = Date.now() * 0.001;
            planet.mesh.position.y = planet.originalPosition.y + Math.sin(time + planet.originalPosition.x) * 0.1;
        });
        
        // Rotate nebula
        nebula.rotation.y += 0.0002;
        nebula.rotation.x += 0.0001;
        
        controls.update();
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
    
    // Control buttons
    const orbitControl = document.getElementById('orbit-control');
    const flyControl = document.getElementById('fly-control');
    const autoRotate = document.getElementById('auto-rotate');
    
    if (orbitControl) {
        orbitControl.addEventListener('click', () => {
            controls.enableRotate = true;
            controls.enableZoom = true;
            controls.enablePan = true;
            orbitControl.classList.add('active');
            flyControl.classList.remove('active');
        });
    }
    
    if (flyControl) {
        flyControl.addEventListener('click', () => {
            // Simulated fly mode (just changes controls)
            controls.enableRotate = true;
            controls.enableZoom = true;
            controls.enablePan = true;
            controls.maxDistance = 20;
            flyControl.classList.add('active');
            orbitControl.classList.remove('active');
        });
    }
    
    if (autoRotate) {
        let rotating = false;
        autoRotate.addEventListener('click', () => {
            rotating = !rotating;
            controls.autoRotate = rotating;
            autoRotate.classList.toggle('active', rotating);
        });
    }
    
    // System selection
    document.querySelectorAll('.system-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const system = this.dataset.system;
            
            // Highlight selected planets by category
            planets.forEach(planet => {
                if (system === 'all' || planet.category === system) {
                    planet.mesh.material.emissiveIntensity = 0.5;
                } else {
                    planet.mesh.material.emissiveIntensity = 0.1;
                }
            });
            
            // Update system info
            const systemInfo = document.querySelector('.text-purple-400');
            if (systemInfo) {
                systemInfo.textContent = system === 'all' ? 'All Systems' : 
                                       system.charAt(0).toUpperCase() + system.slice(1);
            }
        });
    });
}

// Live Collaboration Feature
function initLiveCollaboration() {
    const collabBtn = document.getElementById('live-collab');
    if (!collabBtn) return;
    
    collabBtn.addEventListener('click', function() {
        // Show collaboration modal
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/80 flex items-center justify-center z-[100]';
        modal.innerHTML = `
            <div class="glass-card p-8 rounded-3xl max-w-md w-full mx-4">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-2xl font-bold">Live Code Review</h3>
                    <button class="close-modal text-2xl text-gray-400 hover:text-white">&times;</button>
                </div>
                <p class="text-gray-400 mb-6">Start a live coding session with me. Share your screen and get real-time feedback.</p>
                <div class="space-y-4">
                    <button class="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl font-semibold hover:shadow-2xl hover:shadow-green-500/30 transition-all">
                        <i class="fas fa-video mr-2"></i> Start Video Call
                    </button>
                    <button class="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl font-semibold hover:shadow-2xl hover:shadow-blue-500/30 transition-all">
                        <i class="fas fa-code mr-2"></i> Share Code Editor
                    </button>
                    <button class="w-full px-4 py-3 border border-gray-700 rounded-xl font-semibold hover:bg-gray-800/50 transition-all">
                        <i class="fas fa-clock mr-2"></i> Schedule Session
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Close modal
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
            document.body.style.overflow = 'auto';
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                document.body.style.overflow = 'auto';
            }
        });
        
        // Achievement check
        checkAchievement('clone_repo');
    });
}

// Wallpaper Download Feature
function initWallpaperDownload() {
    const downloadBtn = document.getElementById('download-wallpapers');
    if (!downloadBtn) return;
    
    downloadBtn.addEventListener('click', function() {
        // Create download modal
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/80 flex items-center justify-center z-[100]';
        modal.innerHTML = `
            <div class="glass-card p-8 rounded-3xl max-w-2xl w-full mx-4">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-2xl font-bold">Cosmic Wallpaper Pack</h3>
                    <button class="close-modal text-2xl text-gray-400 hover:text-white">&times;</button>
                </div>
                <p class="text-gray-400 mb-6">Download 12 high-resolution wallpapers inspired by the Infinity Multiverse.</p>
                <div class="grid grid-cols-3 gap-4 mb-6">
                    ${Array(6).fill().map((_, i) => `
                        <div class="aspect-square rounded-xl overflow-hidden border border-gray-700">
                            <div class="w-full h-full bg-gradient-to-br from-cyan-${500 + i*100} to-purple-${500 + i*100}"></div>
                        </div>
                    `).join('')}
                </div>
                <div class="flex space-x-4">
                    <button class="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/30 transition-all" id="download-now">
                        <i class="fas fa-download mr-2"></i> Download Now
                    </button>
                    <button class="px-6 py-3 border border-gray-700 rounded-full font-semibold hover:bg-gray-800/50 transition-all">
                        Preview All
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Handle download
        modal.querySelector('#download-now').addEventListener('click', () => {
            // Simulate download
            const link = document.createElement('a');
            link.href = '#';
            link.download = 'Infinity_Multiverse_Wallpapers.zip';
            link.click();
            
            // Show success message
            alert('Download started! Check your downloads folder.');
            modal.remove();
            document.body.style.overflow = 'auto';
        });
        
        // Close modal
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
            document.body.style.overflow = 'auto';
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                document.body.style.overflow = 'auto';
            }
        });
    });
}

// Timeline Interactions
function initTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.querySelector('.timeline-year').style.transform = 'scale(1.2)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.querySelector('.timeline-year').style.transform = 'scale(1)';
        });
        
        item.addEventListener('click', () => {
            const year = item.querySelector('.timeline-year').textContent;
            const title = item.querySelector('h3').textContent;
            showEasterEgg(`Year ${year}: ${title}`);
        });
    });
}

// Instagram Feed Integration
function initInstagramFeed() {
    // This would normally fetch from Instagram API
    // For now, we'll just add hover effects
    
    const instagramPosts = document.querySelectorAll('.instagram-post');
    instagramPosts.forEach(post => {
        post.addEventListener('click', () => {
            window.open('https://instagram.com/i.shubham0210', '_blank');
        });
    });
}

// PWA Installation Prompt
function initPWAPrompt() {
    let deferredPrompt;
    const pwaPrompt = document.getElementById('pwa-prompt');
    const installBtn = document.getElementById('install-pwa');
    const closePwa = document.getElementById('close-pwa');
    const laterPwa = document.getElementById('later-pwa');
    
    if (!pwaPrompt || !installBtn) return;
    
    window.addEventListener('beforeinstallprompt', (e) => {
        // Prevent Chrome 67 and earlier from automatically showing the prompt
        e.preventDefault();
        // Stash the event so it can be triggered later
        deferredPrompt = e;
        
        // Show the install prompt
        setTimeout(() => {
            pwaPrompt.classList.remove('hidden');
        }, 3000);
    });
    
    installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        
        // Show the install prompt
        deferredPrompt.prompt();
        
        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;
        
        if (outcome === 'accepted') {
            console.log('User accepted the install prompt');
            pwaPrompt.classList.add('hidden');
        } else {
            console.log('User dismissed the install prompt');
        }
        
        // Clear the saved prompt since it can't be used again
        deferredPrompt = null;
    });
    
    if (closePwa) {
        closePwa.addEventListener('click', () => {
            pwaPrompt.classList.add('hidden');
        });
    }
    
    if (laterPwa) {
        laterPwa.addEventListener('click', () => {
            pwaPrompt.classList.add('hidden');
            // Show again in 7 days
            localStorage.setItem('pwaPromptHidden', Date.now());
        });
    }
    
    // Check if we should show the prompt
    const lastHidden = localStorage.getItem('pwaPromptHidden');
    if (lastHidden && (Date.now() - lastHidden < 7 * 24 * 60 * 60 * 1000)) {
        pwaPrompt.classList.add('hidden');
    }
}

// Gravity Hover Effects
function initGravityEffects() {
    const cards = document.querySelectorAll('.website-card, .feature-card, .service-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Calculate tilt based on mouse position
            const tiltX = ((y / rect.height) - 0.5) * 10;
            const tiltY = ((x / rect.width) - 0.5) * -10;
            
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(10px)`;
            
            // Play sound
            playSound('hover');
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// AR Preview System
function initARPreview() {
    const arBadges = document.querySelectorAll('.ar-mini-badge, .ar-badge');
    
    arBadges.forEach(badge => {
        badge.addEventListener('click', function(e) {
            e.stopPropagation();
            
            if ('xr' in navigator) {
                // Check if AR is available
                navigator.xr.isSessionSupported('immersive-ar').then((supported) => {
                    if (supported) {
                        showARInstructions();
                        checkAchievement('ar_preview');
                    } else {
                        alert('AR is not supported on your device. Try on a mobile device with AR capabilities.');
                    }
                });
            } else {
                alert('WebXR not supported. Try on a modern mobile browser.');
            }
        });
    });
}

function showARInstructions() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/80 flex items-center justify-center z-[100]';
    modal.innerHTML = `
        <div class="glass-card p-8 rounded-3xl max-w-md w-full mx-4">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-2xl font-bold">AR Preview</h3>
                <button class="close-modal text-2xl text-gray-400 hover:text-white">&times;</button>
            </div>
            <div class="text-center mb-6">
                <div class="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                    <i class="fas fa-vr-cardboard text-4xl text-white"></i>
                </div>
                <p class="text-gray-400">Point your camera at a flat surface to place the website in AR.</p>
            </div>
            <div class="space-y-4">
                <button class="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/30 transition-all">
                    <i class="fas fa-cube mr-2"></i> Launch AR View
                </button>
                <button class="w-full px-4 py-3 border border-gray-700 rounded-xl font-semibold hover:bg-gray-800/50 transition-all">
                    <i class="fas fa-question-circle mr-2"></i> View Instructions
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.remove();
        document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = 'auto';
        }
    });
}

// Initialize remaining functions from original script
function initLikeButtons() {
    document.querySelectorAll('.website-like').forEach(likeBtn => {
        likeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const icon = this.querySelector('i');
            const countSpan = this.querySelector('span');
            let count = parseInt(countSpan.textContent);
            const websiteTitle = this.closest('.website-card').querySelector('h3').textContent;
            
            if (icon.classList.contains('far')) {
                // Like
                icon.classList.remove('far');
                icon.classList.add('fas');
                countSpan.textContent = count + 1;
                this.style.animation = 'pulse 0.5s';
                likedSites.add(websiteTitle);
                
                // Achievement check
                if (likedSites.size >= 3) { // Changed to 3 for demo
                    checkAchievement('likes');
                }
            } else {
                // Unlike
                icon.classList.remove('fas');
                icon.classList.add('far');
                countSpan.textContent = count - 1;
                likedSites.delete(websiteTitle);
            }
            
            // Remove animation after it plays
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
            
            // Play sound
            playSound('click');
        });
    });
}

function initAnimations() {
    // Intersection Observer for lazy animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for custom animations
    document.querySelectorAll('.website-card, .feature-card, .service-card').forEach(card => {
        observer.observe(card);
    });
}

function initImageLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('loading' in HTMLImageElement.prototype) {
        images.forEach(img => {
            img.addEventListener('load', function() {
                this.classList.add('loaded');
            });
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Update theme function
function updateTheme() {
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    if (!savedTheme) {
        // If no saved preference, use system preference
        const theme = systemPrefersDark ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }
}

// Policy Popup (updated)
function initPolicyPopup() {
    const policyBtn = document.getElementById('policy-btn');
    const termsBtn = document.getElementById('terms-btn');
    const closeBtn = document.getElementById('close-policy');
    const popup = document.getElementById('policy-popup');
    const popupTitle = popup.querySelector('h3');
    const popupContent = popup.querySelector('.space-y-4');
    
    const policies = {
        privacy: {
            title: 'Privacy Policy',
            content: `
                <p>Your privacy is important in this vast digital universe. This policy explains how we handle your data across the Infinity Multiverse platform.</p>
                <h4 class="font-bold text-lg mt-6">Data Collection</h4>
                <p>We collect minimal data necessary to provide our services, including website analytics and contact information when you reach out.</p>
                <h4 class="font-bold text-lg mt-6">Cookies & Tracking</h4>
                <p>We use cookies to improve your browsing experience and analyze website traffic. You can control cookie settings through your browser.</p>
                <h4 class="font-bold text-lg mt-6">Third-Party Services</h4>
                <p>We may use third-party services for analytics, hosting, and communication. These services have their own privacy policies.</p>
                <h4 class="font-bold text-lg mt-6">Your Rights</h4>
                <p>You have the right to access, correct, or delete your personal data. Contact us to exercise these rights.</p>
            `
        },
        terms: {
            title: 'Terms of Service',
            content: `
                <p>By accessing and using Infinity Multiverse, you agree to these terms of service governing our digital universe.</p>
                <h4 class="font-bold text-lg mt-6">Usage Guidelines</h4>
                <p>You may browse and interact with our websites for personal or commercial purposes, subject to these terms.</p>
                <h4 class="font-bold text-lg mt-6">Intellectual Property</h4>
                <p>All website designs, code, and content are protected by copyright and other intellectual property laws.</p>
                <h4 class="font-bold text-lg mt-6">Limitations</h4>
                <p>We are not liable for any indirect damages resulting from the use of our websites or services.</p>
                <h4 class="font-bold text-lg mt-6">Changes to Terms</h4>
                <p>We may update these terms periodically. Continued use after changes constitutes acceptance.</p>
            `
        }
    };
    
    function openPopup(type) {
        popupTitle.textContent = policies[type].title;
        popupContent.innerHTML = policies[type].content;
        popup.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    policyBtn.addEventListener('click', () => openPopup('privacy'));
    termsBtn.addEventListener('click', () => openPopup('terms'));
    closeBtn.addEventListener('click', closePopup);
    popup.addEventListener('click', function(e) {
        if (e.target === popup) closePopup();
    });
    
    function closePopup() {
        popup.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// Keyboard shortcuts (enhanced)
document.addEventListener('keydown', function(e) {
    // Ctrl+K or Cmd+K for search focus
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('#search-desktop, #search-mobile');
        if (searchInput) searchInput.focus();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('[class*="modal"], #policy-popup, #easter-egg-modal');
        modals.forEach(modal => {
            if (!modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }
        });
        
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            document.body.style.overflow = 'auto';
            const menuIcon = document.querySelector('#mobile-menu-button i');
            if (menuIcon) menuIcon.className = 'fas fa-bars text-xl';
        }
    }
    
    // Theme cycling with T
    if (e.key === 't' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        const themes = ['light', 'dark', 'dark-matter'];
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const currentIndex = themes.indexOf(currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        setTheme(themes[nextIndex]);
    }
});

// Helper function for setting theme
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme !== 'light');
    
    localStorage.setItem('theme', theme);
    
    // Update theme icons
    const themeIconDesktop = document.querySelector('#theme-toggle-desktop i');
    const themeIconMobile = document.querySelector('#theme-toggle-mobile i');
    
    if (themeIconDesktop && themeIconMobile) {
        const iconClass = theme === 'dark' ? 'fa-moon text-yellow-300' : 
                         theme === 'dark-matter' ? 'fa-moon text-quantum-blue' : 
                         'fa-sun text-yellow-500';
        themeIconDesktop.className = `fas ${iconClass}`;
        themeIconMobile.className = `fas ${iconClass}`;
    }
    
    // Update meta theme color
    const color = theme === 'dark' ? '#0f172a' : 
                 theme === 'dark-matter' ? '#000000' : 
                 '#f8fafc';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.setAttribute('content', color);
    }
}

// Performance optimization for low-end devices
if ('hardwareConcurrency' in navigator && navigator.hardwareConcurrency < 4) {
    // Disable some animations on low-end devices
    document.documentElement.style.setProperty('--animation-speed', '0.5s');
    
    // Reduce blur effects
    document.querySelectorAll('.glass-card, .glass-nav').forEach(el => {
        el.style.backdropFilter = 'blur(8px)';
    });
    
    // Disable 3D universe
    const threeContainer = document.getElementById('three-container');
    if (threeContainer) {
        threeContainer.innerHTML = '<div class="text-center p-8"><p class="text-gray-400">3D view disabled for performance. Try on a more powerful device.</p></div>';
    }
}

// Service Worker registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registration successful:', registration);
        }).catch(err => {
            console.log('ServiceWorker registration failed:', err);
        });
    });
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Infinity Multiverse error:', e.error);
    // In production, you could send this to an error tracking service
    // e.g., Sentry, LogRocket, etc.
});

// Share functionality for social media
function initShare() {
    const shareData = {
        title: 'Infinity Multiverse',
        text: 'Check out this amazing cosmic portfolio!',
        url: window.location.href
    };
    
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('click', function(e) {
            if (navigator.share) {
                e.preventDefault();
                navigator.share(shareData).then(() => {
                    checkAchievement('share');
                });
            }
        });
    });
}

// Initialize share functionality
setTimeout(initShare, 2000);