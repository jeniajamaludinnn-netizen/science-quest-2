"use strict";

const $ = id => document.getElementById(id);
const SAVE_KEY = "scienceQuestAdventureV2";

let avatar = "🧑‍🚀";
let player = null;
let currentLevel = 0;
let missionIndex = 0;
let selectedAnswer = null;
let solved = false;
let attempts = 0;
let soundEnabled = true;
let animationFrame = 0;
let audioContext = null;
let experimentData = [];
let missionAttempts = 0;
let toastTimer;

// DATA LEVEL DAN MISI

const levels = [
{
name: "Vibration Forest",
crystal: "💚",
icon: "🌳",
missions: [
{
type: "pendulum",
title: "Bandul Ajaib",
story: "Penjaga hutan meminta bantuanmu. Amati bandul ajaib yang bergerak selama 4 sekon dan hitung jumlah getarannya.",
question: "Berapa jumlah getaran penuh?",
answer: 12,
hint: "Satu getaran adalah gerakan dari posisi awal menuju sisi lainnya, lalu kembali ke posisi awal.",
explanation: "Bandul melakukan 12 getaran dalam 4 sekon."
},
{
type: "number",
title: "Gerbang Frekuensi",
story: "Gerbang hutan hanya terbuka jika kamu menemukan frekuensi bandul.",
question: "Bandul melakukan 12 getaran dalam 4 sekon. Berapa frekuensinya dalam Hz?",
answer: 3,
formula: "f = n / t",
hint: "Bagilah jumlah getaran dengan waktu.",
explanation: "f = 12 / 4 = 3 Hz."
},
{
type: "number",
title: "Kristal Periode",
story: "Kristal hijau membutuhkan kode periode yang tepat.",
question: "Jika frekuensi bandul 2 Hz, berapakah periodenya dalam sekon?",
answer: 0.5,
formula: "T = 1 / f",
hint: "Bagilah angka 1 dengan frekuensi.",
explanation: "T = 1 / 2 = 0,5 sekon."
}
]
},
{
name: "Wave Island",
crystal: "💙",
icon: "🏝️",
missions: [
{
type: "sort",
title: "Penjaga Gelombang",
story: "Kelompokkan fenomena gelombang agar penjaga pulau mengizinkanmu masuk.",
hint: "Transversal: arah getar tegak lurus arah rambat. Longitudinal: arah getar sejajar arah rambat.",
explanation: "Gelombang tali dan cahaya bersifat transversal. Bunyi di udara dan rapatan pada pegas bersifat longitudinal."
},
{
type: "wave",
title: "Jembatan Energi",
story: "Atur gelombang energi untuk membangun jembatan menuju kristal biru.",
hint: "Gunakan v = λ × f. Atur frekuensi 4 Hz dan panjang gelombang 3 meter.",
explanation: "v = 3 × 4 = 12 m/s."
},
{
type: "number",
title: "Kode Pulau",
story: "Temukan panjang gelombang untuk membuka peti kristal.",
question: "Gelombang memiliki cepat rambat 20 m/s dan frekuensi 5 Hz. Berapa panjang gelombangnya dalam meter?",
answer: 4,
formula: "λ = v / f",
hint: "Bagilah cepat rambat dengan frekuensi.",
explanation: "λ = 20 / 5 = 4 meter."
}
]
},
{
name: "Sound Ocean",
crystal: "🩵",
icon: "🌊",
missions: [
{
type: "sonar",
title: "Harta Karun Pertama",
story: "Gunakan sonar kapal selam untuk menemukan peti yang tersembunyi.",
time: 0.4,
answer: 300,
hint: "Kalikan 1.500 dengan 0,4 kemudian bagi dua.",
explanation: "s = (1.500 × 0,4) / 2 = 300 meter."
},
{
type: "sonar",
title: "Misteri Laut Dalam",
story: "Sinyal sonar mendeteksi objek kedua. Temukan kedalamannya.",
time: 0.8,
answer: 600,
hint: "Gunakan s = v × t / 2.",
explanation: "s = (1.500 × 0,8) / 2 = 600 meter."
},
{
type: "sonar",
title: "Kristal Samudra",
story: "Kristal energi berada jauh di dasar laut.",
time: 1.2,
answer: 900,
hint: "Waktu sonar adalah waktu perjalanan pergi dan kembali.",
explanation: "s = (1.500 × 1,2) / 2 = 900 meter."
}
]
},
{
name: "Mystery Laboratory",
crystal: "💜",
icon: "🧪",
missions: [
{
type: "experiment",
title: "Eksperimen Bandul",
story: "Mesin energi rusak. Lakukan percobaan dengan tiga panjang tali berbeda untuk menemukan hubungan panjang tali dan periode.",
hint: "Catat hasil pengamatan pada panjang tali 20 cm, 50 cm, dan 100 cm.",
explanation: "Pada bandul sederhana, semakin panjang tali, semakin besar periode getarannya."
},
{
type: "choice",
title: "Analisis Penelitian",
story: "Profesor membutuhkan kesimpulan dari eksperimen bandul.",
question: "Apa yang terjadi pada periode ketika panjang tali bertambah?",
options: [
"Periode semakin kecil",
"Periode semakin besar",
"Periode selalu tetap",
"Bandul tidak dapat bergetar"
],
answer: 1,
hint: "Perhatikan hasil percobaan sebelumnya.",
explanation: "Semakin panjang tali, semakin besar periode bandul."
},
{
type: "choice",
title: "Mesin Resonansi",
story: "Aktifkan mesin energi dengan memahami resonansi.",
question: "Resonansi paling kuat terjadi ketika frekuensi penggerak mendekati...",
options: [
"Frekuensi nol",
"Frekuensi alami benda",
"Kecepatan cahaya",
"Amplitudo nol"
],
answer: 1,
hint: "Resonansi berkaitan dengan frekuensi alami benda.",
explanation: "Resonansi terjadi ketika frekuensi penggerak mendekati frekuensi alami benda."
}
]
},
{
name: "Science Kingdom",
crystal: "💛",
icon: "🏰",
missions: [
{
type: "choice",
title: "Gerbang Kerajaan",
story: "Raja Sains menguji pemahamanmu sebelum memasuki istana.",
question: "Mengapa bunyi tidak dapat merambat di ruang hampa?",
options: [
"Karena tidak ada cahaya",
"Karena tidak ada medium",
"Karena frekuensinya terlalu tinggi",
"Karena amplitudonya terlalu besar"
],
answer: 1,
hint: "Bunyi termasuk gelombang mekanik.",
explanation: "Gelombang bunyi memerlukan medium untuk merambat."
},
{
type: "number",
title: "Tantangan Sang Raja",
story: "Selesaikan perhitungan terakhir untuk mengaktifkan mesin kerajaan.",
question: "Gelombang memiliki panjang gelombang 2 meter dan frekuensi 8 Hz. Berapa cepat rambatnya dalam m/s?",
answer: 16,
formula: "v = λ × f",
hint: "Kalikan panjang gelombang dengan frekuensi.",
explanation: "v = 2 × 8 = 16 m/s."
},
{
type: "choice",
title: "Kristal Energi Terakhir",
story: "Satu tantangan terakhir sebelum dunia Science Quest kembali seimbang.",
question: "Teknologi yang memanfaatkan pemantulan gelombang bunyi untuk mengukur kedalaman laut adalah...",
options: [
"Termometer",
"Barometer",
"Sonar",
"Kompas"
],
answer: 2,
hint: "Teknologi ini menggunakan waktu perjalanan bunyi pergi-pulang.",
explanation: "Sonar memanfaatkan pemantulan gelombang bunyi."
}
]
}
];

