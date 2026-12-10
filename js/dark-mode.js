// Function to apply dark theme when the "Toggle Theme" button is clicked

const themeToggle = document.getElementById('toggle-theme');

themeToggle.addEventListener('click', function() {
    const itIsDark = document.body.classList.contains('dark-theme');

    if (itIsDark) {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light')
    } else {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
        /* document.body.classList.add('theme-transition'); ignore this */
    }
});

// Load on page open (retrieves from local storage and makes the previous "localStorage.setItem" useful)

function loadSetTheme() {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
}

loadSetTheme();