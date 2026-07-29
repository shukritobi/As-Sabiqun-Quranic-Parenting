const taskData = [
  { id: 'subuh', group: 'Pagi', title: 'Doa & pelukan pagi', meta: '2 minit, bina connection', tag: 'Hubungan' },
  { id: 'bed', group: 'Pagi', title: 'Kemas tempat tidur', meta: 'Dengan panduan minimum', tag: 'Amanah' },
  { id: 'gratitude', group: 'Petang', title: 'Sebut tiga nikmat', meta: 'Selepas Maghrib', tag: 'Syukur' },
  { id: 'toys', group: 'Petang', title: 'Simpan mainan', meta: 'Gunakan visual timer', tag: 'Life skill' },
  { id: 'story', group: 'Malam', title: 'Kisah sebelum tidur', meta: '10 minit tanpa telefon', tag: 'Ilmu' },
  { id: 'reflection', group: 'Malam', title: 'Refleksi ibu bapa', meta: 'Catat satu pemerhatian', tag: 'Parenting' },
  { id: 'kindness', group: 'Petang', title: 'Satu perbuatan baik', meta: 'Anak pilih sendiri', tag: 'Adab' },
  { id: 'prepare', group: 'Malam', title: 'Sedia pakaian esok', meta: 'Beri dua pilihan', tag: 'Berdikari' }
];

const defaultDone = ['subuh', 'bed', 'gratitude', 'toys', 'kindness'];
let doneTasks = JSON.parse(localStorage.getItem('asSabiqunDone') || 'null') || defaultDone;

const modulesByAge = {
  '0-2': [
    ['🤍','Attachment & Amanah','Bina rasa selamat, respons kepada keperluan dan hubungan ibu bapa-anak.',28],
    ['🎧','Bahasa & Bunyi','Pendedahan kepada bahasa yang baik, zikir dan komunikasi responsif.',18],
    ['🌙','Rutin & Ketenangan','Mewujudkan ritma tidur, makan dan transition yang konsisten.',35],
    ['👀','Belajar Melalui Deria','Aktiviti sensori, pemerhatian alam dan interaksi ringkas.',22]
  ],
  '3-4': [
    ['🌱','Kenal Allah Melalui Alam','Aktiviti mudah yang menghubungkan penciptaan dengan rasa kagum dan syukur.',44],
    ['🫶','Adab Asas','Salam, meminta izin, berkongsi dan menggunakan kata yang baik.',39],
    ['🧸','Urus Emosi Awal','Menamakan emosi dan belajar menenangkan diri bersama ibu bapa.',31],
    ['🧺','Kemahiran Rumah','Tugasan kecil seperti menyimpan mainan dan membantu meja makan.',47]
  ],
  '5-6': [
    ['☀','Aqidah & Syukur','Mengenal nikmat, tujuan dan hubungan dengan Allah melalui kehidupan harian.',68],
    ['🤝','Adab & Karakter','Jujur, amanah, sabar dan bertanggungjawab melalui situasi sebenar.',61],
    ['🕌','Solat Readiness','Persediaan fizikal, emosi dan rutin menuju ibadah yang bermakna.',42],
    ['🧺','Life Skills','Kemas diri, membantu rumah, membuat pilihan dan menyelesaikan tugasan.',74]
  ],
  '7-9': [
    ['📖','Makna & Kefahaman','Menghubungkan ayat, kisah dan nilai dengan keputusan seharian.',38],
    ['🧭','Tanggungjawab Diri','Membina disiplin, mengurus barang dan menepati janji kecil.',53],
    ['🧑‍🤝‍🧑','Persahabatan & Adab','Komunikasi, empati, konflik dan memilih pengaruh yang baik.',32],
    ['🕌','Ibadah Bertumbuh','Membina rutin ibadah dengan pemahaman, sokongan dan ownership.',46]
  ],
  '10-12': [
    ['🧠','Identiti & Tujuan','Membantu anak memahami siapa dirinya, nilai dan tujuan hidup.',27],
    ['📱','Adab Digital','Batas skrin, keselamatan, kandungan dan tanggungjawab di ruang digital.',34],
    ['⚖','Pilihan & Akibat','Berfikir sebelum bertindak dan mengambil tanggungjawab atas keputusan.',29],
    ['🛠','Projek Kehidupan','Belajar melalui projek sebenar, servis komuniti dan kemahiran praktikal.',41]
  ],
  '13+': [
    ['🧭','Identity & Worldview','Membina kefahaman diri dan cara melihat dunia secara sedar.',24],
    ['💬','Dialog Remaja','Ruang perbualan, soalan sukar dan hubungan yang tidak menghakimi.',31],
    ['🎯','Amanah & Matlamat','Matlamat, pengurusan masa dan tanggungjawab peribadi.',37],
    ['🌍','Khidmat & Kepimpinan','Projek komuniti, kepimpinan dan menyumbang dengan kemahiran.',18]
  ]
};