// PENYIMPANAN PROGRES

function saveGame(){
try{
localStorage.setItem(
SAVE_KEY,
JSON.stringify(player)
);

if(player.completed.length === 5){
localStorage.setItem(
"scienceQuestGame",
"selesai"
);
}else{
localStorage.removeItem("scienceQuestGame");
}
}catch(error){
showToast("Progres lokal tidak dapat disimpan.");
}
}

function loadGame(){
try{
const data = JSON.parse(
localStorage.getItem(SAVE_KEY)
);

if(
data &&
typeof data.name === "string" &&
Array.isArray(data.completed) &&
Array.isArray(data.answers)
){
return data;
}
}catch(error){
console.warn(error);
}
return null;
}

// NAVIGASI

function showScreen(id){

cancelAnimationFrame(animationFrame);

document.querySelectorAll(".screen")
.forEach(screen=>{
screen.classList.remove("active");
});

$(id).classList.add("active");

$("playerHUD").hidden =
id === "welcomeScreen" ||
id === "certificateScreen";

window.scrollTo(0,0);
}

function updateHUD(){

if(!player) return;

$("playerAvatar").textContent = player.avatar;
$("displayName").textContent = player.name;
$("coinCount").textContent = player.coins;
$("xpCount").textContent = player.xp;
$("crystalCount").textContent = player.completed.length;

const progress = player.completed.length * 20;

$("progressText").textContent = progress + "%";
$("progressBar").style.width = progress + "%";
}

