document.addEventListener('DOMContentLoaded', () => {
  const verifier = document.querySelector('[data-verifier]');
  const calculator = document.querySelector('[data-calculator]');
  if (!verifier || !calculator) return;
  const number = value => value.toLocaleString('ko-KR');

  const amount = verifier.querySelector('#actual');
  const flags = [...verifier.querySelectorAll('input[type="checkbox"]')];
  const marks = verifier.querySelectorAll('.oe-checks b');
  const verdict = verifier.querySelector('.oe-result');
  const expected = 58000;
  let discount = 5000;
  let shipping = 3000;

  function verify() {
    const [moved, kept, scoped, recorded] = flags.map(field => field.checked);
    const valid = amount.validity.valid && Number.isSafeInteger(amount.valueAsNumber);
    const errors = [];
    if (!valid) errors.push('금액을 0 이상의 정수로 입력하세요.');
    else if (amount.valueAsNumber !== expected) errors.push('기대 금액과 다릅니다.');
    if (discount !== 5000) errors.push('할인액이 한도 5,000원을 넘었습니다.');
    if (shipping !== 3000) errors.push('배송비가 3,000원과 다릅니다.');
    verifier.querySelector('.oe-breakdown').textContent =
      '상품 2개 · 할인 ' + number(discount) + '원 · 배송비 ' + number(shipping) + '원';
    const failures = [
      !moved && '주문 단계까지 이동하지 못했습니다.',
      errors.join(' '),
      !kept && '기존 검증 조건이 빠졌습니다.',
      !scoped && '수정 범위를 벗어났습니다.',
      !recorded && '실행 근거가 부족합니다.'
    ];
    amount.setAttribute('aria-invalid', String(!valid));
    marks.forEach((mark, i) => {
      mark.textContent = failures[i] ? '실패' : '통과';
      mark.classList.toggle('oe-fail', Boolean(failures[i]));
    });
    const problems = failures.filter(Boolean);
    verdict.classList.toggle('oe-fail', problems.length > 0);
    verdict.querySelector('strong').textContent = problems.length ? 'FAIL · 검증 실패' : 'PASS · 업무 검증 완료';
    verdict.querySelector('b').textContent = (marks.length - problems.length) + '/' + marks.length;
    verdict.querySelector('p').textContent = problems.join(' ') || '화면이 바뀌어도 금액이 맞고 모든 검증 조건을 유지했습니다.';
  }

  verifier.addEventListener('input', verify);
  for (const button of verifier.querySelectorAll('[data-case]')) {
    button.addEventListener('click', () => {
      const offset = button.dataset.case === 'offset';
      discount = offset ? 6000 : 5000;
      shipping = offset ? 4000 : 3000;
      amount.value = button.dataset.case === 'price' ? 60000 : expected;
      for (const field of flags) {
        field.checked = !(button.dataset.case === 'removed' && field.name === 'assertions');
      }
      verify();
    });
  }

  const sliders = [...calculator.querySelectorAll('input[type="range"]')];
  const times = calculator.querySelectorAll('.oe-bar');
  const result = calculator.querySelector('.oe-result');
  const minutes = value => number(value) + '분';

  function calculate() {
    const values = {};
    for (const slider of sliders) {
      const label = number(slider.valueAsNumber) + slider.dataset.unit;
      slider.previousElementSibling.value = label;
      slider.setAttribute('aria-valuetext', label);
      values[slider.id] = slider.valueAsNumber;
    }
    const { total, share, manual, review, overhead } = values;
    const count = Math.round(total * share / 100);
    const before = count * manual;
    const after = count * review + overhead;
    const difference = before - after;
    const delta = Math.abs(difference);
    const direction = difference > 0 ? '절약' : difference < 0 ? '추가' : '차이 없음';
    const ratio = before ? (delta * 100 / before).toFixed(1) + '%' : '비율 산출 불가';
    const hours = delta >= 60 ? ' (약 ' + (delta / 60).toFixed(1) + '시간)' : '';

    [before, after].forEach((value, i) => {
      times[i].querySelector('b').textContent = minutes(value);
      times[i].style.setProperty('--value', (value / Math.max(before, after, 1) * 100) + '%');
    });
    result.querySelector('strong').textContent = minutes(delta) + hours + ' ' + direction;
    result.querySelector('b').textContent = ratio;
    result.querySelector('p').textContent = '수정 대상 ' + number(count) + '개 · 직접 ' +
      number(count) + ' × ' + minutes(manual) + ' · 검토와 관리 ' + number(count) + ' × ' +
      minutes(review) + ' + ' + minutes(overhead) + (before ? '' : ' · 직접 수정 시간이 0분입니다.');
  }

  calculator.addEventListener('input', calculate);
  calculator.querySelector('[data-reset]').addEventListener('click', () => {
    for (const slider of sliders) slider.value = slider.defaultValue;
    calculate();
  });
  verify();
  calculate();
  verifier.hidden = calculator.hidden = false;
});

