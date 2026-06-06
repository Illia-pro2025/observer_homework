const images = document.querySelectorAll(".image");
console.log(images)
const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entrie) => {
      if (!entrie.isIntersecting) return;

      const image = entrie.target;
      image.src = image.dataset.src;
      observer.unobserve(image);
    });
  },
  { threshold: 0.75 },
);
images.forEach((image) => observer.observe(image));