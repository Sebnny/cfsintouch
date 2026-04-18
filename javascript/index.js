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

// Counter Logic
let count = 0;

const value = document.getElementById('counter-value');
const btns = document.querySelectorAll('.btn-counter');

btns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        const styles = e.currentTarget.id;
        
        if (styles === 'decrement') {
            count--;
        } else if (styles === 'increment') {
            count++;
        } else {
            count = 0;
        }

        // Change color based on number
        if (count > 0) value.style.color = "#27ae60";
        if (count < 0) value.style.color = "#e74c3c";
        if (count === 0) value.style.color = "#2c3e50";

        value.textContent = count;
    });
});