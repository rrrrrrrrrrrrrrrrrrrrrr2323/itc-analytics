// js/charts.js
(function () {
  const accent  = '#63b3ed';
  const accent2 = '#f6ad55';
  const accent3 = '#68d391';
  const accent4 = '#fc8181';
  const accent5 = '#b794f4';
  const instagram = '#e1306c';

  const defaults = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#161a28',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        titleColor: '#e8eaf2',
        bodyColor: '#7a82a0',
        padding: 12,
        cornerRadius: 8,
      }
    }
  };

  // ── Subscribers Line Chart ──
  const subsCtx = document.getElementById('subscribersChart');
  if (subsCtx) {
    const gradient = subsCtx.getContext('2d').createLinearGradient(0, 0, 0, 200);
    gradient.addColorStop(0, 'rgba(99,179,237,0.3)');
    gradient.addColorStop(1, 'rgba(99,179,237,0)');

    new Chart(subsCtx, {
      type: 'line',
      data: {
        labels: DATA.subscribers.labels,
        datasets: [{
          data: DATA.subscribers.values,
          borderColor: accent,
          borderWidth: 2.5,
          backgroundColor: gradient,
          fill: true,
          tension: 0.45,
          pointBackgroundColor: accent,
          pointRadius: 4,
          pointHoverRadius: 7,
        }]
      },
      options: {
        ...defaults,
        scales: {
          x: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#7a82a0', font: { size: 12 } }
          },
          y: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#7a82a0', font: { size: 12 } }
          }
        }
      }
    });
  }

  // ── Content Type Doughnut ──
  const ctCtx = document.getElementById('contentTypeChart');
  if (ctCtx) {
    new Chart(ctCtx, {
      type: 'doughnut',
      data: {
        labels: DATA.contentTypes.labels,
        datasets: [{
          data: DATA.contentTypes.values,
          backgroundColor: [accent, instagram, accent2, accent5],
          borderWidth: 0,
          hoverOffset: 8,
        }]
      },
      options: {
        ...defaults,
        cutout: '68%',
        plugins: {
          ...defaults.plugins,
          legend: {
            display: true,
            position: 'bottom',
            labels: {
              color: '#7a82a0',
              padding: 14,
              font: { size: 12 },
              usePointStyle: true,
              pointStyleWidth: 8,
            }
          }
        }
      }
    });
  }

  // ── Activity Bar Chart ──
  const actCtx = document.getElementById('activityChart');
  if (actCtx) {
    new Chart(actCtx, {
      type: 'bar',
      data: {
        labels: DATA.activity.labels,
        datasets: [{
          data: DATA.activity.values,
          backgroundColor: DATA.activity.values.map((v, i) => i === 3 ? accent : 'rgba(99,179,237,0.25)'),
          borderRadius: 6,
          borderSkipped: false,
        }]
      },
      options: {
        ...defaults,
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#7a82a0', font: { size: 12 } }
          },
          y: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#7a82a0', font: { size: 12 } }
          }
        }
      }
    });
  }

  // ── Sentiment Chart ──
  const sentCtx = document.getElementById('sentimentChart');
  if (sentCtx) {
    new Chart(sentCtx, {
      type: 'bar',
      data: {
        labels: ['Instagram', '2GIS'],
        datasets: [
          { label: 'Позитив',  data: [62, 74], backgroundColor: accent3, borderRadius: 4, },
          { label: 'Нейтраль', data: [24, 15], backgroundColor: '#667080', borderRadius: 4, },
          { label: 'Негатив',  data: [14, 11], backgroundColor: accent4,  borderRadius: 4, },
        ]
      },
      options: {
        ...defaults,
        indexAxis: 'y',
        scales: {
          x: {
            stacked: true,
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#7a82a0', font: { size: 11 } }
          },
          y: {
            stacked: true,
            grid: { display: false },
            ticks: { color: '#7a82a0', font: { size: 12 } }
          }
        },
        plugins: {
          ...defaults.plugins,
          legend: {
            display: true,
            position: 'bottom',
            labels: { color: '#7a82a0', font: { size: 11 }, usePointStyle: true }
          }
        }
      }
    });
  }

  // ── Gauge (Engagement) — mini doughnut ──
  const gaugeCtx = document.getElementById('gaugeChart');
  if (gaugeCtx) {
    new Chart(gaugeCtx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [3.8, 10 - 3.8],
          backgroundColor: [accent, 'rgba(255,255,255,0.05)'],
          borderWidth: 0,
        }]
      },
      options: {
        cutout: '78%',
        rotation: -90,
        circumference: 180,
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { display: false }, tooltip: { enabled: false } }
      }
    });
  }
})();