function getTaskItem(task, compact = false) {
  const done = doneTasks.includes(task.id);
  return `<div class="routine-item ${done ? 'done' : ''}" data-task="${task.id}">
    <button class="check-btn" onclick="toggleTask('${task.id}')" aria-label="Tandakan ${task.title}">✓</button>
    <div><strong>${task.title}</strong><small>${task.meta}</small></div>
    ${compact ? '' : `<span class="tag">${task.tag}</span>`}
  </div>`;
}

function renderTasks() {
  document.getElementById('homeTasks').innerHTML = taskData.slice(0, 4).map(task => getTaskItem(task)).join('');
  const groups = ['Pagi', 'Petang', 'Malam'];
  document.getElementById('routineColumns').innerHTML = groups.map(group => {
    const icon = group === 'Pagi' ? '☀' : group === 'Petang' ? '🌤' : '☾';
    const title = group === 'Pagi' ? 'Mulakan dengan tenang' : group === 'Petang' ? 'Belajar melalui kehidupan' : 'Tutup hari dengan connection';
    return `<div class="card routine-block"><p class="eyebrow">${icon} ${group}</p><h4>${title}</h4><div class="routine-list">${taskData.filter(t => t.group === group).map(t => getTaskItem(t, true)).join('')}</div></div>`;
  }).join('');
  updateProgress();
}

function toggleTask(id) {
  doneTasks = doneTasks.includes(id) ? doneTasks.filter(x => x !== id) : [...doneTasks, id];
  localStorage.setItem('asSabiqunDone', JSON.stringify(doneTasks));
  renderTasks();
  showToast(doneTasks.includes(id) ? 'Aktiviti ditandakan selesai' : 'Aktiviti dibuka semula');
}

function resetTasks() {
  doneTasks = [...defaultDone];
  localStorage.setItem('asSabiqunDone', JSON.stringify(doneTasks));
  renderTasks();
  showToast('Data demo telah direset');
}

function updateProgress() {
  const completed = doneTasks.length;
  const total = taskData.length;
  const percent = Math.round(completed / total * 100);
  document.getElementById('statCompleted').textContent = `${completed}/${total}`;
  document.getElementById('routineScore').textContent = `${completed}/${total}`;
  document.getElementById('progressPercent').textContent = `${percent}%`;
  document.getElementById('progressRing').style.setProperty('--progress', percent);
}

function renderModules(age = '5-6') {
  document.getElementById('moduleGrid').innerHTML = modulesByAge[age].map(item => `
    <div class="card module-card">
      <div class="module-icon">${item[0]}</div>
      <h4>${item[1]}</h4>
      <p>${item[2]}</p>
      <div class="progress-line"><span style="width:${item[3]}%"></span></div>
      <div class="module-foot"><span>${item[3]}% selesai</span><button class="text-link" onclick="showToast('Membuka modul ${item[1]}')">Teruskan →</button></div>
    </div>`).join('');
}

function switchView(view) {
  document.querySelectorAll('.view').forEach(el => el.classList.toggle('active', el.id === view));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.view === view));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.view)));

document.getElementById('ageTabs').addEventListener('click', event => {
  const btn = event.target.closest('.age-tab');
  if (!btn) return;
  document.querySelectorAll('.age-tab').forEach(el => el.classList.remove('active'));
  btn.classList.add('active');
  renderModules(btn.dataset.age);
});

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