function openMap(){

updateHUD();

document.querySelectorAll(".world")
.forEach(button=>{

const level = Number(button.dataset.level);

const complete =
player.completed.includes(level);

const unlocked =
level === 1 ||
player.completed.includes(level-1);

button.disabled = !unlocked;

button.classList.toggle("locked",!unlocked);
button.classList.toggle("completed",complete);

button.querySelector(".level-status")
.textContent = complete
? "✓ Selesai"
: unlocked
? "⚔️ Mulai Misi"
: "🔒 Terkunci";

});

showScreen("mapScreen");
}

// EFEK SUARA

function playSound(correct=true){

if(!soundEnabled) return;

try{

const Audio =
window.AudioContext ||
window.webkitAudioContext;

if(!Audio) return;

audioContext =
audioContext || new Audio();

audioContext.resume();

const oscillator =
audioContext.createOscillator();

const gain =
audioContext.createGain();

oscillator.connect(gain);
gain.connect(audioContext.destination);

oscillator.type = "sine";

oscillator.frequency.setValueAtTime(
correct ? 523 : 180,
audioContext.currentTime
);

oscillator.frequency.setValueAtTime(
correct ? 784 : 120,
audioContext.currentTime + 0.12
);

gain.gain.setValueAtTime(
0.07,
audioContext.currentTime
);

gain.gain.exponentialRampToValueAtTime(
0.001,
audioContext.currentTime + 0.35
);

oscillator.start();

oscillator.stop(
audioContext.currentTime + 0.36
);

}catch(error){
console.warn(error);
}
}

// NOTIFIKASI

function showToast(message){

$("toast").textContent = message;
$("toast").classList.add("show");

clearTimeout(toastTimer);

toastTimer = setTimeout(()=>{
$("toast").classList.remove("show");
},2500);

}

// PILIH KARAKTER

document.querySelectorAll(".avatar")
.forEach(button=>{

button.onclick = ()=>{

document.querySelectorAll(".avatar")
.forEach(item=>{
item.classList.remove("selected");
});

button.classList.add("selected");

avatar = button.dataset.avatar;

};

});

// MULAI PERMAINAN

$("startBtn").onclick = ()=>{

const name = $("playerName").value.trim();

if(!name){

$("welcomeMessage").textContent =
"Masukkan nama penjelajah terlebih dahulu.";

return;
}

if(loadGame()){

if(!confirm(
"Mulai permainan baru dan hapus progres sebelumnya?"
)) return;

}

player = {
name: name,
avatar: avatar,
coins: 0,
xp: 0,
completed: [],
answers: [],
rewarded: [],
startedAt: new Date().toISOString()
};

saveGame();
playSound();
openMap();

};

if(loadGame()){
$("continueBtn").hidden = false;
}

$("continueBtn").onclick = ()=>{

player = loadGame();

if(!player) return;

player.rewarded = player.rewarded || [];

if(player.completed.length === 5){
showVictory();
}else{
openMap();
}

};

$("soundBtn").onclick = ()=>{

soundEnabled = !soundEnabled;

$("soundBtn").textContent =
soundEnabled ? "🔊" : "🔇";

if(soundEnabled) playSound();

};

