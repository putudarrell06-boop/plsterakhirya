
document.addEventListener("DOMContentLoaded", function () {
  const ctx = document.getElementById('penyakitChart').getContext('2d');
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['DM', 'V APP', 'HT', 'Dyspepsia', 'Obs Febris', 'CC', 'ISPA', 'OA', 'Headache', 'Asma'],
      datasets: [{
        label: 'Kasus 2024',
        data: [1742,1572,1540,1230,1030,928,704,460,394,377],
        backgroundColor: ['#ff1744','#ff6f00','#fdd835','#00c853','#0091ea','#d500f9','#8e24aa','#43a047','#fb8c00','#546e7a']
      }]
    },
    options: {
      responsive: true,
      plugins: {
        title: { display: true, text: '10 Besar Penyakit Rawat Jalan 2024' }
      }
    }
  });
});
