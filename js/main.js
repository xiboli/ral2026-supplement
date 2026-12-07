(() => {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll("video[data-src]").forEach((video) => {
      video.src = video.dataset.src;
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const video = entry.target;
        if (video.dataset.src && !video.src) {
          video.src = video.dataset.src;
          video.load();
        }
        observer.unobserve(video);
      });
    },
    { rootMargin: "200px 0px" }
  );

  document.querySelectorAll("video[data-src]").forEach((video) => observer.observe(video));
})();
