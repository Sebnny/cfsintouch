// 1. Dynamic Greeting based on time
const greeting = document.getElementById('greeting');
const hour = new Date().getHours();

if (hour < 12) greeting.textContent = "Good Morning!";
else if (hour < 18) greeting.textContent = "Good Afternoon!";
else greeting.textContent = "Good Evening!";

// 2. Interactive Theme Toggle
const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Smoothly update button text
    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
});

// 3. Simple Scroll Animation console log
window.addEventListener('scroll', () => {
    console.log("User is exploring the page!");
});