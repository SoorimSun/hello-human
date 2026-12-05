function initializeReplay(replay) {
  const steps = [...replay.querySelectorAll('.gw-recovery-steps li')];
  const differenceLabel = replay.querySelector('.gw-recovery-steps .gw-difference-label');
  const differenceStep = differenceLabel?.closest('li');
  const player = replay.querySelector('.gw-recovery-player');
  const position = player.querySelector('[data-position]');
  const narration = player.querySelector('[data-narration]');
  const playButton = player.querySelector('[data-play]');
  const previousButton = player.querySelector('[data-prev]');
  const nextButton = player.querySelector('[data-next]');
  const last = steps.length - 1;
  let index = 0;
  let timer = null;

  function showStep() {
    const step = steps[index];
    for (const [number, marker] of steps.entries()) {
      marker.classList.toggle('is-past', number < index);
      if (number === index) marker.setAttribute('aria-current', 'step');
      else marker.removeAttribute('aria-current');
    }
    position.textContent = `${index + 1} / ${steps.length} · ${step.querySelector('b').textContent}`;
    if (step === differenceStep) position.append(' ', differenceLabel.cloneNode(true));
    narration.textContent = step.querySelector('p').textContent;
    narration.classList.toggle('gw-difference-summary', step === differenceStep);
    player.querySelector('[data-outcomes]').replaceChildren(step.querySelector('.gw-version-pair').cloneNode(true));
    previousButton.disabled = index === 0;
    nextButton.disabled = index === last;
    if (timer !== null) playButton.textContent = '일시정지';
    else playButton.textContent = index === last ? '다시 재생' : '재생';
  }

  function pause() {
    window.clearInterval(timer);
    timer = null;
  }

  function seek(number) {
    pause();
    index = number;
    showStep();
  }

  if (differenceLabel) {
    const jumpButton = document.createElement('button');
    jumpButton.type = 'button';
    jumpButton.className = differenceLabel.className;
    jumpButton.textContent = differenceLabel.textContent;
    jumpButton.setAttribute('aria-label', `첫 차이로 이동해 비교하기 · ${differenceStep.querySelector('b').textContent}`);
    jumpButton.addEventListener('click', () => seek(steps.indexOf(differenceStep)));
    differenceLabel.replaceWith(jumpButton);
  }

  playButton.addEventListener('click', () => {
    if (timer !== null) {
      seek(index);
      return;
    }
    if (index === last) index = 0;
    timer = window.setInterval(() => {
      index += 1;
      if (index === last) pause();
      showStep();
    }, 3500);
    showStep();
  });
  previousButton.addEventListener('click', () => seek(Math.max(0, index - 1)));
  nextButton.addEventListener('click', () => seek(Math.min(last, index + 1)));
  replay.closest('.gw-replay').querySelector('.gw-scenarios').addEventListener('change', () => seek(0));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && timer !== null) seek(index);
  });
  window.addEventListener('pagehide', () => {
    if (timer !== null) seek(index);
  });
  showStep();
  replay.classList.add('is-ready');
  player.hidden = false;
}

document.addEventListener('DOMContentLoaded', () => {
  for (const replay of document.querySelectorAll('.gw-scenario .gw-recovery')) {
    initializeReplay(replay);
  }

  const checker = document.getElementById('policy-checker');
  const agent = checker.querySelector('#agent-type');
  const task = checker.querySelector('#agent-task');
  const matrix = document.getElementById('capabilities');

  function updatePolicy() {
    const row = matrix.querySelector(`[data-task="${task.value}"]`);
    const required = new Set(row.dataset.checks.split(' '));
    const decisions = {
      registered: agent.value !== 'unknown',
      capability: Boolean(row.querySelector(`[data-allows="${agent.value}"]`))
    };
    for (const input of checker.querySelectorAll('input[type="checkbox"]')) {
      decisions[input.name] = required.has(input.name) ? input.checked : null;
    }
    const failures = [];
    for (const result of checker.querySelectorAll('[data-check]')) {
      const passed = decisions[result.dataset.check];
      result.textContent = passed === null ? '해당 없음' : passed ? '통과' : '실패';
      result.classList.toggle('gw-failed', passed === false);
      if (passed === false) failures.push(result.previousSibling.textContent);
    }
    checker.querySelector('[data-verdict]').textContent = failures.length
      ? `요청 차단 · 다음 조건을 충족하지 못했습니다. ${failures.join(', ')}`
      : '요청 허용 · 모의 업무 서비스로 전달할 조건을 충족했습니다.';
  }

  checker.querySelector('fieldset').hidden = false;
  checker.addEventListener('change', updatePolicy);
  updatePolicy();

  const calculator = document.getElementById('effort-calculator');
  const sliders = calculator.querySelectorAll('input[type="range"]');
  const number = new Intl.NumberFormat('ko-KR');

  function updateEstimate() {
    const values = {};
    for (const input of sliders) {
      values[input.name] = input.valueAsNumber;
      calculator.querySelector(`output[for="${input.id}"]`).textContent = input.value;
      input.setAttribute('aria-valuetext', input.value + input.dataset.unit);
    }
    const { agents, individual, setup, integration } = values;
    const separate = agents * individual;
    const shared = setup + agents * integration;
    const scale = Math.max(separate, shared);
    const segments = { separate, setup, ongoing: agents * integration };
    for (const bar of calculator.querySelectorAll('[data-bar]')) {
      bar.style.width = `${100 * segments[bar.dataset.bar] / scale}%`;
    }
    calculator.querySelector('[data-breakdown]').textContent =
      `공통 방식은 초기 ${number.format(setup)}시간과 제휴사별 연동 합계 ${number.format(agents * integration)}시간으로 구성됩니다.`;
    const difference = separate - shared;
    const perPartnerSaving = individual - integration;
    let threshold = '회수 불가';
    if (perPartnerSaving > 0) {
      threshold = `${Math.max(1, Math.ceil(setup / perPartnerSaving))}곳부터`;
    } else if (perPartnerSaving === 0 && setup === 0) {
      threshold = '1곳부터 동일';
    }
    const results = {
      individual: `${number.format(separate)}시간`,
      shared: `${number.format(shared)}시간`,
      difference: difference === 0 ? '차이 없음' : `${number.format(Math.abs(difference))}시간 ${difference > 0 ? '절감' : '추가'}`,
      percent: difference === 0 ? '0.0%' : `${(100 * Math.abs(difference) / separate).toFixed(1)}% ${difference > 0 ? '감소' : '증가'}`,
      threshold
    };
    for (const result of calculator.querySelectorAll('[data-result]')) {
      result.textContent = results[result.dataset.result];
    }
  }

  calculator.querySelector('fieldset').hidden = false;
  calculator.addEventListener('input', updateEstimate);
  updateEstimate();
});
