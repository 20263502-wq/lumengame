(function () {
  const intro = document.getElementById('lumenIntro');
  const game = document.getElementById('app');
  const originalStart = document.getElementById('startBtn');
  if (!intro || !game || !originalStart) return;

  function launchLumen() {
    intro.style.display = 'none';
    game.classList.remove('lumen-game-hidden');
    window.scrollTo(0, 0);
    // 원본 게임의 시작 처리(저장된 진행도 포함)를 그대로 사용합니다.
    originalStart.click();
  }

  document.querySelectorAll('[data-lumen-launch]').forEach(function (button) {
    button.addEventListener('click', launchLumen);
  });
})();