// PILIH LEVEL

document.querySelectorAll(".world")
.forEach(button=>{

button.onclick = ()=>{

currentLevel =
Number(button.dataset.level)-1;

missionIndex = 0;
missionAttempts = 0;

renderMission();

};

});

// MENAMPILKAN MISI

function getMission(){
return levels[currentLevel]
.missions[missionIndex];
}

function renderMission(){

const level = levels[currentLevel];
const mission = getMission();

selectedAnswer = null;
solved = false;
attempts = 0;
experimentData = [];

$("missionNumber").textContent =
"Level " + (currentLevel+1) +
" • Misi " + (missionIndex+1) +
"/" + level.missions.length;

$("missionTitle").textContent =
level.icon + " " + mission.title;

$("missionStory").textContent =
mission.story;

$("missionFeedback").textContent = "";
$("missionFeedback").className = "feedback";

$("hintBox").hidden = true;

$("checkBtn").hidden = false;
$("checkBtn").disabled = false;
$("nextMissionBtn").hidden = true;

$("missionArena").innerHTML = "";
$("missionControls").innerHTML = "";

showScreen("missionScreen");

if(mission.type === "number"){
renderNumber(mission);
}else if(mission.type === "choice"){
renderChoice(mission);
}else if(mission.type === "pendulum"){
renderPendulum(mission);
}else if(mission.type === "sort"){
renderSort();
}else if(mission.type === "wave"){
renderWave();
}else if(mission.type === "sonar"){
renderSonar(mission);
}else if(mission.type === "experiment"){
renderExperiment();
}

}

// MISI PERHITUNGAN

function renderNumber(mission){

$("missionArena").innerHTML = `

<div style="font-size:75px">
${levels[currentLevel].icon} 💎
</div>

<div class="formula">
${mission.formula || ""}
</div>

<p>${mission.question}</p>

`;

$("missionControls").innerHTML = `

<label for="numericAnswer">
Masukkan jawabanmu
</label>

<input id="numericAnswer"
type="number"
step="any"
placeholder="Jawaban">

`;

}

// PILIHAN GANDA

function renderChoice(mission){

$("missionArena").innerHTML = `

<div style="font-size:75px">
${levels[currentLevel].icon}
</div>

<h2>${mission.question}</h2>

`;

mission.options.forEach((option,index)=>{

const button = document.createElement("button");

button.className = "option-btn";
button.textContent = option;

button.onclick = ()=>{

if(solved) return;

selectedAnswer = index;

document.querySelectorAll(".option-btn")
.forEach(item=>{
item.classList.remove("selected");
});

button.classList.add("selected");

};

$("missionControls").appendChild(button);

});

}

// MINI GAME BANDUL

function renderPendulum(mission){

$("missionArena").innerHTML = `

<svg viewBox="0 0 340 250">

<rect width="340" height="250"
rx="18" fill="#123c30"/>

<text x="30" y="45"
font-size="35">🌳</text>

<text x="270" y="45"
font-size="35">🌳</text>

<rect x="120" y="20"
width="100" height="12"
rx="4" fill="#fbbf24"/>

<line id="pendulumLine"
x1="170" y1="32"
x2="170" y2="192"
stroke="#f8fafc"
stroke-width="4"/>

<circle id="pendulumBall"
cx="170" cy="192"
r="18" fill="#4ade80"/>

<text x="170" y="235"
text-anchor="middle"
fill="white" font-size="15">
Bandul Ajaib
</text>

</svg>

<h3 id="pendulumTimer">
Waktu simulasi: 0 sekon
</h3>

<p>Animasi diperlambat agar mudah diamati.</p>

<button id="runPendulum"
class="secondary-btn">
▶ Jalankan Bandul
</button>

`;

$("missionControls").innerHTML = `

<label for="numericAnswer">
${mission.question}
</label>

<input id="numericAnswer"
type="number"
placeholder="Jumlah getaran">

`;

$("checkBtn").disabled = true;

$("runPendulum").onclick = ()=>{

cancelAnimationFrame(animationFrame);

$("runPendulum").disabled = true;
$("checkBtn").disabled = true;

const start = performance.now();

function animate(now){

const realTime = (now-start)/1000;

const t = Math.min(realTime/3,4);

const angle =
0.65*Math.cos(2*Math.PI*3*t);

const x = 170+160*Math.sin(angle);
const y = 32+160*Math.cos(angle);

$("pendulumLine").setAttribute("x2",x);
$("pendulumLine").setAttribute("y2",y);

$("pendulumBall").setAttribute("cx",x);
$("pendulumBall").setAttribute("cy",y);

$("pendulumTimer").textContent =
"Waktu simulasi: " +
t.toFixed(1) + " sekon";

if(t<4){

animationFrame =
requestAnimationFrame(animate);

}else{

$("runPendulum").disabled = false;
$("checkBtn").disabled = false;

$("runPendulum").textContent =
"🔄 Ulangi Pengamatan";

}

}

animationFrame =
requestAnimationFrame(animate);

};

}

