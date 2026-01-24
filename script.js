document.querySelectorAll('.carousel').forEach(carousel => {
  const track = carousel.querySelector('.track');
  const items = track.querySelectorAll('.item');
  const next = carousel.querySelector('.next');
  const prev = carousel.querySelector('.prev');

  let currentIndex = 0;

  function updateCarousel() {
    const width = carousel.clientWidth;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  next.addEventListener('click', () => {
    currentIndex++;

    if (currentIndex >= items.length) {
      currentIndex = (currentIndex + 1) % items.length;
      console.log(currentIndex);
    }
    updateCarousel();
  });

  prev.addEventListener('click', () => {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = items.length - 1; 
    }
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
});


document.addEventListener("DOMContentLoaded", () => {
  const allTracks = document.querySelectorAll(".product-track");

  allTracks.forEach(track => {

    const wrapper = track.parentElement;


    const prevBtn = wrapper.querySelector(".prev-btn");
    const nextBtn = wrapper.querySelector(".next-btn");

    nextBtn.addEventListener("click", () => {
      const scrollAmount = track.offsetWidth * .35;
      track.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
      });
    });

    prevBtn.addEventListener("click", () => {
      const scrollAmount = track.offsetWidth * .35;
      track.scrollBy({
        left: -scrollAmount,
        behavior: "smooth"
      });
    });

    const handleScrollButtons = () => {
      if (track.scrollLeft <= 0) {
        prevBtn.classList.add("hidden");
      } else {
        prevBtn.classList.remove("hidden");
      }
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
        nextBtn.classList.add("hidden");
      } else {
        nextBtn.classList.remove("hidden");
      }
    };

    track.addEventListener("scroll", handleScrollButtons);
    handleScrollButtons();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // 1. Find ALL elements with the class 'product-track'
  const allTracks = document.querySelectorAll(".phone-product-track");

  // 2. Loop through each track to set up its specific buttons
  allTracks.forEach(track => {

    // Find the parent container (the div with "relative group") 
    // so we can find the buttons that belong ONLY to this specific track.
    const wrapper = track.parentElement;

    if (!wrapper) return;

    // Select the buttons INSIDE this specific wrapper
    const prevBtn = wrapper.querySelector(".phone-prev-btn");
    const nextBtn = wrapper.querySelector(".phone-next-btn");

    // Safety check: if buttons are missing, skip this carousel
    if (!prevBtn || !nextBtn) return;

    // --- Logic for Next Button ---
    nextBtn.addEventListener("click", () => {
      const scrollAmount = track.offsetWidth * .99;
      track.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
      });
    });

    // --- Logic for Previous Button ---
    prevBtn.addEventListener("click", () => {
      const scrollAmount = track.offsetWidth * .99;
      track.scrollBy({
        left: -scrollAmount,
        behavior: "smooth"
      });
    });

    // --- Optional: Button Visibility Logic ---
    const handleScrollButtons = () => {
      // Hide Prev button if at start
      if (track.scrollLeft <= 0) {
        prevBtn.classList.add("hidden");
        // Optional: decrease opacity instead if 'hidden' breaks layout
        // prevBtn.style.opacity = "0"; 
      } else {
        prevBtn.classList.remove("hidden");
        // prevBtn.style.opacity = "1";
      }

      // Hide Next button if at end
      // We use a small buffer (1px) because calculations can be slightly off
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
        nextBtn.classList.add("hidden");
      } else {
        nextBtn.classList.remove("hidden");
      }
    };

    // Add scroll listener to THIS specific track
    track.addEventListener("scroll", handleScrollButtons);

    // Run once on load to set initial state
    handleScrollButtons();
  });
});