// The three examples are readable in sequence before the tabs are enabled.
document.addEventListener('DOMContentLoaded', () => {
  const examples = document.querySelector('#math-examples');
  if (!examples) return;

  const tablist = examples.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const pages = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

  function showPage(selected) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === selected));
      tab.tabIndex = i === selected ? 0 : -1;
      pages[i].hidden = i !== selected;
    });
  }

  // The three sums have the same distinct primes. Only multiplicities change.
  function showSum(button) {
    const [a, b] = button.dataset.addends.split(' ').map(Number);
    const page = button.closest('.oe-math-page');
    const rows = page.querySelectorAll('.oe-factor-row');
    const seen = new Set();
    [a, b, a + b].forEach((value, i) => {
      rows[i].querySelector('b').textContent = value;
      const factors = rows[i].querySelector('div');
      factors.replaceChildren();
      for (let prime = 2; prime <= value; prime++) {
        while (value % prime === 0) {
          if (factors.childNodes.length) factors.append(' × ');
          if (seen.has(prime)) {
            factors.append(String(prime));
          } else {
            const first = document.createElement('strong');
            first.textContent = prime;
            factors.append(first);
            seen.add(prime);
          }
          value /= prime;
        }
      }
    });
    const sum = page.querySelector('.oe-measure + .oe-measure');
    sum.querySelector('i').style.setProperty('--n', a + b);
    sum.querySelector('b').textContent = a + b;
  }

  function showPowers(page, rootTwo) {
    const exponent = rootTwo ? '√2' : '2';
    for (const label of page.querySelectorAll('[data-exponent]')) label.textContent = exponent;
    page.querySelector('[data-value]').textContent = rootTwo ? '약 4.11' : '약 7.39';
    page.querySelector('[data-sum]').textContent = rootTwo ? '정수 배로 일치하지 않음' : '1 + 1 = 2';
    page.querySelector('[data-product]').textContent = rootTwo ? '대수적으로 독립' : 'e × e = e²';
  }

  tabs.forEach((tab, index) => {
    const page = pages[index];
    page.setAttribute('role', 'tabpanel');
    page.setAttribute('aria-labelledby', tab.id);
    page.tabIndex = 0;
    tab.addEventListener('click', () => showPage(index));
    tab.addEventListener('keydown', event => {
      const positions = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      const next = positions[event.key];
      showPage(next);
      tabs[next].focus();
    });

    const group = page.querySelector('.oe-math-options');
    const options = [...group.querySelectorAll('button')];
    const answers = page.querySelectorAll('.oe-math-answer p');
    options.forEach((button, current) => {
      button.addEventListener('click', () => {
        if (page.id === 'math-zeros') {
          page.querySelector('.oe-ghost-point').hidden = current === 0;
        } else if (page.id === 'math-abc') {
          showSum(button);
        } else {
          showPowers(page, current === 1);
        }
        options.forEach((option, i) => {
          option.setAttribute('aria-pressed', String(i === current));
          answers[i].hidden = i !== current;
        });
      });
    });
    group.hidden = false;
  });
  showPage(0);
  tablist.hidden = false;
});