// KLASIFIKASI GELOMBANG

function renderSort(){

$("missionArena").innerHTML = `

<div style="font-size:65px">
🌊 🏝️
</div>

<h2>Kelompokkan Gelombang</h2>

<p>Pilih jenis gelombang yang tepat
untuk setiap fenomena.</p>

`;

const items = [
"Gelombang pada tali",
"Bunyi di udara",
"Gelombang cahaya",
"Rapatan pada pegas"
];

items.forEach((item,index)=>{

const label =
document.createElement("label");

label.htmlFor = "sort"+index;
label.textContent = item;

const select =
document.createElement("select");

select.id = "sort"+index;

select.innerHTML = `

<option value="">Pilih jenis</option>

<option value="T">
Transversal
</option>

<option value="L">
Longitudinal
</option>

`;

$("missionControls").append(label,select);

});

}

// WAVE BUILDER

function renderWave(){

$("missionArena").innerHTML = `

<svg viewBox="0 0 340 220">

<rect width="340" height="220"
rx="15" fill="#0c3453"/>

<path d="M0 180 Q40 160 80 180
T160 180 T240 180 T340 180
V220 H0Z" fill="#0369a1"/>

<path d="M0 160 H60 L90 185 H0Z
M340 160 H280 L250 185 H340Z"
fill="#4d7c0f"/>

<line x1="0" y1="95"
x2="340" y2="95"
stroke="#94a3b8"
stroke-dasharray="5 5"/>

<path id="wavePath"
stroke="#22d3ee"
stroke-width="4"
fill="none"/>

<g id="bridge"></g>

<text x="25" y="155"
font-size="32">${player.avatar}</text>

<text x="285" y="155"
font-size="32">💎</text>

</svg>

<h2>Target: 12 m/s</h2>

<p>Frekuensi target: 4 Hz</p>
<p>Panjang gelombang target: 3 m</p>

<div class="formula" id="waveSpeed">
v = 2 m/s
</div>

`;

$("missionControls").innerHTML = `

<label for="frequency">
Frekuensi:
<span id="frequencyValue">1</span> Hz
</label>

<input type="range"
id="frequency"
min="1" max="8" value="1">

<label for="wavelength">
Panjang gelombang:
<span id="wavelengthValue">2</span> m
</label>

<input type="range"
id="wavelength"
min="1" max="6" value="2">

<label for="amplitude">
Amplitudo:
<span id="amplitudeValue">20</span> cm
</label>

<input type="range"
id="amplitude"
min="10" max="50"
step="5" value="20">

<p>Amplitudo mengubah tinggi gelombang,
bukan nilai cepat rambat pada model ini.</p>

`;

function updateWave(){

const f = Number($("frequency").value);
const w = Number($("wavelength").value);
const a = Number($("amplitude").value);

$("frequencyValue").textContent = f;
$("wavelengthValue").textContent = w;
$("amplitudeValue").textContent = a;

$("waveSpeed").textContent =
"v = "+(f*w)+" m/s";

const bridge = [];

for(let i=0;i<7;i++){

bridge.push(`

<rect x="${75+i*27}"
y="160" width="24"
height="12" rx="3"
fill="${f===4&&w===3
?"#facc15":"#475569"}"/>

`);

}

$("bridge").innerHTML = bridge.join("");

}

["frequency","wavelength","amplitude"]
.forEach(id=>{
$(id).oninput = updateWave;
});

updateWave();

function animateWave(now){

const f = Number($("frequency").value);
const w = Number($("wavelength").value);
const a = Number($("amplitude").value);

let path = "";

for(let x=0;x<=340;x+=2){

const y = 95-a*Math.sin(
2*Math.PI*(x/(w*45)-f*now/4000)
);

path += (x===0?"M":"L")+x+" "+y+" ";

}

$("wavePath").setAttribute("d",path);

animationFrame =
requestAnimationFrame(animateWave);

}

animationFrame =
requestAnimationFrame(animateWave);

}

