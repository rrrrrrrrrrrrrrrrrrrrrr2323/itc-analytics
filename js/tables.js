// js/tables.js
(function () {
  const typeClass = { 'Фото': 'photo', 'Видео': 'video', 'Reels': 'reel', 'Stories': 'story' };

  // Top Posts
  const postsBody = document.getElementById('postsBody');
  if (postsBody) {
    DATA.topPosts.forEach((p, i) => {
      const cls = typeClass[p.type] || 'photo';
      const dateStr = new Date(p.date).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' });
      postsBody.insertAdjacentHTML('beforeend', `
        <tr>
          <td><span class="rank-num">#${i + 1}</span></td>
          <td>${p.desc}</td>
          <td><span class="badge badge--${cls}">${p.type}</span></td>
          <td>${p.likes.toLocaleString('ru')}</td>
          <td>${p.comments}</td>
          <td>${p.saves}</td>
          <td><strong>${p.reach.toLocaleString('ru')}</strong></td>
          <td style="color:var(--text-muted)">${dateStr}</td>
        </tr>
      `);
    });
  }

  // Competitors
  const compBody = document.getElementById('compBody');
  if (compBody) {
    DATA.competitors
      .sort((a, b) => b.subs - a.subs)
      .forEach(c => {
        const statusClass = c.isItc ? 'badge--itc' : 'badge--comp';
        const statusLabel = c.isItc ? '✦ Мы' : 'Конкурент';
        compBody.insertAdjacentHTML('beforeend', `
          <tr ${c.isItc ? 'style="background:rgba(99,179,237,0.03)"' : ''}>
            <td><strong>${c.name}</strong></td>
            <td>${c.subs.toLocaleString('ru')}</td>
            <td style="color:${c.er >= 3.5 ? 'var(--accent3)' : 'var(--text-muted)'}">${c.er}%</td>
            <td>${c.gis} ★</td>
            <td>${c.reviews}</td>
            <td><span class="badge ${statusClass}">${statusLabel}</span></td>
          </tr>
        `);
      });
  }
})();
