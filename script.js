const burger = document.getElementById('burger');
const navBar = document.getElementById('navBar');

burger.addEventListener('click', () => {
    navBar.classList.toggle('active');
    
    burger.classList.toggle('toggle');
});


const menuBar = document.querySelector('.menu-bar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        menuBar.classList.add('scrolled');
    } else {
        menuBar.classList.remove('scrolled');
    }
});
