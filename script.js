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