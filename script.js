// Simple Dark/Light Mode
const modeBtn = document.getElementById('modeBtn');
const body = document.body;

// Load saved preference
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
    modeBtn.textContent = '☀️ Light Mode';
}

// Toggle function
modeBtn.addEventListener('click', function () {
    if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        modeBtn.textContent = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark');
        modeBtn.textContent = '☀️ Light Mode';
        localStorage.setItem('theme', 'dark');
    }
});