// MINI GAME SONAR

function renderSonar(mission){

$("missionArena").innerHTML = `

<svg viewBox="0 0 340 250">

<rect width="340" height="250"
rx="15" fill="#082f49"/>

<path d="M0 215 Q70 195 140 215
T280 215 T340 215 V250 H0Z"
fill="#164e63"/>

<ellipse cx="170" cy="50"
rx="55" ry="23" fill="#facc15"/>

<rect x="155" y="15"
width="30" height="20"
rx="5" fill="#eab308"/>

<circle cx="155" cy="50"
r="9" fill="#0ea5e9"/>

<circle cx="180" cy="50"
r="9" fill="#0ea5e9"/>

<text x="30" y="125"
font-size="24">🐠</text>

<text x="270" y="160"
font-size="25">🐟</text>

<circle id="sonarPulse"
cx="170" cy="75" r="0"
fill="none"
stroke="#67e8f9"
stroke-width="3"/>

<text x="150" y="235"
font-size="35">🧰</text>

</svg>

<button id="sonarBtn"
class="secondary-btn">
📡 Pancarkan Sonar
</button>

<h3 id="sonarResult">
Menunggu sinyal...
</h3>

<div class="formula">
s = (v × t) / 2
</div>

<p>Cepat rambat bunyi: 1.500 m/s</p>

<p>Animasi merupakan ilustrasi sinyal sonar.</p>

`;

$("missionControls").innerHTML = `

<label for="numericAnswer">
Berapa kedalaman objek dalam meter?
</label>

<input id="numericAnswer"
type="number"
step="any"
placeholder="Kedalaman">

`;

$("checkBtn").disabled = true;

$("sonarBtn").onclick = ()=>{

cancelAnimationFrame(animationFrame);

$("sonarBtn").disabled = true;
$("checkBtn").disabled = true;

$("sonarResult").textContent =
"Memancarkan gelombang bunyi...";

const start = performance.now();

function pulse(now){

const elapsed = now-start;

$("sonarPulse").setAttribute(
"r",
Math.min(elapsed/12,160)
);

if(elapsed<2000){

animationFrame =
requestAnimationFrame(pulse);

}else{

$("sonarResult").textContent =
"Waktu pantulan: "+
mission.time+" sekon";

$("sonarBtn").disabled = false;
$("checkBtn").disabled = false;

playSound();

}

}

animationFrame =
requestAnimationFrame(pulse);

};

}

// EKSPERIMEN VIRTUAL

function renderExperiment(){

$("missionArena").innerHTML = `

<svg viewBox="0 0 340 280">

<rect width="340" height="280"
rx="15" fill="#26174c"/>

<rect x="100" y="15"
width="140" height="12"
rx="4" fill="#a78bfa"/>

<line id="labLine"
x1="170" y1="27"
x2="170" y2="100"
stroke="white"
stroke-width="3"/>

<circle id="labBall"
cx="170" cy="100"
r="17" fill="#c084fc"/>

<text x="20" y="255"
font-size="28">🧪</text>

<text x="280" y="255"
font-size="28">🔬</text>

</svg>

<h3 id="labPeriod">
Periode: 0,90 s
</h3>

<p>Model bandul sederhana dengan sudut kecil.</p>

`;

$("missionControls").innerHTML = `

<label for="ropeLength">
Pan
