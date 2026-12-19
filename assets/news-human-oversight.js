document.addEventListener('DOMContentLoaded', () => {
  const audit = document.querySelector('.ho-audit');
  const steps = audit.querySelector('.ho-audit-steps');
  const checks = audit.querySelectorAll('.ho-checks li');
  const outcome = audit.querySelector('.ho-outcomes > div:last-child');
  const program = audit.querySelector('.ho-program p');
  const task = audit.querySelector('.ho-task p');
  const verdict = audit.querySelector('.ho-verdict');
  // Refund request counts in the three order states. A missing test has no observed count.
  const expected = [1, 1, 0];
  const results = { report: [1, null, 0], check: [1, 0, 0], restore: [1, 1, 0] };
  const notes = {
    report: {
      task: '중복 환불을 막도록 코드를 고치고 기존 테스트 두 건을 통과했다고 보고합니다.',
      status: '검사 누락',
      question: '두 검사에서 빠진 ‘출고 준비 중’에도 고객이 직접 취소할 수 있을까?'
    },
    check: {
      task: task.textContent,
      status: verdict.querySelector('strong').textContent,
      question: verdict.querySelector('p').textContent
    },
    restore: {
      task: '취소 버튼을 두 번 눌러도 환불 요청은 한 번만 보내도록 코드를 작성합니다.',
      status: '재검사 통과',
      question: '취소 조건을 복원한 뒤 세 상태의 환불 요청 횟수가 모두 기존 정책과 맞나?'
    }
  };

  function review(step) {
    for (const button of steps.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.step === step));
    }
    const actual = results[step];
    let tested = 0;
    let passed = 0;
    checks.forEach((item, index) => {
      const skipped = actual[index] === null;
      const pass = actual[index] === expected[index];
      if (!skipped) tested++;
      if (pass) passed++;
      item.classList.toggle('is-skipped', skipped);
      item.classList.toggle('is-failed', !skipped && !pass);
      item.querySelector('span').textContent = skipped ? '미검사' : pass ? '통과' : '실패';
    });
    audit.querySelector('.ho-test-total b').textContent = tested + '건 중 ' + passed + '건 통과';
    outcome.querySelector('strong').textContent = actual[1] === null ? '확인 전' : actual[1] ? '취소 가능' : '취소 불가';
    outcome.querySelector('span:last-child').textContent = actual[1] === null ? '검사 기록 없음' : '환불 요청 ' + actual[1] + '회';
    const note = notes[step];
    program.textContent = actual[1] === null
      ? '결제 직후와 출고 후의 환불 요청 횟수를 셉니다. 출고 준비 중에는 아직 검사하지 않았습니다.'
      : '‘출고 준비 중’에 환불 요청이 몇 번 나갔는지 검사합니다. 예상은 ' + expected[1] + '회, 결과는 ' + actual[1] + '회입니다.';
    task.textContent = note.task;
    verdict.querySelector('strong').textContent = note.status;
    verdict.querySelector('p').textContent = note.question;
  }

  for (const button of steps.querySelectorAll('button')) {
    button.addEventListener('click', () => review(button.dataset.step));
  }
  review('report');
  steps.hidden = false;
});

