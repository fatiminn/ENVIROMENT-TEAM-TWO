let slideIndex = 0;
carouselShow();

function carouselShow(){
  let slides = document.getElementsByClassName("slide");
  for (let i=0; i<slides.length; i++){
    slides[i].style.display = "none";
  }
  slideIndex++;
  if(slideIndex > slides.length){ slideIndex = 1; }
  slides[slideIndex-1].style.display = "block";
  setTimeout(carouselShow, 3000);
}
