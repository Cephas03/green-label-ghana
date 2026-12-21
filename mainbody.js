// let slideIndex = 0;
// showSlides();

// function showSlides() {
//   let i;
//   let slides = document.getElementsByClassName("mySlides");
//   let dots = document.getElementsByClassName("dot");
//   for (i = 0; i < slides.length; i++) {
//     slides[i].style.display = "none";  
//   }
//   slideIndex++;
//   if (slideIndex > slides.length) {slideIndex = 1}    
//   for (i = 0; i < dots.length; i++) {
//     dots[i].className = dots[i].className.replace(" active", "");
//   }
//   slides[slideIndex-1].style.display = "block";  
//   dots[slideIndex-1].className += " active";
//   setTimeout(showSlides, 3000); 
// }

// document.getElementById('moveUp').addEventListener('click', function(){
//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: 'smooth'
//     });
//   });


// ===================================================
// Safe Global Back to Top Interactive System
// ===================================================
document.addEventListener("DOMContentLoaded", () => {
  const backToTopButton = document.getElementById("moveUp");

  // Only run the script if the element exists on the current page
  if (backToTopButton) {
    
    // 1. Monitor scroll depth
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopButton.classList.add("active");
      } else {
        backToTopButton.classList.remove("active");
      }
    });

    // 2. Execute smooth scrolling jump on click
    backToTopButton.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
    
  }
}); 


let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.querySelectorAll('.mySlides');
  let dots = document.getElementsByClassName("dot");
  
  // 1. Hide all slides and reset their animations
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    
    let img = slides[i].querySelector('img');
    let text = slides[i].querySelector('.text');
    
    // Reset animations so they can play again on the next loop
    if (img) {
        img.style.animation = "none";
        img.style.opacity = "0"; 
    }
    if (text) {
        text.style.animation = "none";
        text.style.opacity = "0";
    }
  }
  
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}    
  
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  // 2. Display the current slide
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
  
  // 3. Trigger the new directional animations
  let currentImg = slides[slideIndex-1].querySelector('img');
  let currentText = slides[slideIndex-1].querySelector('.text');
  
  // Image flies in from the right immediately
  if (currentImg) {
      currentImg.style.animation = "slideInFromRight 0.8s ease-out forwards";
  }
  
  // Text flies in from the left exactly 100ms later
  if (currentText) {
      setTimeout(() => {
          currentText.style.animation = "slideInFromLeft 0.8s ease-out forwards";
      }, 100);
  }
  
  // Note: Increased to 4000ms (4 seconds) so the user has time to read the text after the animations finish
  setTimeout(showSlides, 4000); 
}
