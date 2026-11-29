document.addEventListener('DOMContentLoaded', () => {
  const model = document.getElementById('product-recovery');
  if (!model) return;

  const controls = model.querySelector('[data-recovery-controls]');
  const interruption = controls.querySelector('[name="interruption"]');
  const registration = controls.querySelector('[name="registration"]');
  const rules = Array.from(model.querySelectorAll('[data-recovery-rule]'));
  const stages = model.querySelectorAll('[data-recovery-stage]');
  const count = model.querySelector('[data-recovery-count]');

  function showRecovery() {
    const needsLookup = interruption.value === 'response-lost';
    registration.parentElement.hidden = !needsLookup;
    registration.disabled = !needsLookup;
    const ruleName = needsLookup ? registration.value : interruption.value;
    const selectedRule = rules.find(rule => rule.dataset.recoveryRule === ruleName);

    for (const rule of rules) rule.hidden = rule !== selectedRule;
    const completed = Number(selectedRule.dataset.completed);
    count.textContent = `전체 ${stages.length}단계 중 ${completed}단계 재사용`;
    stages.forEach((stage, index) => {
      let status = '대기';
      if (index < completed) status = '기록 재사용';
      if (index === completed) status = '재개 지점';
      if (index === 3 && needsLookup) status = selectedRule.dataset.registrationStatus;
      if (index === 4 && ruleName === 'unresolved') status = '보류';
      stage.textContent = status;
      stage.parentElement.classList.toggle('recovery-complete', index < completed);
    });
  }

  controls.addEventListener('change', showRecovery);
  showRecovery();
  model.dataset.interactive = '';
  controls.hidden = false;
  model.querySelector('[data-recovery-stages]').hidden = false;
  count.hidden = false;
});
