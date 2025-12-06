// DOM Elements
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const calcBtn = document.getElementById('calc-btn');
const resultBox = document.getElementById('result');
const ageShowSpan = document.getElementById('age-show');
const yearsSpan = document.getElementById('years');
const monthsSpan = document.getElementById('months');
const daysSpan = document.getElementById('days');

// --- Age Calculation Logic ---

calcBtn.addEventListener('click', () => {
    const d = parseInt(dayInput.value);
    const m = parseInt(monthInput.value);
    const y = parseInt(yearInput.value);

    if (!d || !m || !y) {
        alert('অনুগ্রহ করে সঠিক তারিখ দিন (Please enter valid date)');
        return;
    }

    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1; // 0-indexed
    const currentDay = today.getDate();

    let calYear = currentYear - y;
    let calMonth = currentMonth - m;
    let calDay = currentDay - d;

    // Adjust for negative days
    if (calDay < 0) {
        // Get days in previous month
        const prevMonthDate = new Date(currentYear, currentMonth - 1, 0); // Day 0 of current month = Last day of prev month
        calDay += prevMonthDate.getDate();
        calMonth--;
    }

    // Adjust for negative months
    if (calMonth < 0) {
        calYear--;
        calMonth += 12;
    }

    if (calYear < 0) {
        alert('জন্ম তারিখ আজকের তারিখের চেয়ে বেশি হতে পারে না!');
        return;
    }

    // Animation result
    displayResult(calYear, calMonth, calDay);
});

function displayResult(years, months, days) {
    resultBox.classList.remove('hidden');
    resultBox.classList.add('show');

    // Calculate full age string
    ageShowSpan.textContent = `${years} বছর ${months} মাস ${days} দিন`;

    // Animate numbers using GSAP
    gsap.fromTo(yearsSpan, { innerText: 0 }, { innerText: years, duration: 1.5, snap: { innerText: 1 } });
    gsap.fromTo(monthsSpan, { innerText: 0 }, { innerText: months, duration: 1.5, snap: { innerText: 1 }, delay: 0.2 });
    gsap.fromTo(daysSpan, { innerText: 0 }, { innerText: days, duration: 1.5, snap: { innerText: 1 }, delay: 0.4 });
}

// --- Three.js Background Animation ---

const container = document.getElementById('canvas-container');

// Scene Setup
const scene = new THREE.Scene();
// Add some fog for depth
scene.fog = new THREE.FogExp2(0x0d0d2b, 0.002);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 1000);
camera.position.z = 50;

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Objects
const geometry = new THREE.IcosahedronGeometry(10, 1);
const material = new THREE.MeshPhongMaterial({
    color: 0x00d2ff,
    wireframe: true,
    transparent: true,
    opacity: 0.3
});

const shapes = [];

for (let i = 0; i < 20; i++) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.x = (Math.random() - 0.5) * 100;
    mesh.position.y = (Math.random() - 0.5) * 100;
    mesh.position.z = (Math.random() - 0.5) * 100;

    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;

    const scale = Math.random() * 0.5 + 0.5;
    mesh.scale.set(scale, scale, scale);

    scene.add(mesh);
    shapes.push({
        mesh: mesh,
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.02,
        floatSpeed: (Math.random() * 0.05) + 0.01
    });
}

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0x00d2ff, 1);
pointLight.position.set(25, 50, 25);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0xff00ff, 0.5);
pointLight2.position.set(-25, -50, 25);
scene.add(pointLight2);

// Interaction
let mouseX = 0;
let mouseY = 0;
// Basic mouse movement effect
document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - window.innerWidth / 2) * 0.1;
    mouseY = (event.clientY - window.innerHeight / 2) * 0.1;
});

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.position.y += (-mouseY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    shapes.forEach(item => {
        item.mesh.rotation.x += item.rotSpeedX;
        item.mesh.rotation.y += item.rotSpeedY;
        item.mesh.position.y += Math.sin(Date.now() * 0.001 * item.floatSpeed) * 0.1;
    });

    renderer.render(scene, camera);
}

animate();

// Helper: Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Initial Entrance Animation
gsap.from('.calculator-box', { duration: 1.5, y: 100, opacity: 0, ease: 'power3.out' });
gsap.from('.title', { duration: 1.5, y: -50, opacity: 0, delay: 0.5, ease: 'power3.out' });
