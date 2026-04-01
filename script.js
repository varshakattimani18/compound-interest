const principalSlider = document.getElementById('principal');
const rateSlider = document.getElementById('rate');
const yearsSlider = document.getElementById('years');

const principalText = document.getElementById('principalText');
const rateText = document.getElementById('rateText');
const yearsText = document.getElementById('yearsText');

const finalBalanceEl = document.getElementById('finalBalance');
const principalDisplayEl = document.getElementById('principalDisplay');
const interestEarnedEl = document.getElementById('interestEarned');

const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

let chart;

function compute() {
  const P = parseFloat(principalText.value);
  const r = parseFloat(rateText.value) / 100;
  const n = parseInt(yearsText.value);

  if (isNaN(P) || isNaN(r) || isNaN(n) || P <= 0 || r <= 0 || n <= 0) {
    finalBalanceEl.textContent = '—';
    principalDisplayEl.textContent = '—';
    interestEarnedEl.textContent = '—';
    return;
  }

  const labels = [];
  const compoundData = [];
  const principalData = [];

  for (let y = 0; y <= n; y++) {
    labels.push('Yr ' + y);
    compoundData.push(Math.round(P * Math.pow(1 + r, y)));
    principalData.push(P);
  }

  const final = compoundData[compoundData.length - 1];
  finalBalanceEl.textContent = fmt(final);
  principalDisplayEl.textContent = fmt(P);
  interestEarnedEl.textContent = fmt(final - P);

  if (chart) {
    chart.data.labels = labels;
    chart.data.datasets[0].data = compoundData;
    chart.data.datasets[1].data = principalData;
    chart.update();
  } else {
    chart = new Chart(document.getElementById('ciChart'), {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Balance',
            data: compoundData,
            borderColor: '#3266ad',
            backgroundColor: 'rgba(50,102,173,0.15)',
            fill: true,
            tension: 0.3,
            pointRadius: 0,
            borderWidth: 2
          },
          {
            label: 'Principal',
            data: principalData,
            borderColor: '#555',
            borderDash: [5, 4],
            fill: false,
            tension: 0,
            pointRadius: 0,
            borderWidth: 1.5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ' ' + fmt(ctx.parsed.y)
            }
          }
        },
        scales: {
          x: {
            ticks: { maxTicksLimit: 8, font: { size: 11 }, color: '#666' },
            grid: { display: false }
          },
          y: {
            ticks: {
              callback: (v) => '₹' + (v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v),
              font: { size: 11 },
              color: '#666'
            },
            grid: { color: 'rgba(255,255,255,0.05)' }
          }
        }
      }
    });
  }
}

principalSlider.addEventListener('input', () => {
  principalText.value = principalSlider.value;
  compute();
});

rateSlider.addEventListener('input', () => {
  rateText.value = rateSlider.value;
  compute();
});

yearsSlider.addEventListener('input', () => {
  yearsText.value = yearsSlider.value;
  compute();
});

principalText.addEventListener('input', () => {
  principalSlider.value = Math.min(principalText.value, 100000);
  compute();
});

rateText.addEventListener('input', () => {
  rateSlider.value = Math.min(rateText.value, 30);
  compute();
});

yearsText.addEventListener('input', () => {
  yearsSlider.value = Math.min(yearsText.value, 60);
  compute();
});

compute();