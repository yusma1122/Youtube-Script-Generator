let pakai_saran = true;
let pro_open = false;

function onDurasi(v) {
  document.getElementById("durasi-val").textContent = v + " mnt";
  document.getElementById("word-est").textContent =
    "~" + (parseInt(v) * 140).toLocaleString("id-ID") + " kata";
}

function setSaran(val) {
  pakai_saran = val;
  document.getElementById("saran-ya").classList.toggle("active", val);
  document.getElementById("saran-tidak").classList.toggle("active", !val);
  document.getElementById("toggle-desc").textContent = val
    ? "AI memberikan saran optimasi singkat sebelum menulis script."
    : "AI langsung menulis script — output bersih, siap salin ke editor.";
}

function setError(id, show) {
  document.getElementById(id).classList.toggle("has-error", show);
}

function togglePro() {
  pro_open = !pro_open;
  document.getElementById("pro-body").classList.toggle("open", pro_open);
  document.getElementById("pro-toggle").classList.toggle("open", pro_open);
  document.getElementById("pro-chevron").classList.toggle("open", pro_open);
}

const PRO_IDS = [
  "sudut-pandang",
  "jumlah-poin",
  "sapaan",
  "tone-emosi",
  "panjang-kalimat",
  "intensitas-cta",
  "hook-style",
  "jumlah-hook",
  "platform",
  "ref-kreator",
  "judul-video",
  "larangan-kata",
  "bahasa-output",
  "jumlah-versi",
  "sisipkan-fakta",
  "analogi",
];

function countPro() {
  let n = 0;
  PRO_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.value && el.value !== "") n++;
  });
  const badge = document.getElementById("pro-count");
  badge.textContent = n + " aktif";
  badge.classList.toggle("on", n > 0);
}

function g(id) {
  return document.getElementById(id).value.trim();
}

