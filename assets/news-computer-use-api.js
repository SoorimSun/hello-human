// Keep the original article intact until content-updates has taken its snapshot.
document.addEventListener('DOMContentLoaded', () => {
  const byId = id => document.getElementById(id);
  const won = value => value.toLocaleString('ko-KR') + '원';
  const count = value => value.toLocaleString('ko-KR') + '건';

  const copy = byId('copy-request');
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const request = byId('request-text');
    try {
      await navigator.clipboard.writeText(request.textContent);
      byId('copy-status').textContent = '업무 지침을 복사했습니다.';
    } catch {
      window.getSelection().selectAllChildren(request);
      byId('copy-status').textContent = '선택한 지침을 직접 복사하세요.';
    }
  });

  const delivery = byId('delivery');
  const offers = [...byId('checker').querySelectorAll('[data-product]')];
  const changed = offers.find(item => item.dataset.product === 'D');
  function updateDelivery() {
    const fee = delivery.valueAsNumber;
    const label = fee ? won(fee) : '무료 배송';
    byId('fee').textContent = label;
    delivery.setAttribute('aria-valuetext', label);
    changed.dataset.fee = String(fee);
    changed.querySelector('small').textContent = won(+changed.dataset.price) + ' + ' + label;

    const total = item => +item.dataset.price + +item.dataset.fee;
    changed.querySelector('strong').textContent = won(total(changed));
    const available = offers.filter(item => +item.dataset.stock > 0).sort((a, b) => total(a) - total(b));
    const lowest = total(available[0]);
    const winners = available.filter(item => total(item) === lowest);
    for (const item of offers) item.classList.toggle('winner', winners.includes(item));
    byId('best').textContent = '상품 ' + winners.map(item => item.dataset.product).join('와 ') + ', ' + won(lowest);
    const difference = total(available[1]) - lowest;
    byId('why').textContent = difference === 0
      ? '품절인 C를 제외하면 B와 D의 최종 금액이 같습니다.'
      : '품절인 C를 제외하면 ' + available[0].dataset.product + '가 ' + available[1].dataset.product + '보다 ' + won(difference) + ' 쌉니다.';
  }
  delivery.closest('.fee-control').hidden = false;
  delivery.addEventListener('input', updateDelivery);

  function compareTime(title, screen, api) {
    // Time inputs have a 0.1 s resolution.
    const delta = Math.round(screen * 10) - Math.round(api * 10);
    if (!delta) return title + '은 두 방식이 같습니다.';
    return title + '은 ' + (delta > 0 ? 'API 호출이 ' : '화면 조작이 ') + Math.abs(delta) / 10 + '초 짧습니다.';
  }
  const record = byId('record');
  function invalidTime(input) {
    if (input.validity.badInput) return true;
    if (!input.value) return false;
    return !input.validity.valid || !Number.isSafeInteger(Math.round(input.valueAsNumber * 10));
  }
  function updateRecord() {
    const message = byId('difference');
    const runs = ['screen', 'api'].map(key => ({
      total: byId(key + '-total').valueAsNumber,
      human: byId(key + '-human').valueAsNumber,
      check: byId(key + '-check').value
    }));
    if (runs.some(run => run.check === 'no')) {
      message.textContent = '시간 비교를 보류합니다. 실패하거나 중단한 이유와 실행 기록을 먼저 확인하세요.';
    } else if ([...record.querySelectorAll('input')].some(invalidTime)) {
      message.textContent = '시간을 0 이상의 숫자로 소수점 한 자리까지 입력하세요.';
    } else if (runs.some(run => run.total === 0 || run.human > run.total)) {
      message.textContent = '전체 시간은 0초보다 길어야 하고 사람 개입 시간은 전체 시간 이하여야 합니다.';
    } else if (runs.some(run => !run.check || !Number.isFinite(run.total) || !Number.isFinite(run.human))) {
      message.textContent = '두 방식의 시간을 입력하고 검증 결과를 선택하세요.';
    } else {
      const [screen, api] = runs;
      message.textContent = compareTime('전체 시간', screen.total, api.total) + ' ' +
        compareTime('사람 개입 시간', screen.human, api.human);
    }
  }
  record.hidden = false;
  record.addEventListener('input', updateRecord);
  byId('clear-times').addEventListener('click', () => {
    for (const field of record.querySelectorAll('input, select')) field.value = '';
    updateRecord();
  });

  const costs = byId('cost-inputs');
  // Use integer thousandths of a won through the break-even calculation.
  // Even at the form limits, the totals stay within Number.MAX_SAFE_INTEGER.
  const unitsPerWon = 1000;
  const readCost = id => Math.round(byId(id).valueAsNumber * unitsPerWon);
  const formatCost = units => won(units / unitsPerWon);
  function drawTotal(id, value, scale) {
    const target = byId(id);
    target.textContent = formatCost(value);
    target.nextElementSibling.style.setProperty('--fill', (scale ? value / scale * 100 : 0) + '%');
  }
  function updateCosts() {
    const invalid = costs.querySelector('input:invalid');
    const error = byId('cost-error');
    error.hidden = !invalid;
    byId('cost-result').hidden = !!invalid;
    if (invalid) {
      const range = '0부터 ' + Number(invalid.max).toLocaleString('ko-KR') + ' 사이의 ';
      const precision = invalid.step === '1' ? '정수를 입력하세요.' : '값을 소수점 셋째 자리까지 입력하세요.';
      error.textContent = invalid.labels[0].textContent + '에 ' + range + precision;
      return;
    }
    const build = readCost('build');
    const volume = byId('volume').valueAsNumber;
    const screenUnit = readCost('screen-unit');
    const apiUnit = readCost('api-unit');
    const screen = volume * screenUnit;
    const api = build + volume * apiUnit;
    const scale = Math.max(screen, api);
    drawTotal('screen-sum', screen, scale);
    drawTotal('api-sum', api, scale);
    byId('gap').textContent = count(volume) + ' 기준으로 ' + (screen === api
      ? '두 방식의 누적 비용이 같습니다.'
      : (screen > api ? 'API 호출이 ' : '화면 조작이 ') + formatCost(Math.abs(screen - api)) + ' 적게 듭니다.');

    const saving = screenUnit - apiUnit;
    const threshold = byId('threshold');
    const formula = byId('formula');
    if (build === 0) {
      threshold.textContent = '초기 개발비 없음';
      formula.textContent = saving === 0 ? '건당 비용도 같습니다.'
        : '한 건마다 ' + (saving > 0 ? 'API 호출이 ' : '화면 조작이 ') + formatCost(Math.abs(saving)) + ' 저렴합니다.';
    } else if (saving <= 0) {
      threshold.textContent = '회수할 수 없음';
      formula.textContent = 'API의 건당 비용이 화면 조작과 같거나 더 높아 추가 개발비를 회수할 수 없습니다.';
    } else {
      threshold.textContent = count(Math.ceil(build / saving));
      formula.textContent = '한 건에 ' + formatCost(saving) + '씩 아끼면 ' + formatCost(build) + '을 회수하는 데 ' +
        threshold.textContent + '이 필요합니다. 건수는 소수점 아래를 올립니다.';
    }
  }
  costs.hidden = byId('restore-cost').hidden = false;
  costs.addEventListener('input', updateCosts);
  byId('restore-cost').addEventListener('click', () => {
    for (const input of costs.querySelectorAll('input')) input.value = input.defaultValue;
    updateCosts();
  });

  function refreshResults() {
    updateDelivery();
    updateRecord();
    updateCosts();
  }
  refreshResults();

  // History navigation can restore form controls after DOMContentLoaded without firing input.
  window.addEventListener('pageshow', () => requestAnimationFrame(refreshResults));
});
