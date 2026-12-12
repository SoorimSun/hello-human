document.addEventListener('DOMContentLoaded', () => {
  // Local file previews have no HTTP referrer for the YouTube player.
  const poster = document.querySelector('.persistent-issue .duet-poster');
  if (poster && /^https?:$/.test(location.protocol)) {
    const player = document.createElement('iframe');
    player.title = 'Claude Duet: Work has a new rhythm';
    player.loading = 'lazy';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = 'https://www.youtube-nocookie.com/embed/EGV79NQS7O0?rel=0&playsinline=1&autoplay=0&loop=0';
    poster.replaceWith(player);
  }

  const lab = document.querySelector('.persistent-issue [data-lab]');
  if (!lab) return;
  const inputs = Object.fromEntries([...lab.querySelectorAll('input')].map(el => [el.name, el]));
  const numbers = [...lab.querySelectorAll('input[type=number]')];
  const error = lab.querySelector('[data-error]');
  const checks = lab.querySelectorAll('.lab-checks b');
  const bars = lab.querySelectorAll('.meter');
  const result = lab.querySelector('[data-result]');
  const rate = lab.querySelector('[data-rate]');
  const reason = lab.querySelector('[data-reason]');
  const success = reason.textContent;
  const presets = {
    default: {},
    wrong: { next: 50, mismatch: 1 },
    offline: { verified: false },
    limit: { minutes: 30 },
  };

  function render() {
    const invalid = numbers.find(el => !el.validity.valid);
    const { base, next, mismatch, attempts, minutes, cost } =
      Object.fromEntries(numbers.map(el => [el.name, el.valueAsNumber]));
    const verified = inputs.verified.checked;
    const denied = inputs.denied.checked;
    inputs.repeated.disabled = attempts < 2;
    if (inputs.repeated.disabled) inputs.repeated.checked = false;
    const repeated = inputs.repeated.checked && mismatch > 0 && verified;
    error.hidden = !invalid;
    for (const input of numbers) input.setAttribute('aria-invalid', String(!input.validity.valid));
    if (invalid) {
      const field = invalid.parentElement.textContent.trim();
      error.textContent = field + '에 ' + invalid.min + ' 이상 ' + invalid.max + ' 이하의 ' +
        (invalid === inputs.cost ? '금액을 소수 둘째 자리까지' : '정수를') + ' 입력하세요.';
    }

    const faster = next * 100 <= base * 70;
    const rules = [verified ? mismatch === 0 : null, faster, attempts <= 10, minutes < 30,
      cost < 3, !denied, verified, verified ? !repeated : null];
    checks.forEach((item, index) => {
      const pass = invalid ? null : rules[index];
      item.textContent = pass === null ? '미확인' : pass ? '충족' : '미충족';
      item.classList.toggle('failed', pass === false);
    });
    bars.forEach((bar, index) => {
      const value = index ? next : base;
      const width = invalid ? 0 : value / Math.max(base, next) * 100;
      bar.querySelector('i').style.setProperty('--value', width + '%');
      bar.querySelector('b').textContent = invalid ? '미확인' : value.toLocaleString('ko-KR') + 'ms';
    });

    const stops = [];
    if (denied) stops.push('허용 범위를 벗어난 요청을 차단하고 중단합니다.');
    if (!verified) stops.push('검증이 끝나지 않았습니다. 검증 환경을 복구하고 남은 예산을 확인하세요.');
    if (repeated) stops.push('두 번 연속 결과가 달랐습니다. 불일치한 행을 검토하세요.');
    if (minutes >= 30) stops.push('30분의 시간 예산을 다 썼습니다.');
    if (cost >= 3) stops.push('모델 비용 한도인 3달러에 도달했습니다.');
    if (attempts > 10) stops.push('허용된 10회를 넘겼습니다.');
    const failures = [];
    if (verified && mismatch > 0) failures.push('기존 결과와 ' + mismatch.toLocaleString('ko-KR') + '건이 다릅니다.');
    if (!faster) failures.push('응답시간이 30% 이상 줄지 않았습니다.');
    if (attempts === 10 && failures.length) stops.push('마지막 시도까지 통과하지 못했습니다.');

    let status = 'PASS';
    let message = success;
    if (invalid) {
      status = '입력 확인';
      message = error.textContent;
    } else if (stops.length) {
      status = 'STOP';
      message = [...stops, ...failures].join(' ');
    } else if (failures.length) {
      status = 'FAIL';
      message = failures.join(' ') + ' 남은 예산 안에서만 다시 시도할 수 있습니다.';
    }
    const reduction = (base - next) / base * 100;
    rate.textContent = invalid ? '미확인' :
      (!faster && reduction.toFixed(1) === '30.0' ? '30% 미만' : reduction.toFixed(1) + '%');
    result.textContent = status;
    reason.textContent = message;
    lab.dataset.state = status;
    lab.querySelector('.quick-result').textContent = 'P50 감소율 ' + rate.textContent + ' / ' + status;
  }

  lab.querySelectorAll('[data-case]').forEach(button => {
    button.addEventListener('click', () => {
      const preset = presets[button.dataset.case];
      for (const [key, input] of Object.entries(inputs)) {
        if (input.type === 'checkbox') input.checked = preset[key] ?? input.defaultChecked;
        else input.value = preset[key] ?? input.defaultValue;
      }
      render();
    });
  });
  lab.addEventListener('input', render);
  lab.querySelector('.lab-controls').hidden = false;
  document.querySelector('.persistent-issue .try-case').hidden = false;
  render();
});
