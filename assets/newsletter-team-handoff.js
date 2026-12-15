document.addEventListener('DOMContentLoaded', () => {
  const request = document.getElementById('handoff-request');
  const messages = document.querySelectorAll('#handoff-log li');
  const reply = document.getElementById('handoff-reply');

  for (const panel of document.querySelectorAll('.handoff-records')) {
    const button = panel.querySelector('button');
    const status = panel.querySelector('[role="status"]');
    const fallback = panel.querySelector('textarea');
    button.hidden = false;
    button.addEventListener('click', async () => {
      const records = [...messages];
      if (panel.contains(reply)) records.push(reply);
      const text = request.textContent + '\n\n' + records.map(row => row.textContent).join('\n');
      try {
        await navigator.clipboard.writeText(text);
        fallback.hidden = true;
        status.textContent = '복사했습니다. AI의 새 대화에 붙여 넣으세요.';
      } catch {
        fallback.value = text;
        fallback.hidden = false;
        fallback.focus();
        fallback.select();
        status.textContent = '요청문과 기록을 선택했습니다. 기기의 복사 기능을 이용하세요.';
      }
    });
  }
});
