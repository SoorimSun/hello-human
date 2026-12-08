document.addEventListener('DOMContentLoaded', () => {
  const copyPanel = document.getElementById('practice-copy');
  const scoreForm = document.getElementById('practice-score');
  const feedback = scoreForm.querySelector('output');
  const expected = new Set(Array.from(
    document.querySelectorAll('[data-review-order]'),
    item => item.dataset.reviewOrder
  ));

  copyPanel.hidden = false;
  scoreForm.hidden = false;

  copyPanel.querySelector('button').addEventListener('click', async () => {
    const sections = [document.getElementById('practice-prompt').textContent];
    for (const table of document.querySelectorAll('#practice-inputs table')) {
      const lines = [table.caption.textContent];
      for (const row of table.rows) {
        lines.push(Array.from(row.cells, cell => cell.textContent).join('\t'));
      }
      sections.push(lines.join('\n'));
    }
    const request = sections.join('\n\n');
    const status = copyPanel.querySelector('[role="status"]');
    const fallback = copyPanel.querySelector('textarea');
    try {
      await navigator.clipboard.writeText(request);
      fallback.hidden = true;
      status.textContent = '복사했습니다. AI의 새 대화에 붙여 넣으세요.';
    } catch {
      fallback.value = request;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = '요청문과 표를 모두 선택했습니다. 기기의 복사 기능을 이용하세요.';
    }
  });

  scoreForm.addEventListener('change', () => { feedback.textContent = ''; });
  scoreForm.addEventListener('submit', event => {
    event.preventDefault();
    const selected = new Set(new FormData(scoreForm).getAll('order'));
    const missed = [...expected].filter(order => !selected.has(order));
    const extra = [...selected].filter(order => !expected.has(order));
    feedback.textContent = [
      '확인이 필요한 ' + expected.size + '건 중 ' + (expected.size - missed.length) + '건을 찾았습니다.',
      '놓친 주문 ' + (missed.join(', ') || '없음') + '.',
      '추가 확인이 필요 없는 주문을 고른 경우 ' + (extra.join(', ') || '없음') + '.'
    ].join(' ');
  });
});
