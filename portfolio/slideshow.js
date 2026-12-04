/* Student-athlete photo slideshow */

const images = [
    "gallery1.jpeg",
    "gallery2.jpg",
    "gallery3.png",
    "gallery4.png",
    "gallery5.png"
];

const captions = [
    "Making Memories",
    "Game Day",
    "Oredigger Pride",
    "Life on the Road",
    "Stronger Together"
];

const descriptions = [
    "Montana Tech volleyball teammates dressed in costumes on the court",
    "A Montana Tech volleyball player attacking the ball during a match",
    "Volleyball media day portrait in an Orediggers uniform",
    "Teammates traveling with backpacks and luggage at sunset",
    "Volleyball teammates huddling together on the court"
];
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
