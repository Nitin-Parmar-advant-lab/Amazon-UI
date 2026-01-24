// limiterd tarte with xero here carousel code my
/*
document.querySelectorAll('.carousel').forEach(carousel => {
  const track = carousel.querySelector('.track');
  const items = track.querySelectorAll('.item');
  const next = carousel.querySelector('.next');
  const prev = carousel.querySelector('.prev');

  let currentIndex = 0;

  function updateCarousel() {
    // We use clientWidth of the carousel container to know the full width
    const width = carousel.clientWidth;
    // Move the track to show the current item
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    // explain about line
    //
  }

  // Next Button
  next.addEventListener('click', () => {
    currentIndex++;

    if (currentIndex >= items.length) {
      currentIndex = (currentIndex + 1) % items.length;
      // currentIndex = 0; // Loop back to the start
      console.log(currentIndex);
    }
    updateCarousel();
  });

  // Previous Button
  prev.addEventListener('click', () => {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = items.length - 1; // Loop to the end
    }
    updateCarousel();
  });

  // Handle window resize to keep alignment correct
  window.addEventListener('resize', updateCarousel);
});

*/



// infinite main hero carousel
document.querySelectorAll('.carousel').forEach(carousel => {
  const track = carousel.querySelector('.track');
  const items = track.querySelectorAll('.item');
  const next = carousel.querySelector('.next');
  const prev = carousel.querySelector('.prev');

  // Clone first and last items for infinite loop illusion
  const firstClone = items[0].cloneNode(true);
  const lastClone = items[items.length - 1].cloneNode(true);

  // Append/Prepend clones
  track.appendChild(firstClone);
  track.insertBefore(lastClone, items[0]);

  // We now have [lastClone, item1, item2, ... itemN, firstClone]
  // The 'real' first item is at index 1.
  let currentIndex = 1;

  // Force initial position to show the first real item
  const updateWidth = () => {
    const width = carousel.clientWidth;
    track.style.transition = 'none'; // No animation for setup
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  };

  updateWidth();

  // Update on resize
  window.addEventListener('resize', updateWidth);

  function moveToSlide(index) {
    const width = carousel.clientWidth;
    // Enable transition for smooth slide
    track.style.transition = 'transform 0.5s ease-in-out';
    track.style.transform = `translateX(-${index *  100}%)`;
    currentIndex = index;
  }

  next.addEventListener('click', () => {
    // If we are moving fast, prevent glitching could be added here, 
    // but basic logic is: move to next
    if (currentIndex >= track.children.length - 1) return;
    moveToSlide(currentIndex + 1);
  });

  prev.addEventListener('click', () => {
    if (currentIndex <= 0) return;
    moveToSlide(currentIndex - 1);
  });

  // The Magic: Listen for when the slide finishes moving
  track.addEventListener('transitionend', () => {
    const slides = track.children;
    const width = carousel.clientWidth;

    // If we are at the 'firstClone' (visually item 1), jump to real item 1
    if (slides[currentIndex] === firstClone) {
      track.style.transition = 'none'; // Disable animation for instant jump
      currentIndex = 1;
      track.style.transform = `translateX(-${currentIndex * width}px)`;
    }

    // If we are at 'lastClone' (visually last item), jump to real last item
    if (slides[currentIndex] === lastClone) {
      track.style.transition = 'none'; // Disable animation for instant jump
      currentIndex = slides.length - 2;
      track.style.transform = `translateX(-${currentIndex * width}px)`;
    }
  });
});


// second carosule code
document.addEventListener("DOMContentLoaded", () => {
  // 1. Select the elements
  const track = document.getElementById("product-track");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  // 2. Check if elements exist to avoid errors
  if (!track || !prevBtn || !nextBtn) return;

  // 3. Click Event for Next Button
  nextBtn.addEventListener("click", () => {
    // Calculate how much to scroll: 
    // We scroll by the width of the container divided by 2 (half a screen) 
    // or a fixed pixel amount (e.g., 300).
    // track.offsetWidth is the visible width of the carousel.
    const scrollAmount = track.offsetWidth - 200;

    track.scrollBy({
      left: scrollAmount,
      behavior: "smooth"
    });
  });

  // 4. Click Event for Previous Button
  prevBtn.addEventListener("click", () => {
    const scrollAmount = track.offsetWidth - 200;

    track.scrollBy({
      left: -scrollAmount, // Negative value to scroll left
      behavior: "smooth"
    });
  });

  // Optional: Hide/Show buttons based on scroll position (Advanced)
  const handleScrollButtons = () => {
    // Hide Prev button if at the very start
    if (track.scrollLeft === 0) {
      prevBtn.classList.add("hidden");
    } else {
      prevBtn.classList.remove("hidden");
    }

    // Hide Next button if at the very end
    // scrollWidth = total width of all items
    // clientWidth = visible width
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
      nextBtn.classList.add("hidden");
    } else {
      nextBtn.classList.remove("hidden");
    }
  };

  // Listen for scroll events to update button visibility
  track.addEventListener("scroll", handleScrollButtons);

  // Initialize button state
  handleScrollButtons();
});