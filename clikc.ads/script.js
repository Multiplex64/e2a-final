{
  const ads = ["sos", "twh", "savage", "yale", "ford", "clikc", "dyk", "pocketmonster", "golf"];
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