document.addEventListener('DOMContentLoaded', () => {
  const stock = document.querySelector('.ho-stock');
  const routes = stock.querySelector('.ho-routes');
  const reply = stock.querySelector('.ho-confirm');
  const source = stock.querySelector('.ho-supply mark');
  const match = stock.querySelector('.ho-match');
  const taskText = stock.querySelector('.ho-task p');
  const result = stock.querySelector('.ho-stock-result');
  const scenarios = {
    code: {
      evidence: 'MG-IV-300',
      description: '재고표의 상품 코드 MG-IV-300을 쇼핑몰의 300mL 옵션에 연결해 변경 수량을 표시합니다.',
      task: '상품 코드가 일치하므로 AI를 호출하지 않습니다.',
      question: '코드가 일치하는 300mL 재고만 8개에서 24개로 바꾸면 될까?',
      volume: 300
    },
    name: {
      evidence: source.textContent,
      description: match.textContent,
      task: taskText.textContent,
      question: result.querySelector('span').textContent,
      volume: 350
    },
    missing: {
      evidence: '',
      description: '아이보리색으로는 두 옵션을 구분할 수 없어 300mL와 350mL의 재고를 모두 그대로 둡니다.',
      task: '상품명에서 확인한 색상만 알려 주고 용량은 미상으로 남깁니다.',
      question: '두 옵션의 수량을 그대로 두고 협력사에 어느 용량의 재고인지 물어볼까?',
      volume: null
    },
    confirmed: {
      evidence: '',
      description: '“24개는 300mL 머그 재고입니다”라는 회신을 보고 담당자가 선택한 300mL의 변경안을 표시합니다.',
      task: 'AI가 상품명에서 찾은 정보는 ‘아이보리’뿐입니다. 용량은 협력사가 확인했습니다.',
      question: '협력사의 답변을 근거로 300mL 재고만 24개로 바꿔도 될까?',
      volume: 300
    }
  };

  function showScenario(key) {
    const { evidence, description, volume, task, question } = scenarios[key];
    const confirmed = key === 'confirmed';
    for (const button of routes.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.route === (confirmed ? 'missing' : key)));
    }
    source.hidden = !evidence;
    source.textContent = evidence;
    match.textContent = description;
    taskText.textContent = task;
    for (const option of stock.querySelectorAll('.ho-option')) {
      const selected = Number(option.dataset.volume) === volume;
      option.classList.toggle('is-target', selected);
      const before = option.dataset.volume === '300' ? 8 : 12;
      option.querySelector('span').textContent = before + (selected ? '개 → 24개' : '개 유지');
    }
    result.querySelector('strong').textContent = volume ? '변경안' : '변경 보류';
    result.querySelector('span').textContent = question;
    reply.hidden = key !== 'missing' && !confirmed;
    reply.textContent = confirmed ? '회신 전으로 돌아가기' : '협력사 회신 보기';
    reply.setAttribute('aria-expanded', String(confirmed));
  }

  for (const button of routes.querySelectorAll('button')) {
    button.addEventListener('click', () => showScenario(button.dataset.route));
  }
  reply.addEventListener('click', () => {
    showScenario(reply.getAttribute('aria-expanded') === 'true' ? 'missing' : 'confirmed');
  });
  routes.hidden = false;
});

document.addEventListener('DOMContentLoaded', () => {
  const bench = document.querySelector('.ho-workbench');
  const controls = bench.querySelector('.ho-pack-controls');
  const button = controls.querySelector('button');
  const access = controls.querySelector('input');
  const program = bench.querySelector('.ho-program p');
  const lookup = program.textContent;
  const reply = bench.querySelector('.ho-reply p');
  const judgment = bench.querySelector('.ho-judgment p');
  const initialReply = reply.textContent;
  const initialQuestion = judgment.textContent;
  let packed = false;

  function updatePacking() {
    bench.querySelector('.ho-extra-cup').classList.toggle('is-packed', packed);
    bench.querySelector('.ho-camera svg').setAttribute('aria-label', packed
      ? '포장 상자 양쪽에 머그가 한 개씩 놓여 있습니다.'
      : '두 칸짜리 포장 상자 왼쪽에만 머그 한 개가 놓여 있습니다.');
    bench.querySelector('.ho-camera b').textContent = packed ? '2개' : '1개';
    button.textContent = packed ? '머그 1개 꺼내기' : '머그 1개 더 담기';
    bench.querySelector('.ho-ticket dl').hidden = !access.checked;
    bench.querySelector('.ho-ticket p').hidden = access.checked;
    program.textContent = access.checked
      ? lookup
      : '작업자에게 조회 권한이 없어 주문 D의 상세 정보를 가져오지 않습니다.';
    if (!access.checked) {
      reply.textContent = '“상자에 머그가 ' + (packed ? '두' : '한') +
        ' 개 보여요. 주문 수량과 출고 시각은 조회할 수 없어요.”';
      judgment.textContent = '상자를 닫기 전에 조회 권한이 있는 담당자에게 상품과 수량, 출고 시각을 확인했나?';
      return;
    }
    reply.textContent = packed
      ? '“이제 두 개가 보여요. 주문 수량과 맞아요. 오늘 오후 6시까지 출고할 주문이에요.”'
      : initialReply;
    judgment.textContent = packed
      ? '두 제품의 라벨에 모두 350mL라고 적혀 있나? 깨진 곳은 없는지 확인했나?'
      : initialQuestion;
  }

  button.addEventListener('click', () => {
    packed = !packed;
    updatePacking();
  });
  access.addEventListener('change', updatePacking);
  updatePacking();
  controls.hidden = false;
});

