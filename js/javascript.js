// Basic Javascript Codes written here with comments

///////////////////////////////////////////////////////

// Brands dropdown Start Here
var Dropdown = document.querySelector("#brandDropDown");
var brandDrop = document.querySelector(".brandDrop");

// When hover on brand link it will show a div of brands or it will change the display grid from none
Dropdown.addEventListener("click", function () {
  brandDrop.classList.toggle("show");
});
// When leave the mouse on brands div it will hide the div or it will change the display to none
brandDrop.addEventListener("mouseleave", function () {
  brandDrop.classList.remove("show");
});
// Brands Dropdown End Here

///////////////////////////////////////////////////
// login pop up code here

var pop = document.querySelector(".popUpLogIn");
if (pop) {
    var form = document.querySelector(".formContainer");
    pop.addEventListener("click", function () {
        form.style.display = "flex";
    });
    
    var close = document.querySelector(".close");
    close.addEventListener('click',function(){
        form.style.display = 'none';
    });
}

///////////////////////////////////////////////////

// Hero Slider Javascript

var slides = document.querySelector("#slider-container");

if (slides) {
  var currentSlide = 0;

  function moveSlide(direction) {
    var totalSlides = document.querySelectorAll(".slide").length;

    // It will update the currentSlide value before it was zero now it depends on the direction parameter
    //  if direction value is 1 it will go on previous slide if there is no previous slide it will go to last same will happen for next button
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;


    // It will move the slider to left or right
    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
  }
  // Auto play sildes using an auto play function and setInterval code which is allowed to auto run slides for defined seconds
  function autoPlay() {
    moveSlide(1);
  }
  setInterval(autoPlay, 6000);
}

///////////////////////////////////////////////////////////////////////////

// Brands Slider Javascript
var brandSlide = 0;

function moveBrands(move) {
  const brandSlides = document.querySelector(".brand-slider");
  const totalBrands = document.querySelectorAll(".brand-slide").length;

  // Update the current slide index
  brandSlide = (brandSlide + move + totalBrands) % totalBrands;

  // Move the slides container
  brandSlides.style.transform = `translateX(-${brandSlide * 100}%)`;
}

///////////////////////////////////////////////////////////////////////////////

// Same as Brand Slide just use for different purpose or for NEW Arrival
var ageSlide = 0;
function moveAge(move) {
  const ageSlides = document.querySelector("#ageSlider");
  const totalAge = document.querySelectorAll(".brandAge").length;

  // Update the current slide index
  ageSlide = (ageSlide + move + totalAge) % totalAge;

  // Move the slides container
  ageSlides.style.transform = `translateX(-${ageSlide * 100}%)`;
}

///////////////////////////////////////////////////////////

// Product Page Image Selector
function imgSelect(abc) {
  var gallery = document.querySelector(".gallery");
  console.log("hi");
  gallery.src = abc.src;
}

///////////////////////////////////////////////////////////

// Product Details Hide & Show

var infoActive = document.querySelectorAll(".info");
var infoShow = document.querySelectorAll(".infoShow");

console.log("");
infoShow.forEach(function (info, index) {
  info.addEventListener("click", function () {
    infoActive.forEach(function (active) {
      active.classList.remove("active");
    });

    infoShow.forEach(function (info) {
      info.classList.remove("active");
    });

    infoActive[index].classList.add("active");
    infoShow[index].classList.add("active");
  });
});
