if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.addEventListener("pageshow", () => {
  if (!window.location.hash) {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const video = document.querySelector("#greeting-video");
const videoFrame = document.querySelector(".video-frame");
const playButton = document.querySelector(".play-button");

playButton?.addEventListener("click", async () => {
  if (!video) return;
  if (video.paused) {
    if (video.ended) video.currentTime = 0;
    videoFrame.classList.add("is-playing");
    videoFrame.classList.remove("is-paused");
    try {
      await video.play();
    } catch {
      videoFrame.classList.remove("is-playing");
      videoFrame.classList.add("is-paused");
    }
  } else {
    video.pause();
  }
});

video?.addEventListener("play", () => {
  videoFrame.classList.add("is-playing");
  videoFrame.classList.remove("is-paused");
  playButton.setAttribute("aria-label", "Видео воспроизводится");
  playButton.querySelector(".play-icon").textContent = "▶";
});

video?.addEventListener("error", () => {
  videoFrame.classList.remove("is-playing");
  videoFrame.classList.add("video-error");
  playButton.querySelector(".play-label").textContent = "Видео не удалось открыть";
});

video?.addEventListener("ended", () => {
  videoFrame.classList.remove("is-playing");
  videoFrame.classList.remove("is-paused");
  playButton.setAttribute("aria-label", "Воспроизвести видео заново");
  playButton.querySelector(".play-label").textContent = "Воспроизвести заново";
  playButton.querySelector(".play-icon").textContent = "▶";
});

video?.addEventListener("pause", () => {
  if (!video.ended) {
    videoFrame.classList.remove("is-playing");
    videoFrame.classList.add("is-paused");
    playButton.setAttribute("aria-label", "Продолжить воспроизведение");
    playButton.querySelector(".play-label").textContent = "Продолжить";
    playButton.querySelector(".play-icon").textContent = "▶";
  }
});