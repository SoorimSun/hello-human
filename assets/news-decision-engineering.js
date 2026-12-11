document.addEventListener('DOMContentLoaded', () => {
  const get = id => document.getElementById(id);
  const number = id => get(id).valueAsNumber;
  const write = (id, value) => { get(id).textContent = value; };
  const count = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

  const toolsByIntent = {
    SUBSTITUTE: 'getSubstitutes',
    COMPLEMENTARY: 'getComplements',
    SIMILAR: 'getSimilar',
    SEARCH: 'searchProducts'
  };

  function showPolicy() {
    const panel = get('policy-demo');
    const intent = get('intent').value;
    const score = number('score');
    const threshold = number('threshold');
    const amount = number('amount');
    const budget = number('budget');

    if (panel.querySelector('input:invalid')) {
      for (const field of panel.querySelectorAll('dd')) field.textContent = '입력 확인';
      write('policy-outcome', '점수는 0~100 사이의 정수로, 금액은 0~1억 원 사이의 정수로 입력하세요.');
      return;
    }

    const clarify = intent === 'CLARIFY' || score < threshold;
    const checkRelation = intent !== 'SEARCH';
    const stock = get('stock').checked;
    const relation = get('relation').checked;
    const comparison = score >= threshold ? '통과 · ' + score + '% ≥ ' : '미달 · ' + score + '% < ';
    write('policy-tool', clarify ? '고객에게 다시 묻기' : toolsByIntent[intent]);
    write('policy-score', intent === 'CLARIFY' ? '의도 확인 필요' : comparison + threshold + '%');
    write('policy-stock', clarify ? '조회 전' : stock ? '통과' : '품절');
    write('policy-relation', clarify ? '조회 전' : !checkRelation ? '일반 검색에는 미적용' : relation ? '통과' : '확인 필요');
    const priceCheck = (amount <= budget ? '통과 · ' : '초과 · ') + count.format(amount) + '원 ' + (amount <= budget ? '≤' : '>') + ' ' + count.format(budget) + '원';
    write('policy-budget', clarify ? '조회 전' : priceCheck);

    let outcome = intent === 'SEARCH' ? '검색 후보를 보여줄 수 있습니다.' : '추천 후보를 보여줄 수 있습니다.';
    if (clarify) {
      outcome = '고객에게 다시 묻습니다. 상품을 조회하기 전에 요청을 확인하세요.';
    } else if (!stock || (checkRelation && !relation) || amount > budget) {
      outcome = '후보를 보류합니다. 판매 조건을 충족한 다른 상품을 찾아야 합니다.';
    }
    write('policy-outcome', outcome);
  }

  function showCosts() {
    const panel = get('cost-demo');
    if (panel.querySelector('input:invalid')) {
      for (const field of panel.querySelectorAll('dd')) field.textContent = '—';
      write('cost-volume', '요청 수, 판단 횟수, 단가와 비율을 각 입력 범위에 맞춰 주세요.');
      write('cost-won', '');
      return;
    }

    const total = number('requests') * number('decisions-per-request');
    const again = total * number('fallback') / 100;
    const general = total / 1000 * number('general-rate');
    const mixed = (total * number('decision-rate') + again * number('general-rate')) / 1000;
    const difference = general - mixed;
    const direction = difference > 0 ? '절감' : difference < 0 ? '증가' : '차이 없음';

    write('cost-volume', '월 ' + count.format(total) + '회 판단하고, 그중 ' + count.format(again) + '회를 범용 모델에 다시 묻는다고 가정합니다.');
    write('general-cost', usd.format(general));
    write('mixed-cost', usd.format(mixed));
    write('cost-delta', usd.format(Math.abs(difference)) + ' ' + direction);
    const percent = general ? Math.abs(difference) / general * 100 : null;
    write('cost-percent', percent === null ? '기준 비용이 0달러' : percent.toFixed(1) + '% ' + (difference < 0 ? '증가' : difference > 0 ? '감소' : '변동'));
    const won = Math.round(Math.abs(difference) * 1321.2);
    const displayWon = won >= 100000 ? count.format(Math.round(won / 10000)) + '만 원' : count.format(won) + '원';
    write('cost-won', difference ? '같은 조건에서 원화로 약 ' + displayWon + (difference > 0 ? '을 절약하는 셈입니다.' : '이 더 듭니다.') : '두 방식의 예상 모델 호출 비용이 같습니다.');
  }

  for (const [id, update] of [['policy-demo', showPolicy], ['cost-demo', showCosts]]) {
    const panel = get(id);
    panel.querySelector('fieldset').hidden = false;
    panel.addEventListener('input', update);
    update();
  }
});
