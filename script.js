const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

function formatDate(date) {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

function calcAge() {
  const birthdateVal = document.getElementById('birthdate').value;
  if (!birthdateVal) {
    alert('生年月日を入力してください。');
    return;
  }

  const birthdate = new Date(birthdateVal);
  const basedateVal = document.getElementById('basedate').value;
  const basedate = basedateVal ? new Date(basedateVal) : new Date();

  if (birthdate > basedate) {
    alert('生年月日が基準日より未来になっています。');
    return;
  }

  let years = basedate.getFullYear() - birthdate.getFullYear();
  let months = basedate.getMonth() - birthdate.getMonth();
  let days = basedate.getDate() - birthdate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(basedate.getFullYear(), basedate.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  const kazoe = years + 1;

  const nextBirthday = new Date(basedate.getFullYear(), birthdate.getMonth(), birthdate.getDate());
  if (nextBirthday <= basedate) {
    nextBirthday.setFullYear(basedate.getFullYear() + 1);
  }
  const daysToNext = Math.ceil((nextBirthday - basedate) / (1000 * 60 * 60 * 24));

  const totalDays = Math.floor((basedate - birthdate) / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor((basedate - birthdate) / (1000 * 60 * 60));

  document.getElementById('age-full').textContent = `${years}歳`;
  document.getElementById('age-kazoe').textContent = `${kazoe}歳`;
  document.getElementById('age-next').textContent = `${daysToNext}日`;
  document.getElementById('age-detail').textContent = `${years}歳 ${months}ヶ月 ${days}日`;
  document.getElementById('age-weekday').textContent = `${WEEKDAYS[birthdate.getDay()]}曜日`;
  document.getElementById('age-days').textContent = `${totalDays.toLocaleString()}日`;
  document.getElementById('age-hours').textContent = `${totalHours.toLocaleString()}時間`;

  document.getElementById('age-result').style.display = 'block';
}

function calcDays() {
  const startVal = document.getElementById('start-date').value;
  const endVal = document.getElementById('end-date').value;

  if (!startVal || !endVal) {
    alert('開始日と終了日を入力してください。');
    return;
  }

  const start = new Date(startVal);
  const end = new Date(endVal);

  if (start > end) {
    alert('開始日が終了日より後になっています。');
    return;
  }

  const totalDays = Math.floor((end - start) / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  const totalYears = end.getFullYear() - start.getFullYear();

  let businessDays = 0;
  const current = new Date(start);
  while (current < end) {
    const dow = current.getDay();
    if (dow !== 0 && dow !== 6) businessDays++;
    current.setDate(current.getDate() + 1);
  }

  document.getElementById('days-total').textContent = `${totalDays.toLocaleString()}日`;
  document.getElementById('days-weeks').textContent = `${totalWeeks.toLocaleString()}週`;
  document.getElementById('days-business').textContent = `${businessDays.toLocaleString()}日`;
  document.getElementById('days-months').textContent = `約${totalMonths}ヶ月`;
  document.getElementById('days-years').textContent = `約${totalYears}年`;
  document.getElementById('days-start-weekday').textContent = `${WEEKDAYS[start.getDay()]}曜日`;
  document.getElementById('days-end-weekday').textContent = `${WEEKDAYS[end.getDay()]}曜日`;

  document.getElementById('days-result').style.display = 'block';
}

function calcAdd() {
  const baseVal = document.getElementById('add-base').value;
  const addDays = parseInt(document.getElementById('add-days').value);

  if (!baseVal) {
    alert('基準日を入力してください。');
    return;
  }
  if (isNaN(addDays)) {
    alert('加算する日数を入力してください。');
    return;
  }

  const base = new Date(baseVal);
  const result = new Date(base);
  result.setDate(result.getDate() + addDays);

  document.getElementById('add-result-date').textContent = formatDate(result);
  document.getElementById('add-result-weekday').textContent = `${WEEKDAYS[result.getDay()]}曜日`;
  document.getElementById('add-result-days').textContent = `${addDays > 0 ? '+' : ''}${addDays}日`;

  document.getElementById('add-result').style.display = 'block';
}

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

const today = new Date().toISOString().split('T')[0];
document.getElementById('basedate').value = today;
document.getElementById('end-date').value = today;
document.getElementById('add-base').value = today;