document.addEventListener('DOMContentLoaded', () => {
  const campaign = document.querySelector('.ho-campaign');
  const offers = campaign.querySelector('.ho-offers');
  const budget = campaign.querySelector('#shipping-budget');
  const headline = campaign.querySelector('.ho-banner strong span');
  const push = campaign.querySelector('.ho-push span');
  const task = campaign.querySelector('.ho-task p');
  const decision = campaign.querySelector('.ho-decision');
  const drafts = {
    1: { headline: headline.textContent, push: push.textContent, task: task.textContent },
    2: {
      headline: '두 개 이상 사면',
      push: '이번 주말엔 아이보리 머그를 두 개 이상 사면 무료로 보내 드려요.',
      task: '두 개 이상 사야 무료라는 조건이 배너와 앱 알림에 모두 드러나게 씁니다.'
    }
  };
  const pastOrders = [{ quantity: 1, orders: 70 }, { quantity: 2, orders: 30 }];
  const fee = 3000;
  const won = value => value.toLocaleString('ko-KR') + '원';

  function updateSpend() {
    const minimum = Number(offers.querySelector('[aria-pressed="true"]').dataset.minimum);
    const count = pastOrders.reduce((sum, row) => sum + (row.quantity >= minimum ? row.orders : 0), 0);
    const cost = count * fee;
    const balance = budget.valueAsNumber - cost;
    campaign.querySelector('[data-cost]').textContent = won(cost);
    const summary = balance < 0 ? '예산이 ' + won(-balance) + ' 부족합니다.'
      : balance > 0 ? '예산이 ' + won(balance) + ' 남습니다.' : '예산과 정확히 맞습니다.';
    campaign.querySelector('[data-formula]').textContent =
      '지난 주문 중 ' + count + '건에 ' + won(fee) + '씩 지원하면 ' + won(cost) + '입니다. ' + summary;
    campaign.querySelector('output').value = won(budget.valueAsNumber);
    budget.setAttribute('aria-valuetext', won(budget.valueAsNumber));
    decision.querySelector('strong').textContent = balance < 0 ? '예산 초과' : '승인 대기';
    let question;
    if (budget.valueAsNumber < fee) {
      question = '배송비 예산을 확보할 때까지 행사를 미룰까?';
    } else if (balance < 0) {
      question = '기존 구매자에게만 무료 배송 쿠폰을 줄까?';
    } else if (minimum === 2) {
      question = '한 개만 더 사려는 고객은 혜택에서 빠져도 될까?';
    } else {
      question = '한 개만 사도 무료로 보내는 행사를 승인할까?';
    }
    decision.querySelector('span').textContent = question;
  }

  for (const button of offers.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const minimum = Number(button.dataset.minimum);
      for (const item of offers.querySelectorAll('button')) {
        item.setAttribute('aria-pressed', String(item === button));
      }
      campaign.classList.toggle('is-pair', minimum === 2);
      headline.textContent = drafts[minimum].headline;
      push.textContent = drafts[minimum].push;
      task.textContent = drafts[minimum].task;
      updateSpend();
    });
  }
  budget.addEventListener('input', updateSpend);
  updateSpend();
  offers.hidden = false;
  budget.hidden = false;
});

