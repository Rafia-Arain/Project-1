// Toggle menu on small screens
let menu = document.querySelector('#menu');
let header = document.querySelector('header');

menu.onclick = () => {
  menu.classList.toggle('fa-times');
  header.classList.toggle('toggle');
};

// Hide menu when scrolling or clicking a link
window.onscroll = () => {
  menu.classList.remove('fa-times');
  header.classList.remove('toggle');

  // Scroll top button show/hide
  if (window.scrollY > 500) {
    document.querySelector('.top').style.display = 'block';
  } else {
    document.querySelector('.top').style.display = 'none';
  }

  // Scroll animation on sections
  let reveals = document.querySelectorAll('.reveal');
  for (let i = 0; i < reveals.length; i++) {
    let windowHeight = window.innerHeight;
    let revealTop = reveals[i].getBoundingClientRect().top;
    let revealPoint = 100;

    if (revealTop < windowHeight - revealPoint) {
      reveals[i].classList.add('active');
    } else {
      reveals[i].classList.remove('active');
    }
  }
};

// Smooth scroll for links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
