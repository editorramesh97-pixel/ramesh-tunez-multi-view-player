let screenCount = 10;

// GRID CONTROL
function updateGrid() {
  const grid = document.getElementById("grid");

  if (screenCount <= 4) {
    grid.style.gridTemplateColumns = "repeat(2, 1fr)";
  } else if (screenCount <= 8) {
    grid.style.gridTemplateColumns = "repeat(3, 1fr)";
  } else if (screenCount <= 12) {
    grid.style.gridTemplateColumns = "repeat(4, 1fr)";
  } else {
    grid.style.gridTemplateColumns = "repeat(5, 1fr)"; // 🔥 20 ke liye
  }
}

// SCREEN SELECT
function setScreen(num, el) {
  screenCount = num;

  document.querySelectorAll(".screens span").forEach(e => {
    e.classList.remove("active");
  });

  el.classList.add("active");
}

// PLAYLIST ID EXTRACT
function getPlaylistID(url) {
  let match = url.match(/list=([^&]+)/);
  return match ? match[1] : null;
}

// MAIN FUNCTION
function openMulti() {
  const url = document.getElementById("url").value;
  const id = getPlaylistID(url);

  if (!id) {
    alert("Invalid Playlist URL");
    return;
  }

  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  updateGrid();

  for (let i = 0; i < screenCount; i++) {
    let iframe = document.createElement("iframe");

    iframe.src = `https://www.youtube.com/embed/videoseries?list=${id}&autoplay=1&mute=1`;

    grid.appendChild(iframe);
  }
}