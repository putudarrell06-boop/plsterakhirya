
window.onload = function () {
  // Distribusi Penduduk per Desa
  new Chart(document.getElementById('chartPenduduk'), {
    type: 'bar',
    data: {
      labels: ['Sangkaragung', 'Budeng', 'Air Kuning', 'Yeh Kuning', 'Perancak'],
      datasets: [{
        label: 'Jumlah Penduduk',
        data: [3621, 1837, 5284, 3349, 4348],
        backgroundColor: ['#ff6f00','#d500f9','#00c853','#0091ea','#ff1744']
      }]
    }
  });

  // Komposisi Umur
  new Chart(document.getElementById('chartUmur'), {
    type: 'pie',
    data: {
      labels: ['0-4', '5-14', '15-44', '45-64', '65+'],
      datasets: [{
        data: [1147, 2409, 7269, 2250, 1114],
        backgroundColor: ['#ff1744','#ff9100','#00c853','#0091ea','#aa00ff']
      }]
    }
  });

  // Pendidikan
  new Chart(document.getElementById('chartPendidikan'), {
    type: 'bar',
    data: {
      labels: ['Tidak sekolah','SD','SMP','SMA','Diploma','Sarjana'],
      datasets: [{
        label: 'Jumlah',
        data: [381, 4817, 3220, 3029, 1029, 690],
        backgroundColor: ['#f44336','#ff9800','#4caf50','#2196f3','#9c27b0','#ffc107']
      }]
    }
  });

  // Pekerjaan
  new Chart(document.getElementById('chartPekerjaan'), {
    type: 'bar',
    data: {
      labels: ['Petani','Buruh','Nelayan','Wirausaha','PNS','Lainnya'],
      datasets: [{
        label: 'Jumlah',
        data: [2910, 2817, 1910, 1209, 890, 1270],
        backgroundColor: ['#00c853','#0091ea','#ff1744','#ff6f00','#aa00ff','#ffd600']
      }]
    },
    options: { indexAxis: 'y' }
  });

  // AKB
  new Chart(document.getElementById('chartAKB'), {
    type: 'line',
    data: {
      labels: ['2022','2023','2024'],
      datasets: [{
        label: 'AKB',
        data: [7, 6, 5],
        borderColor: '#d500f9',
        backgroundColor: '#d500f9'
      }]
    }
  });

  // DBD
  new Chart(document.getElementById('chartDBD'), {
    type: 'bar',
    data: {
      labels: ['Sangkaragung','Budeng','Air Kuning','Yeh Kuning','Perancak'],
      datasets: [{
        label: 'Kasus DBD',
        data: [23, 12, 45, 34, 18],
        backgroundColor: ['#ff1744','#ff9100','#00c853','#0091ea','#aa00ff']
      }]
    }
  });

  // Diare
  new Chart(document.getElementById('chartDiare'), {
    type: 'bar',
    data: {
      labels: ['Sangkaragung','Budeng','Air Kuning','Yeh Kuning','Perancak'],
      datasets: [{
        label: 'Kasus Diare',
        data: [34, 22, 29, 19, 27],
        backgroundColor: ['#0091ea','#ff1744','#00c853','#ff9100','#aa00ff']
      }]
    }
  });

  // Radar Indikator
  new Chart(document.getElementById('chartRadar'), {
    type: 'radar',
    data: {
      labels: ['KIA','Imunisasi','Gizi','Kesling','P2M'],
      datasets: [
        {
          label: 'Target',
          data: [95, 90, 85, 80, 85],
          borderColor: '#0091ea',
          backgroundColor: 'rgba(0,145,234,0.2)'
        },
        {
          label: 'Realisasi',
          data: [92, 87, 80, 78, 82],
          borderColor: '#ff1744',
          backgroundColor: 'rgba(255,23,68,0.2)'
        }
      ]
    }
  });
};
