/* Student-athlete photo slideshow */

const images = [
    "gallery1.jpeg",
    "gallery2.jpg",
    "gallery3.png",
    "gallery4.png",
    "gallery5.png"
];

const captions = [
    "Competition",
    "Teamwork",
    "Dedication",
    "College Life",
    "Beyond the Court"
];

const descriptions = [
    "Volleyball competition",
    "Time with my teammates",
    "Dedication to my sport",
    "My college experience",
    "Life outside of volleyball"
];

let currentImage = 0;

function showImage() {
    document.getElementById("slide-image").src =
        images[currentImage];

    document.getElementById("slide-image").alt =
        descriptions[currentImage];

    document.getElementById("slide-caption").textContent =
        captions[currentImage];

    document.getElementById("slide-counter").textContent =
        "Image " + (currentImage + 1) + " of " + images.length;
}

/* Next image */

document.getElementById("next").addEventListener("click", function() {
    currentImage = (currentImage + 1) % images.length;
    showImage();
});

/* Previous image */

document.getElementById("previous").addEventListener("click", function() {
    currentImage =
        (currentImage - 1 + images.length) % images.length;
    showImage();
});

showImage();
