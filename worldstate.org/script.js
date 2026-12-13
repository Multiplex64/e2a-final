{
  function handleResize() {
    // Gets the interior width of the browser viewport in pixels
    const currentWidth = window.innerWidth;
    if (currentWidth <= 1000) {
      document.getElementById("note").innerText =
        " Warning: stuff might break on small screens. If possible, view this on a desktop or laptop computer.";
    } else {
      document.getElementById("note").innerText = "";
    }
  }

  // 1. Run once on load to get the initial width
  handleResize();

  // 2. Run every time the window is resized
  window.addEventListener("resize", handleResize);

  const ads = ["sos", "twh", "savage", "ford", "clikc", "dyk", "golf"];
  function setAds(all = false) {
    const elements = document.querySelectorAll(".adbox");
    if (all) {
      elements.forEach((item, index) => {
        const randomSrc =
          "../clikc.ads/" + ads[Math.floor(Math.random() * ads.length)];
        item.src = randomSrc + "/ad.png";
        item.onclick = function () {
          window.location.href = randomSrc + "/";
        };
      });
    } else {
      if (elements.length > 0) {
        const randomIndex1 = Math.floor(Math.random() * elements.length);
        const randomElement = elements[randomIndex1];
        const randomIndex2 = Math.floor(Math.random() * ads.length);
        const randomSrc = "../clikc.ads/" + ads[randomIndex2];
        randomElement.src = randomSrc + "/ad.png";
        randomElement.onclick = function () {
          window.location.href = randomSrc + "/";
        };
      }
    }
  }

  setAds(true);
  setInterval(setAds, 10000);
}
