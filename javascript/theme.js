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