// let menuIcon = document.querySelector('#menu-icon');
// let navbar = document.querySelector('.navbar');


// menuIcon.onclick = () => {
//     menuIcon.classList.toggle('fa-x')
//     navbar.classList.toggle('active');

// }


let menu = document.querySelector('#menu');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');

}

window.onscroll = () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
}
