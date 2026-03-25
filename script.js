const burger = document.getElementById('burger');
const navBar = document.getElementById('navBar');

burger.addEventListener('click', () => {
    navBar.classList.toggle('active');
    
    burger.classList.toggle('toggle');
});



