

document.addEventListener('DOMContentLoaded', () => {

    // --- SCREEN ELEMENTS ---
    const splashScreen = document.getElementById('splash-screen');
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');

    // --- LOGIN ELEMENTS ---
    const sendOtpBtn = document.getElementById('send-otp-btn');
    const otpSection = document.getElementById('otp-section');
    const phoneInput = document.getElementById('phone-number');
    const verifyOtpBtn = document.getElementById('verify-otp-btn');

    // --- MAIN APP ELEMENTS ---
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    const headerTitle = document.getElementById('header-title');

    // 1. SPLASH SCREEN LOGIC
    setTimeout(() => {
        splashScreen.classList.add('hidden');
        loginScreen.classList.remove('hidden');
    }, 3000); // Splash screen dikhega 3 seconds ke liye

    // 2. LOGIN SIMULATION LOGIC
    sendOtpBtn.addEventListener('click', () => {
        if (phoneInput.value.length === 10) {
            // Simulate sending OTP
            otpSection.classList.remove('hidden');
            sendOtpBtn.classList.add('hidden');
            alert("OTP Sent (Simulated): 1234"); // Demo OTP
        } else {
            alert("Please enter a valid 10-digit mobile number.");
        }
    });

    verifyOtpBtn.addEventListener('click', () => {
        // Simulate OTP verification
        loginScreen.classList.add('hidden');
        mainApp.classList.remove('hidden');
    });

    // 3. BOTTOM NAVIGATION LOGIC
    navItems.forEach(item => {
        item.addEventListener('click', (event) => {
            event.preventDefault();

            const targetPageId = item.dataset.page;
            const targetPage = document.getElementById(targetPageId);

            // Update Header Title
            const newTitle = item.querySelector('span').textContent;
            headerTitle.textContent = newTitle;

            // Remove 'active' class from all nav items and pages
            navItems.forEach(nav => nav.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));

            // Add 'active' class to the clicked item and the target page
            item.classList.add('active');
            if (targetPage) {
                targetPage.classList.add('active');
            }
        });
    });
});