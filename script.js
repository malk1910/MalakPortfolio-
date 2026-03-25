// const burger = document.getElementById('burger');
// const navbar = document.getElementById('navbar');

// burger.addEventListener('click', () => {
//     navbar.classList.toggle('active');
    
//     burger.classList.toggle('toggle');
// });


// const menuBar = document.querySelector('.menu-bar');

// window.addEventListener('scroll', () => {
//     if (window.scrollY > 50) {
//         menuBar.classList.add('scrolled');
//     } else {
//         menuBar.classList.remove('scrolled');
//     }
// });


const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
    burger.classList.toggle("toggle");
});


