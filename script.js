document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('toggleTheme');
    
    // Bascule du thème
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });
});