const modalContent = {
  weekly: {
    eyebrow: 'Fokus mingguan',
    title: 'Syukur & Amanah',
    body: `<p>Contoh struktur satu minggu dalam aplikasi:</p><ul><li>Satu objektif pembentukan yang jelas</li><li>Aktiviti mikro 5 hingga 10 minit setiap hari</li><li>Satu tugasan kemahiran hidup mengikut umur</li><li>Prompt refleksi untuk ibu bapa</li><li>Ringkasan kemajuan pada hujung minggu</li></ul><button class="btn btn-green btn-full" onclick="closeModal();switchView('plan')">Buka pelan umur</button>`
  },
  profile: {
    eyebrow: 'Profil anak',
    title: 'Sesuaikan perjalanan',
    body: `<p>Dalam versi sebenar, ibu bapa boleh menambah beberapa profil anak, umur, kekuatan, cabaran dan fokus keluarga.</p><div style="display:grid;gap:10px;margin:16px 0"><input value="Aiman" aria-label="Nama anak" style="padding:12px;border:1px solid var(--line);border-radius:12px"><select aria-label="Umur anak" style="padding:12px;border:1px solid var(--line);border-radius:12px"><option>5 tahun</option><option>6 tahun</option></select></div><button class="btn btn-green btn-full" onclick="closeModal();showToast('Profil demo dikemaskini')">Simpan profil</button>`
  },
  workshop: {
    eyebrow: 'Cadangan struktur',
    title: 'Workshop Learning Hub',
    body: `<p>Workshop boleh dipecahkan kepada modul pendek agar peserta mudah kembali belajar:</p><ul><li>End goal pendidikan dan parenting</li><li>Fitrah dan tahap perkembangan anak</li><li>Aqidah, adab dan tanggungjawab</li><li>Tarbiyah di rumah</li><li>Character development di sekolah</li><li>Pelan tindakan keluarga selama 21 hari</li></ul><p>Setiap modul boleh mengandungi video, audio, nota, worksheet dan ruang Q&A.</p><a class="btn btn-green btn-full" href="https://wa.me/60166263934?text=Assalamualaikum%2C%20saya%20ingin%20tahu%20tentang%20workshop%20Becoming%20As-Sabiqun" target="_blank" rel="noopener">Hubungi melalui WhatsApp</a>`
  },
  bundle: {
    eyebrow: 'Quranic Parent Bundle Kit',
    title: 'Plane 1: Fitrah Years',
    body: `<p>Maklumat produk berdasarkan perkongsian semasa:</p><ul><li>Aktiviti mengikut umur 0 hingga 6 tahun</li><li>Checklist kemahiran hidup</li><li>Rutin harian</li><li>Panduan tantrum</li><li>Solat readiness</li><li>Parent reflection sheet</li></ul><p>Dalam aplikasi, pembeli boleh mendapat versi digital, kemas kini kandungan dan tracker kemajuan tanpa perlu mencari fail secara manual.</p><a class="btn btn-green btn-full" href="https://wa.me/60166263934?text=Assalamualaikum%2C%20saya%20berminat%20dengan%20Quranic%20Parent%20Bundle%20Kit" target="_blank" rel="noopener">Tempah bundle RM25</a>`
  }
};

function openModal(type) {
  const data = modalContent[type];
  document.getElementById('modalEyebrow').textContent = data.eyebrow;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalBody').innerHTML = data.body;
  document.getElementById('modal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').classList.remove('show');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
});

function saveJournal() {
  localStorage.setItem('asSabiqunJournal', document.getElementById('journal').value);
  const status = document.getElementById('saveStatus');
  status.textContent = 'Refleksi disimpan sekarang';
  showToast('Refleksi telah disimpan');
  setTimeout(() => status.textContent = 'Nota disimpan secara automatik pada peranti ini', 2500);
}

document.getElementById('journal').value = localStorage.getItem('asSabiqunJournal') || '';
document.getElementById('journal').addEventListener('input', event => {
  localStorage.setItem('asSabiqunJournal', event.target.value);
});

renderTasks();
renderModules();
