
async function loadData(){
  const res = await fetch('assets/data.json');
  return await res.json();
}
function fmt(num){return new Intl.NumberFormat('id-ID').format(num)}

async function buildKPI(){
  const d = await loadData();
  const el = document.querySelector('#kpi');
  if(!el) return;
  el.innerHTML = `
    <div class="item">Penduduk<br><span style="font-size:28px">${fmt(d.totals.penduduk)}</span></div>
    <div class="item">KK<br><span style="font-size:28px">${fmt(d.totals.KK)}</span></div>
    <div class="item">Laki-laki<br><span style="font-size:28px">${fmt(d.totals.L)}</span></div>
    <div class="item">Perempuan<br><span style="font-size:28px">${fmt(d.totals.P)}</span></div>
  `;
}

async function chartPendudukByVillage(){
  const d = await loadData();
  const labels = d.populationByVillage.map(x=>x.desa);
  const values = d.populationByVillage.map(x=>x.total);
  const ctx = document.getElementById('chartPenduduk');
  if(!ctx) return;
  new Chart(ctx,{
    type:'bar',
    data:{labels, datasets:[{label:'Jumlah Penduduk', data:values,
      backgroundColor:['#ff6f00','#d500f9','#00c853','#0091ea','#ff1744']}]},
    options:{responsive:true, plugins:{legend:{display:false}, title:{display:true, text:'Distribusi Penduduk per Desa/Kelurahan (2024)'}}}
  });
}

async function tablePenduduk(){
  const d = await loadData();
  const tbody = document.querySelector('#tblPenduduk');
  if(!tbody) return;
  d.populationByVillage.forEach((x,i)=>{
    tbody.insertAdjacentHTML('beforeend',`<tr><td>${i+1}</td><td>${x.desa}</td><td>${fmt(x.L)}</td><td>${fmt(x.P)}</td><td><b>${fmt(x.total)}</b></td></tr>`);
  });
  document.querySelector('#totalRow').innerHTML = `<td colspan="2"><b>Total</b></td><td><b>${fmt(d.totals.L)}</b></td><td><b>${fmt(d.totals.P)}</b></td><td><b>${fmt(d.totals.penduduk)}</b></td>`;
}

async function chartAge(){
  const d = await loadData();
  const labels = d.ageGroups.map(x=>x.label);
  const values = d.ageGroups.map(x=>x.jumlah);
  const ctx = document.getElementById('chartAge');
  if(!ctx) return;
  new Chart(ctx,{type:'bar', data:{labels, datasets:[{label:'Jumlah', data:values}]},
    options:{responsive:true, plugins:{title:{display:true, text:'Struktur Penduduk menurut Kelompok Umur (2024)'}}});
}

async function chartEducation(){
  const d = await loadData();
  const labels = d.educationPct.map(x=>x.label);
  const values = d.educationPct.map(x=>x.pct);
  const ctx = document.getElementById('chartEdu');
  if(!ctx) return;
  new Chart(ctx,{type:'pie', data:{labels, datasets:[{data:values}]},
    options:{plugins:{title:{display:true,text:'Distribusi Pendidikan (%)'}}}});
}

async function chartEconomy(){
  const d = await loadData();
  const labels = d.economyPct.map(x=>x.label);
  const values = d.economyPct.map(x=>x.pct);
  const ctx = document.getElementById('chartEco');
  if(!ctx) return;
  new Chart(ctx,{type:'doughnut', data:{labels, datasets:[{data:values}]},
    options:{plugins:{title:{display:true,text:'Mata Pencaharian (%)'}}}});
}

async function chartAKB(){
  const d = await loadData();
  const labels = d.akb.map(x=>x.tahun);
  const values = d.akb.map(x=>x.akb);
  const ctx = document.getElementById('chartAKB');
  if(!ctx) return;
  new Chart(ctx,{type:'line', data:{labels, datasets:[{label:'AKB per 1.000 KH', data:values, fill:false}]},
    options:{plugins:{title:{display:true,text:'Angka Kematian Bayi (AKB) per 1.000 Kelahiran Hidup'}}}});
}

async function chartKasus(id, key, title){
  const d = await loadData();
  const labels = d[key].map(x=>x.desa);
  const values = d[key].map(x=>x.kasus);
  const ctx = document.getElementById(id);
  if(!ctx) return;
  new Chart(ctx,{type:'bar', data:{labels, datasets:[{label:'Kasus', data:values}]},
    options:{plugins:{title:{display:true,text:title}}}});
}

document.addEventListener('DOMContentLoaded',()=>{
  buildKPI();
  chartPendudukByVillage();
  tablePenduduk();
  chartAge();
  chartEducation();
  chartEconomy();
  chartAKB();
  chartKasus('chartDBD','dbd2024','Kasus DBD per Desa (2024)');
  chartKasus('chartDiare','diare2024','Kasus Diare per Desa (2024)');
});
