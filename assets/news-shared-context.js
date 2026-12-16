document.addEventListener('DOMContentLoaded', () => {
  const byId = id => document.getElementById(id);

  function setupPolicy() {
    const phase = byId('phase');
    const sent = byId('sent');
    const cancelled = byId('cancelled');
    const refunded = byId('refunded');

    function update() {
      const history = [];
      if (cancelled.checked) history.push('취소 이력 있음');
      if (refunded.checked) history.push('환불 이력 있음');
      const blocked = history.length > 0 || sent.checked;
      const before = !blocked && phase.value === 'paid';
      const after = before || (!blocked && phase.value === 'packing');

      byId('condition').textContent = [
        phase.selectedOptions[0].textContent,
        sent.checked ? '출고 지시 후' : '출고 지시 전',
        ...(history.length ? history : ['취소와 환불 이력 없음'])
      ].join(' · ');
      for (const [id, allowed] of [['before', before], ['after', after]]) {
        byId(id).textContent = allowed ? '취소 가능' : '취소 불가';
        byId(id).classList.toggle('allowed', allowed);
      }

      let reason;
      if (history.length) {
        reason = refunded.checked
          ? '이미 환불한 주문입니다. 두 정책 모두 새로 취소하거나 환불하지 않습니다.'
          : '이미 취소한 주문입니다. 취소 요청을 다시 처리하지 않고 기존 환불 진행 상황을 확인합니다.';
      } else if (sent.checked) {
        reason = sent.disabled
          ? '출고 지시가 이미 내려간 단계입니다. 두 정책 모두 취소를 거절합니다.'
          : '화면 표시가 바뀌기 전에 출고 지시가 내려갔습니다. 두 정책 모두 실제 지시 기록을 우선해 취소를 거절합니다.';
      } else if (before) {
        reason = '결제를 마쳤고 아직 출고 지시가 없습니다. 두 정책 모두 취소할 수 있습니다.';
      } else {
        reason = '아직 창고에 출고 지시를 보내지 않았습니다. 변경 정책에서는 상품 준비가 시작된 뒤에도 취소할 수 있습니다.';
      }
      byId('reason').textContent = reason;
    }

    function selectPhase() {
      // Later phases imply dispatch even if the reader never checked the box.
      sent.disabled = !['paid', 'packing'].includes(phase.value);
      sent.checked = sent.disabled;
      update();
    }

    phase.addEventListener('change', selectPhase);
    for (const input of [sent, cancelled, refunded]) input.addEventListener('change', update);
    byId('reset-policy').addEventListener('click', () => {
      phase.value = 'packing';
      cancelled.checked = refunded.checked = false;
      selectPhase();
    });
    byId('policy').querySelector('.controls').hidden = false;
    byId('reset-policy').hidden = false;
    selectPhase();
  }

  function setupCalculator() {
    const controls = byId('calculator').querySelector('.sliders');
    const inputs = controls.querySelectorAll('input');
    const hours = minutes => {
      const value = minutes / 60;
      return minutes > 0 && value < 0.05 ? minutes + '분' : value.toFixed(1) + '시간';
    };

    function update() {
      const values = {};
      for (const input of inputs) {
        values[input.id] = input.valueAsNumber;
        const label = input.value + input.dataset.unit;
        input.setAttribute('aria-valuetext', label);
        controls.querySelector('output[for="' + input.id + '"]').value = label;
      }
      const { jobs, targets, repeat, writing, follow } = values;
      const original = jobs * targets * repeat;
      const shared = jobs * (writing + targets * follow);
      const change = original - shared;
      const difference = Math.abs(change);
      const percent = (100 * difference / original).toFixed(1);

      byId('original').textContent = hours(original);
      byId('shared').textContent = hours(shared);
      byId('monthly-label').textContent = change > 0 ? '한 달에 아끼는 시간'
        : change < 0 ? '한 달에 더 드는 시간' : '한 달에 드는 시간 차이';
      byId('monthly').textContent = hours(difference);
      byId('yearly').textContent = change === 0
        ? '두 방식에 드는 시간이 같습니다.'
        : '설명 시간 ' + percent + '% ' + (change > 0 ? '감소' : '증가')
          + ' (연간 ' + hours(difference * 12) + (change > 0 ? ' 절약)' : ' 추가)');
      byId('math').textContent = `매번 설명하면 ${jobs}건 × ${targets}회 × ${repeat}분입니다. 공유하면 ${jobs}건 × (${writing}분 + ${targets}회 × ${follow}분)입니다.`;
    }

    controls.addEventListener('input', update);
    byId('reset-time').addEventListener('click', () => {
      for (const input of inputs) input.value = input.defaultValue;
      update();
    });
    controls.hidden = false;
    byId('reset-time').hidden = false;
    update();
  }

  setupPolicy();
  setupCalculator();
  for (const button of document.querySelectorAll('[data-copy]')) {
    if (!navigator.clipboard?.writeText) continue;
    const label = button.textContent;
    button.hidden = false;
    button.addEventListener('click', async () => {
      const block = byId(button.dataset.copy);
      try {
        await navigator.clipboard.writeText(block.textContent);
        button.textContent = '복사했습니다';
      } catch {
        window.getSelection().selectAllChildren(block);
        button.textContent = '직접 복사해 주세요';
      }
      setTimeout(() => { button.textContent = label; }, 2400);
    });
  }
});
