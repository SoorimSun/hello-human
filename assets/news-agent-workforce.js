document.addEventListener('DOMContentLoaded', () => {
  const inputs = document.getElementById('time-inputs');
  const results = document.querySelector('.time-results');
  const explanation = document.getElementById('time-explanation');
  const format = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 });

  function updateTime() {
    const invalid = inputs.querySelector('input:invalid');
    results.hidden = Boolean(invalid);
    if (invalid) {
      const label = invalid.labels[0].textContent.trim();
      explanation.textContent = label + '에 ' + invalid.min + '부터 ' + invalid.max + ' 사이의 정수를 입력하세요.';
      return;
    }

    const teams = document.getElementById('time-teams').valueAsNumber;
    const before = document.getElementById('time-before').valueAsNumber;
    const after = document.getElementById('time-after').valueAsNumber;
    const upkeep = document.getElementById('time-upkeep').valueAsNumber;
    const weeks = document.getElementById('time-weeks').valueAsNumber;
    const manual = teams * before;
    const review = teams * after;
    const assisted = review + upkeep;
    const saved = manual - assisted;
    const hours = saved * weeks / 60;

    document.getElementById('weekly-before').textContent = format.format(manual) + '분';
    document.getElementById('weekly-after').textContent = format.format(assisted) + '분';
    document.getElementById('weekly-saved').textContent = format.format(saved) + '분';
    document.getElementById('time-percent').textContent = format.format(saved / manual * 100) + '%';
    document.getElementById('year-saved').textContent = format.format(hours) + '시간';
    document.getElementById('days-saved').textContent = format.format(hours / 8) + '일';
    document.getElementById('manual-math').textContent = `${teams}개 팀 × 팀당 ${before}분`;
    document.getElementById('review-math').textContent =
      `${teams}개 팀 × 팀당 ${after}분 = 검토 ${format.format(review)}분. 여기에 주간 점검 ${format.format(upkeep)}분을 한 번 더합니다.`;
    document.getElementById('saving-math').textContent =
      `직접 취합 ${format.format(manual)}분 − 검토와 점검 ${format.format(assisted)}분`;
    if (saved < 0) {
      explanation.textContent = `이 조건에서는 초안 검토와 점검에 주당 ${format.format(-saved)}분이 더 듭니다. 연간 값은 ${weeks}회 기준입니다.`;
    } else if (saved === 0) {
      explanation.textContent = '이 조건에서는 두 방식에 드는 시간이 같습니다.';
    } else {
      explanation.textContent = `연간 절약 시간은 주당 ${format.format(saved)}분을 연 ${weeks}회로 환산한 값입니다.`;
    }
  }

  inputs.hidden = false;
  inputs.addEventListener('input', updateTime);
  updateTime();

  const prompt = document.getElementById('report-prompt');
  const button = document.getElementById('copy-report');
  const status = document.getElementById('copy-result');
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prompt.textContent.trim());
      status.textContent = '지침과 업무 기록 5건을 복사했습니다.';
    } catch {
      prompt.focus();
      const range = document.createRange();
      range.selectNodeContents(prompt);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = '선택한 지침과 자료를 직접 복사하세요.';
    }
  });
});
