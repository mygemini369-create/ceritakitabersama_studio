// ======================================
// CK STUDIO v0.3
// ======================================

// ==========================
// GENERATE CHARACTER DNA
// ==========================

function generateCharacter() {

    const nama = document.getElementById("nama").value;
    const umur = document.getElementById("umur").value;
    const asal = document.getElementById("asal").value;
    const ciri = document.getElementById("ciri").value;
    const kepribadian = document.getElementById("kepribadian").value;
    const pakaian = document.getElementById("pakaian").value;
    const suara = document.getElementById("suara").value;
    const background = document.getElementById("background").value;

    const prompt = `🎭 MASTER CHARACTER DNA

Nama:
${nama}

Umur:
${umur}

Asal:
${asal}

Ciri Fisik:
${ciri}

Kepribadian:
${kepribadian}

Pakaian:
${pakaian}

Suara:
${suara}

Background:
${background}

Consistency Rule:

Gunakan karakter ini secara konsisten
di setiap scene,
episode,
storyboard,
dan video AI.
`;

    document.getElementById("hasilCharacter").value = prompt;

}

// ==========================
// SIMPAN CHARACTER
// ==========================

function saveCharacter() {

    const character = {

        nama: document.getElementById("nama").value,
        umur: document.getElementById("umur").value,
        asal: document.getElementById("asal").value,
        ciri: document.getElementById("ciri").value,
        kepribadian: document.getElementById("kepribadian").value,
        pakaian: document.getElementById("pakaian").value,
        suara: document.getElementById("suara").value,
        background: document.getElementById("background").value

    };

    localStorage.setItem(
        "ckstudio_character",
        JSON.stringify(character)
    );

    alert("✅ Character berhasil disimpan");

}

// ==========================
// MUAT CHARACTER
// ==========================

function loadCharacter() {

    const data = localStorage.getItem("ckstudio_character");

    if (!data) {

        alert("Belum ada karakter yang disimpan");

        return;

    }

    const c = JSON.parse(data);

    document.getElementById("nama").value = c.nama;
    document.getElementById("umur").value = c.umur;
    document.getElementById("asal").value = c.asal;
    document.getElementById("ciri").value = c.ciri;
    document.getElementById("kepribadian").value = c.kepribadian;
    document.getElementById("pakaian").value = c.pakaian;
    document.getElementById("suara").value = c.suara;
    document.getElementById("background").value = c.background;

    generateCharacter();

}

// ==========================
// HAPUS CHARACTER
// ==========================

function clearCharacter() {

    if (!confirm("Hapus Character?")) return;

    localStorage.removeItem("ckstudio_character");

    document.getElementById("nama").value = "";
    document.getElementById("umur").value = "";
    document.getElementById("asal").value = "";
    document.getElementById("ciri").value = "";
    document.getElementById("kepribadian").value = "";
    document.getElementById("pakaian").value = "";
    document.getElementById("suara").value = "";
    document.getElementById("background").value = "";
    document.getElementById("hasilCharacter").value = "";

}

// ==========================
// GENERATE SCENE
// ==========================

function generateScene() {

    const dna = document.getElementById("hasilCharacter").value;

    const judul = document.getElementById("judul").value;
    const lokasi = document.getElementById("lokasi").value;
    const waktu = document.getElementById("waktu").value;
    const cuaca = document.getElementById("cuaca").value;
    const mood = document.getElementById("mood").value;
    const aksi = document.getElementById("aksi").value;
    const ekspresi = document.getElementById("ekspresi").value;
    const kamera = document.getElementById("kamera").value;
    const dialog = document.getElementById("dialog").value;
    const sound = document.getElementById("sound").value;

    const prompt = `🎬 SCENE PROMPT

${dna}

=================================

Judul Scene:
${judul}

Lokasi:
${lokasi}

Waktu:
${waktu}

Cuaca:
${cuaca}

Mood:
${mood}

Aksi:
${aksi}

Ekspresi:
${ekspresi}

Dialog:
${dialog}

Gerakan Kamera:
${kamera}

Ambient Sound:
${sound}

Lighting:
Natural cinematic lighting

Visual Style:
Ultra realistic
Movie Quality
8K
Highly Detailed
Consistent Character

Negative Prompt:
Text
Watermark
Logo
Blurry
Low Quality
Extra Fingers
Extra Arms
Duplicate Character
Artifacts
`;

    document.getElementById("hasilScene").value = prompt;

}

// ==========================
// COPY PROMPT
// ==========================

function copyScene() {

    const output = document.getElementById("hasilScene");

    output.select();

    document.execCommand("copy");

    alert("✅ Prompt berhasil disalin");

}

// ==========================
// DOWNLOAD TXT
// ==========================

function downloadPrompt() {

    const text = document.getElementById("hasilScene").value;

    const blob = new Blob([text], { type: "text/plain" });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "ScenePrompt.txt";

    link.click();

}
