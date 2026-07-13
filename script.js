// =========================
// CHARACTER DNA GENERATOR
// =========================

function generateCharacter() {

    const nama = document.getElementById("nama").value;
    const umur = document.getElementById("umur").value;
    const asal = document.getElementById("asal").value;
    const ciri = document.getElementById("ciri").value;
    const kepribadian = document.getElementById("kepribadian").value;
    const pakaian = document.getElementById("pakaian").value;
    const suara = document.getElementById("suara").value;
    const background = document.getElementById("background").value;

    const prompt = `

==============================
MASTER CHARACTER DNA
==============================

Name:
${nama}

Age:
${umur}

Ethnicity:
${asal}

Physical Appearance:
${ciri}

Personality:
${kepribadian}

Clothing:
${pakaian}

Voice:
${suara}

Background:
${background}

Consistency Rule:
Use the exact same face,
body shape,
hair,
voice,
clothing,
and personality
in every scene.

`;

    document.getElementById("hasilCharacter").value = prompt;

}



// =========================
// SCENE GENERATOR
// =========================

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

    const prompt = `

===================================
CINEMATIC VIDEO PROMPT
===================================

Scene Title:
${judul}

${dna}

-----------------------------------

Location:
${lokasi}

Time:
${waktu}

Weather:
${cuaca}

Mood:
${mood}

Action:
${aksi}

Expression:
${ekspresi}

Dialogue:
${dialog}

Camera Movement:
${kamera}

Ambient Sound:
${sound}

Lighting:
Natural cinematic lighting.

Visual Style:
Ultra realistic,
cinematic,
8K,
movie quality,
high detail,
realistic skin texture,
consistent character appearance.

Negative Prompt:
Text,
watermark,
logo,
blurry,
low quality,
extra fingers,
extra limbs,
deformed face,
duplicate character,
artifacts,
noise,
distortion.

`;

    document.getElementById("hasilScene").value = prompt;

}
