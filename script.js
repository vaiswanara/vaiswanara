document.addEventListener('DOMContentLoaded', function() {
    var dropdown = document.getElementById('playlistDropdown');
    var tableBody = document.getElementById('playlistTableBody');
    if (!dropdown || !tableBody) return;
    fetch('links.txt')
        .then(response => response.text())
        .then(data => {
            const rows = data.trim().split('\n').slice(1).map(row => row.split(',').map(field => field.trim()));
            const playlists = [...new Set(rows.map(row => row[0]))];
            playlists.forEach(playlist => {
                const option = document.createElement('option');
                option.value = playlist;
                option.textContent = playlist;
                dropdown.appendChild(option);
            });
            dropdown.addEventListener('change', function() {
                const selectedPlaylist = this.value;
                const filteredRows = rows.filter(row => row[0] === selectedPlaylist);
                tableBody.innerHTML = '';
                filteredRows.forEach((row) => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${row[1]}</td>
                        <td>${row[2] && /^[a-zA-Z0-9_-]{11}$/.test(row[2]) ? `<a href="https://www.youtube.com/embed/${row[2]}?autoplay=1&fs=1" target="_blank">Watch Video</a>` : ''}</td>
                        <td>${row[3] && row[3] !== 'none' ? `<a href="${row[3]}" target="_blank">PDF</a>` : ''}</td>
                    `;
                    tableBody.appendChild(tr);
                });
            });
        })
        .catch(error => console.error('Error fetching data:', error));
});

/* Hamburger menu (mobile only) */
document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.nav-menu');
    if (!nav) return;
    var btn = document.createElement('button');
    btn.className = 'hamburger-btn';
    btn.type = 'button';
    btn.textContent = '\u2630';
    btn.setAttribute('aria-label', 'Menu');
    btn.setAttribute('aria-expanded', 'false');
    var overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    nav.parentNode.insertBefore(btn, nav);
    function closeMenu() {
        nav.classList.remove('open');
        overlay.classList.remove('show');
        btn.textContent = '\u2630';
        btn.setAttribute('aria-expanded', 'false');
    }
    btn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        overlay.classList.toggle('show', open);
        btn.textContent = open ? '\u2715' : '\u2630';
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    overlay.addEventListener('click', closeMenu);
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
});
