
document.addEventListener("DOMContentLoaded", function () {
  const ctx = document.getElementById('pendudukChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Sangkaragung', 'Budeng', 'Air Kuning', 'Yeh Kuning', 'Perancak'],
      datasets: [{
        label: 'Jumlah Penduduk',
        data: [3621, 1837, 5284, 3349, 4348],
        backgroundColor: ['#ff6f00','#d500f9','#00c853','#0091ea','#ff1744']
      }]
    },
    options: {
      responsive: true,
      plugins: {
        title: { display: true, text: 'Distribusi Penduduk Wilayah Kerja 2024' }
      }
    }
  });
});