function generate() {
  const topik = document.getElementById("topik").value.trim();
  const durasi = document.getElementById("durasi").value;
  const audiens = document.getElementById("audiens").value;
  const gaya = document.getElementById("gaya").value;
  const tujuan = document.getElementById("tujuan").value;

  let ok = true;
  setError("field-topik", !topik);
  if (!topik) ok = false;
  setError("field-audiens", !audiens);
  if (!audiens) ok = false;
  setError("field-gaya", !gaya);
  if (!gaya) ok = false;
  setError("field-tujuan", !tujuan);
  if (!tujuan) ok = false;
  if (!ok) return;

  const kata = (parseInt(durasi) * 140).toLocaleString("id-ID");
  const spek = document.getElementById("spesifikasi").value.trim();

  const sudutPandang = g("sudut-pandang");
  const jumlahPoin = g("jumlah-poin");
  const sapaan = g("sapaan");
  const toneEmosi = g("tone-emosi");
  const panjangKal = g("panjang-kalimat");
  const ctaLevel = g("intensitas-cta");
  const hookStyle = g("hook-style");
  const jumlahHook = g("jumlah-hook");
  const platform = g("platform");
  const refKreator = g("ref-kreator");
  const judulVideo = g("judul-video");
  const laranganKata = g("larangan-kata");
  const bahasaOut = g("bahasa-output");
  const jumlahVersi = g("jumlah-versi");
  const fakta = g("sisipkan-fakta");
  const analogi = g("analogi");

  let proLines = [];
  if (sudutPandang) proLines.push(`• Sudut pandang     : ${sudutPandang}`);
  if (jumlahPoin) proLines.push(`• Jumlah poin utama : ${jumlahPoin}`);
  if (sapaan)
    proLines.push(
      `• Sapaan penonton   : gunakan kata "${sapaan}" sebagai sapaan utama`,
    );
  if (toneEmosi) proLines.push(`• Tone emosi        : ${toneEmosi}`);
  if (panjangKal) proLines.push(`• Panjang kalimat   : ${panjangKal}`);
  if (ctaLevel) proLines.push(`• Intensitas CTA    : ${ctaLevel}`);
  if (hookStyle) proLines.push(`• Tipe hook         : ${hookStyle}`);
  if (jumlahHook) proLines.push(`• Variasi hook      : ${jumlahHook}`);
  if (platform) proLines.push(`• Platform          : ${platform}`);
  if (refKreator)
    proLines.push(
      `• Referensi kreator : tiru gaya narasi dan pendekatan dari "${refKreator}"`,
    );
  if (judulVideo)
    proLines.push(
      `• Judul video       : "${judulVideo}" — sesuaikan script agar kongruen dengan judul ini`,
    );
  if (bahasaOut) proLines.push(`• Bahasa script     : ${bahasaOut}`);
  if (jumlahVersi) proLines.push(`• Jumlah versi      : ${jumlahVersi}`);
  if (fakta) proLines.push(`• Data / fakta      : ${fakta}`);
  if (analogi) proLines.push(`• Analogi           : ${analogi}`);

  const proBlock =
    proLines.length > 0
      ? `\nParameter lanjutan:\n${proLines.join("\n")}\n`
      : "";

  const saranBlock = pakai_saran
    ? `Sebelum menulis script, berikan saran singkat (2–4 kalimat) jika ada yang bisa dioptimasi dari topik, judul, atau pendekatan di atas. Lanjutkan langsung ke script setelah saran.\n\n`
    : `Langsung tulis script. Jangan tambahkan saran, judul, label, atau komentar apapun — hanya teks script itu sendiri.\n\n`;

  const laranganBlock = laranganKata
    ? `\n• Kata / frasa DILARANG digunakan (dalam bentuk apapun): ${laranganKata}`
    : "";

  const spekBlock = spek ? `\n\nCatatan khusus (wajib diikuti):\n${spek}` : "";

  const prompt = `Kamu adalah seorang script writer YouTube profesional berpengalaman.

Tulis script dubbing untuk video YouTube dengan detail berikut:
• Topik         : ${topik}
• Durasi        : ${durasi} menit (target ±${kata} kata)
• Target audiens: ${audiens}
• Gaya bahasa   : ${gaya}
• Tujuan video  : ${tujuan}${proBlock}
${saranBlock}Tulis script dalam format paragraf mengalir — tanpa label, tanpa heading, tanpa tanda kurung seperti [Hook] atau [Opening]. Hanya teks yang langsung bisa dibaca dan didubbing dari awal hingga akhir.

Ketentuan wajib:
• 1 menit ≈ 140 kata, total target ±${kata} kata
• Bahasa natural, storytelling, tidak kaku
• Kalimat pembuka langsung menarik perhatian
• Kalimat penutup kuat dan diakhiri ajakan aksi
• Tidak ada instruksi visual, stage direction, atau catatan teknis${laranganBlock}${spekBlock}`;

  const ta = document.getElementById("output");
  const empty = document.getElementById("output-empty");
  const card = document.getElementById("output-card");
  const cc = document.getElementById("char-count");
  const cn = document.getElementById("char-num");

  empty.style.display = "none";
  ta.style.display = "block";
  ta.value = prompt;
  card.classList.add("has-content");
  cc.style.display = "block";
  cn.textContent = prompt.length.toLocaleString("id-ID");
  document.getElementById("btn-copy").disabled = false;
  card.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function copyPrompt() {
  const ta = document.getElementById("output");
  if (!ta.value) return;
  navigator.clipboard.writeText(ta.value).then(() => {
    const t = document.getElementById("toast");
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2500);
  });
}

function resetForm() {
  document.getElementById("topik").value = "";
  document.getElementById("durasi").value = 5;
  onDurasi(5);
  document.getElementById("audiens").value = "Umum (semua kalangan)";
  document.getElementById("gaya").value = "Santai dan conversational";
  document.getElementById("tujuan").value = "Edukasi / menambah wawasan";
  document.getElementById("spesifikasi").value = "";
  setSaran(true);
  PRO_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  countPro();
  document.getElementById("output-empty").style.display = "flex";
  document.getElementById("output").style.display = "none";
  document.getElementById("output").value = "";
  document.getElementById("output-card").classList.remove("has-content");
  document.getElementById("char-count").style.display = "none";
  document.getElementById("btn-copy").disabled = true;
  ["field-topik", "field-audiens", "field-gaya", "field-tujuan"].forEach((id) =>
    document.getElementById(id).classList.remove("has-error"),
  );
}

onDurasi(5);
