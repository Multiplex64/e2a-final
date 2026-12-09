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
}
