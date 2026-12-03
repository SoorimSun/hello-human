document.addEventListener('DOMContentLoaded', () => {
  const lab = document.querySelector('#infra-lab');
  if (!lab) return;

  const controls = lab.querySelector('fieldset');
  const rowTemplate = lab.querySelector('.infra-lanes li').cloneNode(true);
  const inputs = Array.from(controls.querySelectorAll('input'));

  function planJobs(count, capacity, development, preparation, testing) {
    return Array.from({ length: count }, (_, index) => {
      const wait = Math.floor(index / capacity) * (preparation + testing);
      return {
        dev: development,
        wait,
        prep: preparation,
        test: testing,
        finish: development + wait + preparation + testing,
      };
    });
  }

  function showSchedule(kind, jobs, scale) {
    const schedule = lab.querySelector('[data-schedule="' + kind + '"]');
    schedule.querySelector('[data-duration]').textContent = jobs.at(-1).finish + '분';
    schedule.querySelector('[data-total-wait]').textContent = jobs.reduce((sum, job) => sum + job.wait, 0) + '분';
    const rows = jobs.map((job, index) => {
      const row = rowTemplate.cloneNode(true);
      const name = '작업 ' + (index + 1);
      const description = name + ', 개발 ' + job.dev + '분, 대기 ' + job.wait + '분, 준비 ' +
        job.prep + '분, 테스트 ' + job.test + '분, ' + job.finish + '분에 완료';
      row.setAttribute('aria-label', description);
      row.title = description;
      row.querySelector('span').textContent = name;
      row.querySelector('b').textContent = job.finish + '분';
      for (const stage of ['dev', 'wait', 'prep', 'test']) {
        row.querySelector('.seg-' + stage).style.width = (job[stage] / scale * 100) + '%';
      }
      return row;
    });
    schedule.querySelector('.infra-lanes').replaceChildren(...rows);
  }

  function update() {
    const values = {};
    for (const input of inputs) {
      values[input.name] = input.valueAsNumber;
      const display = input.value + input.dataset.unit;
      input.setAttribute('aria-valuetext', display);
      input.labels[0].parentElement.querySelector('output').value = display;
    }

    const shared = planJobs(values.agents, 1, values.dev, 0, values.test);
    const dedicated = planJobs(values.agents, values.slots, values.dev, values.prep, values.test);
    const sharedTime = shared.at(-1).finish;
    const dedicatedTime = dedicated.at(-1).finish;
    const scale = Math.max(sharedTime, dedicatedTime);
    showSchedule('shared', shared, scale);
    showSchedule('dedicated', dedicated, scale);

    const difference = sharedTime - dedicatedTime;
    const percentage = (Math.abs(difference) * 100 / sharedTime).toFixed(1);
    let headline = '두 환경의 완료 시간이 같습니다';
    let comparison = '공유 환경과의 차이 0%';
    if (difference !== 0) {
      const faster = difference > 0;
      headline = '독립 환경에서 ' + Math.abs(difference) + (faster ? '분 단축' : '분 더 소요');
      comparison = '공유 환경보다 ' + percentage + (faster ? '% 짧습니다.' : '% 깁니다.');
    }
    lab.querySelector('[data-difference]').textContent = headline;
    lab.querySelector('[data-rate]').textContent = comparison;
  }

  controls.addEventListener('input', update);
  update();
  controls.hidden = false;
});
