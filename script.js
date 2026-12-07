// VALORANT Protocol — Agent Dossier (Andreansyah Putera Raihan)
let ytPlayer = null;
let ytReady = false;
let bgmActive = false;

(function loadYT() {
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(s);
})();

window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player('yt-player', {
    videoId: '30iNYa6Wl1o',
    playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: '30iNYa6Wl1o', playsinline: 1 },
    events: {
      onReady: () => { ytReady = true; ytPlayer.setVolume(60); }
    }
  });
};

function startBgm() {
  if (ytReady && ytPlayer && ytPlayer.playVideo) {
    ytPlayer.unMute();
    ytPlayer.playVideo();
    bgmActive = true;
    document.getElementById('btn-bgm-toggle').textContent = 'BGM: ON';
  }
}

document.getElementById('btn-bgm-toggle').addEventListener('click', () => {
  if (!ytReady || !ytPlayer) return;
  if (bgmActive) {
    ytPlayer.pauseVideo();
    bgmActive = false;
    document.getElementById('btn-bgm-toggle').textContent = 'BGM: OFF';
  } else {
    startBgm();
  }
});

// Lock In Agent Transition
document.getElementById('btn-lock-in').addEventListener('click', () => {
  document.getElementById('val-intro').classList.remove('active');
  startBgm();
});

document.getElementById('btn-replay-lock').addEventListener('click', () => {
  document.getElementById('val-intro').classList.add('active');
});

// Tactical Tab Switching
document.querySelectorAll('.val-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.val-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.val-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});

// Copy Discord ID
document.getElementById('copy-discord').addEventListener('click', () => {
  navigator.clipboard?.writeText('Andriana21');
  document.getElementById('copy-feedback').textContent = '// COPIED: Discord ID "Andriana21" siap ditempel.';
});