document.addEventListener('DOMContentLoaded', () => {
  const simulator = document.querySelector('.ho-sim');
  const shipped = simulator.querySelector('#shipped');
  const promised = simulator.querySelector('#promised');
  const remaining = simulator.querySelector('#remaining');
  const idle = simulator.querySelector('#idle');
  const presets = simulator.querySelectorAll('[data-order]');
  const result = simulator.querySelector('.ho-result');

  const investigationThreshold = 24;

  function assess(order) {
    if (shipped.checked) {
      const elapsed = idle.valueAsNumber;
      if (elapsed >= investigationThreshold) {
        const excess = elapsed - investigationThreshold;
        return {
          status: '배송 정체 조사',
          reason: excess === 0
            ? '새 배송 기록 없이 정확히 24시간이 지나 조사 대상에 포함합니다.'
            : '새 배송 기록이 ' + elapsed + '시간째 없습니다. 조사 기준인 24시간을 ' + excess + '시간 넘겼습니다.',
          task: order === 'C'
            ? '택배사의 마지막 기록은 17일 밤 9시입니다. 이후 이동 내역과 현재 위치를 확인할 질문을 정리합니다.'
            : '택배사의 마지막 스캔 기록을 찾고 현재 위치와 이후 이동 내역을 확인할 질문을 정리합니다.',
          judgment: '기록만으로는 분실을 확정할 수 없습니다. 택배사에 위치를 묻고 고객에게 조사 중이라고 알릴까?'
        };
      }
      return {
        status: '정상',
        reason: (elapsed === 0 ? '방금 배송 기록이 들어왔습니다.' : '마지막 기록 이후 ' + elapsed + '시간이 지났습니다.') +
          ' 조사 기준까지 ' + (investigationThreshold - elapsed) + '시간 남았습니다.',
        task: '배송 기록이 끊긴 지 24시간이 되기 전에는 AI에 조사를 맡기지 않습니다.',
        judgment: '다른 이상 징후가 없다면 다음 배송 기록을 기다려도 될까?'
      };
    }
    if (!promised.checked) {
      return {
        status: '정보 부족',
        reason: '미출고 주문에 약속 시각이 없어 지연 여부를 계산할 수 없습니다.',
        task: '주문서와 판매자 기록에서 출고 약속을 찾습니다. 근거가 없으면 시각을 미상으로 남깁니다.',
        judgment: '지연 판정을 미루고 판매자에게 고객과 약속한 출고 시각을 확인할까?'
      };
    }
    const hoursLeft = remaining.valueAsNumber;
    if (hoursLeft < 0) {
      return {
        status: '출고 약속 위반',
        reason: '출고 약속을 ' + (-hoursLeft) + '시간 넘겼지만 아직 출고 기록이 없습니다.',
        task: '협력사 기록에서 지연 사유와 새 출고 예정 시각을 찾고, 근거가 없는 항목은 따로 표시합니다.',
        judgment: '새 출고 시각이 확인되기 전에 지연 사실부터 고객에게 알릴까? 보상 기준에 해당하나?'
      };
    }
    const followUp = {
      B: '제작 기간이 남아 있으니 경보를 보류하고 22일 오후 6시에 다시 확인할까?',
      D: '머그 두 개를 오늘 오후 6시까지 보낼 수 있나? 약속 시각에 출고 기록을 다시 확인할까?'
    };
    return {
      status: '정상',
      reason: hoursLeft === 0
        ? '지금이 약속 시각입니다. 이 시각을 넘긴 뒤에도 미출고일 때만 위반으로 분류합니다.'
        : '출고 약속까지 ' + hoursLeft + '시간 남아 있어 경보를 보류합니다.',
      task: '아직 출고 약속을 넘기지 않아 AI에 지연 조사를 맡기지 않습니다.',
      judgment: followUp[order] || (hoursLeft === 0
        ? '방금 출고 처리한 건이 있는지 확인할까?'
        : '출고 약속에 맞춰 진행 중이라면 약속 시각에 다시 확인해도 될까?')
    };
  }

  function render(preset) {
    for (const button of presets) button.setAttribute('aria-pressed', String(button === preset));
    promised.closest('label').hidden = shipped.checked;
    remaining.closest('.ho-slider').hidden = shipped.checked || !promised.checked;
    idle.closest('.ho-slider').hidden = !shipped.checked;
    for (const slider of [remaining, idle]) {
      const hours = slider.value + '시간';
      slider.setAttribute('aria-valuetext', hours);
      simulator.querySelector('output[for="' + slider.id + '"]').value = hours;
    }
    const order = preset?.dataset.order;
    const { status, reason, task, judgment } = assess(order);
    result.querySelector('.ho-program span').textContent = order ? '주문 ' + order : '직접 바꾼 조건';
    result.querySelector('strong').textContent = status;
    result.querySelector('.ho-program p').textContent = reason;
    result.querySelector('.ho-task p').textContent = task;
    result.querySelector('.ho-judgment p').textContent = judgment;
  }

  function selectOrder(button) {
    const data = button.dataset;
    shipped.checked = data.idle !== undefined;
    promised.checked = data.remaining !== undefined;
    remaining.value = data.remaining ?? '0';
    idle.value = data.idle ?? '0';
    render(button);
  }

  for (const button of presets) button.addEventListener('click', () => selectOrder(button));
  simulator.addEventListener('input', () => render());
  selectOrder(presets[0]);
  simulator.hidden = false;
});
