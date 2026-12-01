document.addEventListener('DOMContentLoaded', () => {
  const calculator = document.getElementById('sql-cost');
  if (!calculator) return;

  const controls = calculator.querySelector('fieldset');
  const fields = controls.elements;
  const totals = Object.fromEntries([...calculator.querySelectorAll('[data-cost]')]
    .map(element => [element.dataset.cost, element]));
  const chart = calculator.querySelector('.completion-cost-bars');
  const number = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });
  const won = value => number.format(value) + '원';

  function update() {
    if ([...fields].some(input => !input.validity.valid)) {
      Object.values(totals).forEach(output => { output.textContent = '·'; });
      totals.detail.textContent = '시간은 소수 첫째 자리까지, 금액은 원 단위로 입력해 주세요. 건당 비용을 계산하려면 월 완료 건수가 1~10,000 사이의 정수여야 합니다.';
      chart.hidden = true;
      return;
    }

    const hourly = fields.hourly.valueAsNumber;
    const baseline = fields.baseline.valueAsNumber * hourly;
    const labor = fields.assisted.valueAsNumber * hourly;
    const monthlySeat = fields.monthlySeat.valueAsNumber;
    const monthlyJobs = fields.monthlyJobs.valueAsNumber;
    const seatPerJob = Math.round(monthlySeat / monthlyJobs);
    const infra = fields.infra.valueAsNumber;
    const assisted = labor + seatPerJob + infra;
    const saved = Math.round((baseline - assisted) * 10) / 10;
    const timeSaved = Math.round((fields.baseline.valueAsNumber - fields.assisted.valueAsNumber) * 10) / 10;
    const limit = Math.round((baseline - labor - infra) * 10) / 10;

    totals.baseline.textContent = won(baseline);
    totals.assisted.textContent = won(assisted);
    totals.delta.textContent = saved === 0 ? '차이 없음' : won(Math.abs(saved)) + (saved > 0 ? ' 절감' : ' 증가');
    if (baseline === 0) {
      totals.rate.textContent = '기준 비용 0원 · 산출 불가';
    } else if (saved === 0) {
      totals.rate.textContent = '0%';
    } else {
      const percent = Math.abs(saved) / baseline * 100;
      const rate = percent < 0.05 ? '0.1% 미만' : number.format(percent) + '%';
      totals.rate.textContent = rate + (saved > 0 ? ' 감소' : ' 증가');
    }
    totals.time.textContent = timeSaved === 0 ? '차이 없음' : number.format(Math.abs(timeSaved)) + (timeSaved > 0 ? '시간 절약' : '시간 추가');
    totals.limit.textContent = limit >= 0 ? won(limit) : '구독료가 0원이어도 초과';
    totals.detail.textContent = `한 건에 든 비용은 인건비 ${won(labor)}, 구독료 ${won(seatPerJob)}(월 ${won(monthlySeat)} ÷ ${number.format(monthlyJobs)}건), 추가 인프라 ${won(infra)}의 합입니다.`;
    const scale = Math.max(baseline, assisted, 1);
    const amounts = { baseline, labor, model: seatPerJob, infra };
    for (const bar of chart.querySelectorAll('[data-bar]')) {
      bar.style.width = (amounts[bar.dataset.bar] / scale * 100) + '%';
    }
    chart.hidden = false;
  }

  controls.disabled = false;
  controls.addEventListener('input', update);
  update();
});
