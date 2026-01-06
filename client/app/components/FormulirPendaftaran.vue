<script setup>
import Fuse from "fuse.js";

const formData = ref({
  sourceInfo: "",
  regType: "",
  studyProgram: "",
  fullName: "",
  nik: "",
  gender: "",
  birthPlace: "",
  birthDate: "",
  religion: "", // Added
  maritalStatus: "", // Added
  job: "", // Added
  nationality: "", // Added
  ktpAddress: "",
  currentAddress: "",
  lastSchool: "",
  gradYear: "",
  jobStatus: "",
  phone: "",
  email: "",
  fatherName: "",
  fatherJob: "",
  fatherEducation: "",
  motherName: "",
  motherJob: "",
  motherEducation: "",
  jacketSize: "",
  ktpPhoto: null,
  kkPhoto: null,
  ijazahPhoto: null,
});

const previews = ref({
  ktpPhoto: null,
  kkPhoto: null,
  ijazahPhoto: null,
});

const isOcrLoading = ref(false);

// City Autocomplete State
const cities = ref([]);
const districts = ref([]);
const villages = ref([]);
const provinces = ref([]);
const isCityDropdownVisible = ref(false);

const loadCities = async () => {
  if (cities.value.length > 0) return;
  try {
    const [citiesResp, districtsResp, villagesResp, provincesResp] =
      await Promise.all([
        fetch("/kota.json"),
        fetch("/kecamatan.json"),
        fetch("/kelurahan.json"),
        fetch("/provinsi.json"),
      ]);

    cities.value = await citiesResp.json();
    districts.value = await districtsResp.json();
    villages.value = await villagesResp.json();
    provinces.value = await provincesResp.json();

    console.log("[Autocomplete] Data loaded:", {
      cities: cities.value.length,
      districts: districts.value.length,
      villages: villages.value.length,
      provinces: provinces.value.length,
    });
  } catch (err) {
    console.warn("[Autocomplete] Failed to load location data:", err);
  }
};

const findBestMatch = (query, list) => {
  if (!query || !list || list.length === 0) return null;
  const q = query.trim();
  if (!q) return null;

  // 1. Exact match (case insensitive, ignoring whitespace)
  const qClean = q.toLowerCase().replace(/\s+/g, "");
  const exact = list.find(
    (item) => item.name.toLowerCase().replace(/\s+/g, "") === qClean,
  );
  if (exact) return exact;

  // 2. Fuse.js fuzzy matching
  const fuse = new Fuse(list, {
    keys: ["name"],
    threshold: 0.4, // Balanced: lower is stricter, higher is more fuzzy
    ignoreLocation: true, // Matching anywhere in the string
    findAllMatches: false,
  });

  const results = fuse.search(q);
  return results.length > 0 ? results[0].item : null;
};

const filteredCities = computed(() => {
  const query = formData.value.birthPlace.toLowerCase().trim();
  if (!query) return [];

  const results = [];

  // Search Cities
  const cityMatches = cities.value
    .filter((c) => c.name.toLowerCase().includes(query))
    .map((c) => ({ id: c.id, name: c.name, type: "Kota/Kab" }));
  results.push(...cityMatches);

  // Search Districts (if we need more results)
  if (results.length < 20) {
    const districtMatches = districts.value
      .filter((d) => d.name.toLowerCase().includes(query))
      .map((d) => ({ id: d.id, name: d.name, type: "Kecamatan" }));
    results.push(...districtMatches);
  }

  // Search Villages (if we still need more results)
  if (results.length < 20) {
    const villageMatches = villages.value
      .filter((v) => v.name.toLowerCase().includes(query))
      .map((v) => ({ id: v.id, name: v.name, type: "Kel/Desa" }));
    results.push(...villageMatches);
  }

  return results.slice(0, 20);
});

const selectCity = (cityName) => {
  formData.value.birthPlace = cityName.toUpperCase();
  isCityDropdownVisible.value = false;
};

const findFormalCity = (query) => {
  if (!query) return query;
  const q = query.toLowerCase().trim();

  // Helper for fuzzy search
  const match =
    findBestMatch(q, cities.value) ||
    findBestMatch(q, districts.value) ||
    findBestMatch(q, villages.value);

  return match ? match.name : query;
};

const validateCity = () => {
  if (!formData.value.birthPlace) return;
  const formal = findFormalCity(formData.value.birthPlace).toUpperCase();

  // Check existence across all datasets
  const exists =
    cities.value.some((c) => c.name.toUpperCase() === formal) ||
    districts.value.some((d) => d.name.toUpperCase() === formal) ||
    villages.value.some((v) => v.name.toUpperCase() === formal);

  if (exists) {
    formData.value.birthPlace = formal;
  } else {
    formData.value.birthPlace = "";
  }
};

const handleBirthPlaceBlur = () => {
  setTimeout(() => {
    isCityDropdownVisible.value = false;
    validateCity();
  }, 200);
};

const handleSubmit = () => {
  console.log("Form submitted:", formData.value);
  alert("Pendaftaran berhasil dikirim!");
};

const handleFileUpload = async (event, field) => {
  const file = event.target.files[0];
  if (file) {
    // Revoke old preview if exists
    if (previews.value[field]) {
      URL.revokeObjectURL(previews.value[field]);
    }

    formData.value[field] = file;
    previews.value[field] = URL.createObjectURL(file);

    if (field === "ktpPhoto") {
      // Reset fields before processing
      formData.value.fullName = "";
      formData.value.nik = "";
      formData.value.gender = "";
      formData.value.birthPlace = "";
      formData.value.birthDate = "";
      formData.value.religion = "";
      formData.value.maritalStatus = "";
      formData.value.job = "";
      formData.value.nationality = "";
      formData.value.ktpAddress = "";

      await processKtpOcr(file);
    }
  }
};

const processKtpOcr = async (file) => {
  isOcrLoading.value = true;

  try {
    const body = new FormData();
    body.append("file", file);

    console.log("[OCR] Calling external API...");
    const response = await fetch("https://ktp-ocr.kadin360.id/scan-ktp", {
      method: "POST",
      body: body,
    });

    if (!response.ok) throw new Error("API Connection Failed");

    const data = await response.json();
    console.log("[OCR] Full API Response JSON:", JSON.stringify(data, null, 2));

    // Support both {result: {...}} and flat structure
    const ocr = data.result || data;

    // Direct mapping to the specific JSON structure provided by the user
    formData.value.nik = ocr.nik || "";
    formData.value.fullName = ocr.nama || ocr.name || "";
    formData.value.religion = ocr.agama || "";
    formData.value.maritalStatus = ocr.status_perkawinan || "";
    formData.value.job = ocr.pekerjaan || "";
    const rawNationality = (ocr.kewarganegaraan || "").toUpperCase();
    if (
      rawNationality.includes("WNI") ||
      rawNationality.includes("INDONESIA")
    ) {
      formData.value.nationality = "WNI";
    } else if (
      rawNationality.includes("WNA") ||
      rawNationality.includes("ASING")
    ) {
      formData.value.nationality = "WNA";
    } else {
      formData.value.nationality = "";
    }

    const gender = ocr.jenis_kelamin || ocr.gender || "";
    if (gender.match(/LAKI/i)) formData.value.gender = "Laki-Laki";
    else if (gender.match(/PEREMPUAN/i)) formData.value.gender = "Perempuan";

    // Matching birth place with formal names
    await loadCities();
    const rawBirthPlace = ocr.tempat_lahir || ocr.birth_place || "";
    formData.value.birthPlace = findFormalCity(rawBirthPlace).toUpperCase();

    // Convert DD-MM-YYYY to YYYY-MM-DD for input[type=date]
    const tgl = ocr.tanggal_lahir || ocr.birth_date || "";
    if (tgl && tgl.includes("-")) {
      const parts = tgl.split("-");
      if (parts.length === 3) {
        // If it looks like D-M-Y (part 3 is year)
        if (parts[2].length === 4) {
          formData.value.birthDate = `${parts[2]}-${parts[1].padStart(
            2,
            "0",
          )}-${parts[0].padStart(2, "0")}`;
        } else if (parts[0].length === 4) {
          // If already Y-M-D
          formData.value.birthDate = tgl;
        }
      }
    } else {
      formData.value.birthDate = tgl;
    }

    // Address construction with specific formatting
    const rawText = ocr.raw_text || "";
    // 1. Context Extraction (from coordinate lines)
    const coordLines = rawText
      .split("\n")
      .filter((line) => line.trim().startsWith("["))
      .map((line) => line.replace(/^\[\d+,\d+\]\s*/, "").trim());

    let contextProv = null;
    let contextKota = null;

    if (coordLines.length >= 1) {
      contextProv = findBestMatch(coordLines[0], provinces.value);
    }
    if (coordLines.length >= 2) {
      contextKota = findBestMatch(coordLines[1], cities.value);
    }

    // 2. Hierarchical Extraction with Context-Aware Fallback
    let matchedKelurahan = null;
    let matchedKecamatan = null;
    let matchedKota = null;
    let matchedProvinsi = null;

    const rawKel = ocr.kelurahan || ocr.kel_desa || "";
    const rawKec = ocr.kecamatan || "";

    // Priority 1: Match Kelurahan with Context
    if (rawKel) {
      // Use Fuse directly to get multiple potential matches if needed
      const fuseKel = new Fuse(villages.value, {
        keys: ["name"],
        threshold: 0.4,
      });
      const results = fuseKel.search(rawKel);

      if (results.length > 0) {
        // Try to find the best match that aligns with our context
        let bestContextualMatch = null;

        for (const res of results.slice(0, 10)) {
          const v = res.item;
          const k = districts.value.find((d) => d.id === v.kecamatan_id);
          if (!k) continue;
          const c = cities.value.find((ct) => ct.id === k.kota_id);
          if (!c) continue;
          const p = provinces.value.find((pr) => pr.id === c.provinsi_id);

          // Check alignment with OCR context
          const kotaMatch = contextKota && c.id === contextKota.id;
          const provMatch = contextProv && p && p.id === contextProv.id;

          if (kotaMatch || provMatch) {
            bestContextualMatch = { v, k, c, p };
            break;
          }
        }

        // If found contextual match, use it. Otherwise use the top fuzzy match.
        if (bestContextualMatch) {
          matchedKelurahan = bestContextualMatch.v;
          matchedKecamatan = bestContextualMatch.k;
          matchedKota = bestContextualMatch.c;
          matchedProvinsi = bestContextualMatch.p;
        } else {
          matchedKelurahan = results[0].item;
          matchedKecamatan = districts.value.find(
            (d) => d.id === matchedKelurahan.kecamatan_id,
          );
          if (matchedKecamatan) {
            matchedKota = cities.value.find(
              (c) => c.id === matchedKecamatan.kota_id,
            );
            if (matchedKota) {
              matchedProvinsi = provinces.value.find(
                (p) => p.id === matchedKota.provinsi_id,
              );
            }
          }
        }
      }
    }

    // Priority 2: Match Kecamatan (if Kelurahan matching failed)
    if (!matchedKelurahan && rawKec) {
      const fuseKec = new Fuse(districts.value, {
        keys: ["name"],
        threshold: 0.4,
      });
      const results = fuseKec.search(rawKec);

      if (results.length > 0) {
        let bestContextualMatch = null;
        for (const res of results.slice(0, 10)) {
          const k = res.item;
          const c = cities.value.find((ct) => ct.id === k.kota_id);
          if (!c) continue;
          const p = provinces.value.find((pr) => pr.id === c.provinsi_id);

          const kotaMatch = contextKota && c.id === contextKota.id;
          const provMatch = contextProv && p && p.id === contextProv.id;

          if (kotaMatch || provMatch) {
            bestContextualMatch = { k, c, p };
            break;
          }
        }

        if (bestContextualMatch) {
          matchedKecamatan = bestContextualMatch.k;
          matchedKota = bestContextualMatch.c;
          matchedProvinsi = bestContextualMatch.p;
        } else {
          matchedKecamatan = results[0].item;
          matchedKota = cities.value.find(
            (c) => c.id === matchedKecamatan.kota_id,
          );
          if (matchedKota) {
            matchedProvinsi = provinces.value.find(
              (p) => p.id === matchedKota.provinsi_id,
            );
          }
        }
      }
    }

    // Priority 3: Fallback to context-based results if matching failed but context exists
    if (!matchedProvinsi && contextProv) matchedProvinsi = contextProv;
    if (!matchedKota && contextKota) matchedKota = contextKota;

    // Normalize final values for address construction
    let province = matchedProvinsi ? `PROVINSI ${matchedProvinsi.name}` : "";
    let kabupaten = "";
    if (matchedKota) {
      const isKota = matchedKota.name.match(/KOTA/i);
      kabupaten = `${isKota ? "KOTA" : "KABUPATEN"} ${matchedKota.name.replace(/KABUPATEN|KOTA/gi, "").trim()}`;
    }

    const addressParts = [];

    // 3. Fallback for Alamat if empty
    let alamat = (ocr.alamat || ocr.address || "").toUpperCase();
    if (!alamat) {
      const alamatMatch =
        rawText.match(/Alamal\s*(?:[:-])?\s*(.+)/i) ||
        rawText.match(/Alamat\s*(?:[:-])?\s*(.+)/i);
      if (alamatMatch)
        alamat = alamatMatch[1]
          .split("\n")[0]
          .replace(/\[.*\]\s*/, "")
          .trim()
          .toUpperCase();
    }
    if (alamat) addressParts.push(alamat);

    // 4. Fallback for RT/RW if empty or messy (e.g. 0021010 -> 002/010)
    let rtRwRaw = (ocr.rt_rw || "").toUpperCase();
    if (!rtRwRaw || rtRwRaw.length < 3) {
      const rtRwMatch =
        rawText.match(/RT\/?RW\s*(?:[:-])?\s*(\d{3,})(\d{3,})/i) ||
        rawText.match(/RT\/?RW\s*(?:[:-])?\s*(\d{3})\/?(\d{3})/i) ||
        rawText.match(/(\d{3,})[\/\s](\d{3,})/);
      if (rtRwMatch) {
        const rt = rtRwMatch[1].slice(-3);
        const rw = rtRwMatch[2].slice(-3);
        rtRwRaw = `${rt}/${rw}`;
      }
    }

    if (rtRwRaw) {
      if (rtRwRaw.includes("/")) {
        const [rt, rw] = rtRwRaw.split("/");
        addressParts.push(
          `RT ${rt.trim().padStart(3, "0")}/RW ${rw.trim().padStart(3, "0")}`,
        );
      } else if (rtRwRaw.length === 6) {
        addressParts.push(
          `RT ${rtRwRaw.slice(0, 3)}/RW ${rtRwRaw.slice(3, 6)}`,
        );
      } else {
        addressParts.push(`RT/RW ${rtRwRaw}`);
      }
    }

    // 5. Kelurahan
    const kelName = matchedKelurahan
      ? matchedKelurahan.name
      : ocr.kelurahan || ocr.kel_desa || "";
    if (kelName) {
      addressParts.push(`KELURAHAN ${kelName.toUpperCase()}`);
    }

    // 6. Kecamatan
    const kecName = matchedKecamatan
      ? matchedKecamatan.name
      : ocr.kecamatan || "";
    if (kecName) {
      addressParts.push(`KECAMATAN ${kecName.toUpperCase()}`);
    }

    if (kabupaten) addressParts.push(kabupaten.toUpperCase());
    if (province) addressParts.push(province.toUpperCase());

    formData.value.ktpAddress = addressParts
      .filter(Boolean)
      .join(", ")
      .toUpperCase();
  } catch (error) {
    console.error("[OCR] Processing Error:", error);
  } finally {
    isOcrLoading.value = false;
  }
};
</script>

<template>
  <div
    class="min-h-screen bg-bg-primary text-text-primary selection:bg-brand-primary/30 font-['Outfit'] transition-colors duration-300"
  >
    <LandingNavbar />

    <main class="pt-32 pb-20 px-6">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <div class="mb-12 text-center">
          <h1
            class="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-text-primary via-text-primary to-text-primary/40 bg-clip-text text-transparent"
          >
            Formulir Pendaftaran
          </h1>
          <p class="text-text-muted text-lg">
            Silakan lengkapi data diri Anda untuk bergabung dengan STAI Sayid
            Sabiq Indramayu.
          </p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-8">
          <!-- Section 1: Informasi Awal -->
          <section
            class="bg-bg-surface backdrop-blur-xl border border-border rounded-[32px] p-8 md:p-10 shadow-2xl transition-colors duration-300"
          >
            <h2
              class="text-xl font-bold mb-8 flex items-center gap-3 text-brand-accent"
            >
              <span
                class="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center text-sm"
                >01</span
              >
              Informasi Pendaftaran
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >Dari mana anda mendapatkan informasi tentang STAI Sayid
                  Sabiq? *</label
                >
                <div class="grid grid-cols-1 gap-3">
                  <label
                    v-for="opt in [
                      'Media Sosial',
                      'Sosialisasi oleh pihak kampus',
                      'Individu/ Orang tertentu',
                    ]"
                    :key="opt"
                    class="flex items-center gap-3 p-4 rounded-2xl bg-bg-surface border border-border hover:border-brand-accent/30 transition-all cursor-pointer group"
                  >
                    <input
                      type="radio"
                      v-model="formData.sourceInfo"
                      :value="opt"
                      class="w-4 h-4 accent-brand-accent"
                      required
                    />
                    <span
                      class="text-sm text-text-muted group-hover:text-text-primary transition-colors"
                      >{{ opt }}</span
                    >
                  </label>
                </div>
              </div>

              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >Jenis Pendaftaran Mahasiswa *</label
                >
                <div class="grid grid-cols-1 gap-3">
                  <label
                    v-for="opt in [
                      'Mahasiswa Baru Reguler',
                      'Mahasiswa Baru Pegiat Dakwah',
                      'Pindahan - Alih Jenjang',
                    ]"
                    :key="opt"
                    class="flex items-center gap-3 p-4 rounded-2xl bg-bg-surface border border-border hover:border-brand-primary/30 transition-all cursor-pointer group"
                  >
                    <input
                      type="radio"
                      v-model="formData.regType"
                      :value="opt"
                      class="w-4 h-4 accent-brand-primary"
                      required
                    />
                    <span
                      class="text-sm text-text-muted group-hover:text-text-primary transition-colors"
                      >{{ opt }}</span
                    >
                  </label>
                </div>
              </div>
            </div>
          </section>

          <!-- Section 2: Deskripsi Pendaftaran -->
          <section
            class="bg-bg-surface backdrop-blur-xl border border-border rounded-[32px] p-8 md:p-10 shadow-2xl"
          >
            <h2
              class="text-xl font-bold mb-8 flex items-center gap-3 text-brand-primary"
            >
              <span
                class="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-sm"
                >02</span
              >
              Deskripsi Pendaftaran
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >Program Studi yang dipilih *</label
                >
                <select
                  v-model="formData.studyProgram"
                  class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary focus:outline-none focus:border-brand-accent/50 transition-all appearance-none"
                  required
                >
                  <option value="" disabled selected class="bg-[#050508]">
                    Pilih Program Studi
                  </option>
                  <option
                    value="Pendidikan Agama Islam (PAI)"
                    class="bg-bg-primary"
                  >
                    Pendidikan Agama Islam (PAI)
                  </option>
                  <option value="Perbankan Syariah (PSy)" class="bg-[#050508]">
                    Perbankan Syariah (PSy)
                  </option>
                  <option
                    value="Pendidikan Bahasa Arab (PBA)"
                    class="bg-bg-primary"
                  >
                    Pendidikan Bahasa Arab (PBA)
                  </option>
                </select>
              </div>
            </div>
          </section>

          <!-- Section 3: Data Pribadi -->
          <section
            class="bg-bg-surface backdrop-blur-xl border border-border rounded-[32px] p-8 md:p-10 shadow-2xl relative overflow-hidden"
          >
            <!-- OCR Loading Overlay -->
            <div
              v-if="isOcrLoading"
              class="absolute inset-0 bg-bg-primary/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center gap-4"
            >
              <div
                class="w-12 h-12 border-4 border-brand-accent border-t-transparent rounded-full animate-spin"
              ></div>
              <p class="text-brand-accent font-bold animate-pulse">
                Memproses Data KTP...
              </p>
            </div>

            <h2
              class="text-xl font-bold mb-8 flex items-center gap-3 text-brand-accent"
            >
              <span
                class="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center text-sm"
                >03</span
              >
              Data Pribadi
            </h2>

            <div class="space-y-8">
              <!-- KTP Upload Section (Moved here) -->
              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >Upload Foto KTP (Untuk Auto-fill) *</label
                >
                <div class="relative group max-w-md">
                  <input
                    type="file"
                    @change="handleFileUpload($event, 'ktpPhoto')"
                    class="hidden"
                    id="ktp"
                    required
                  />
                  <label
                    for="ktp"
                    :class="[
                      'flex items-center gap-6 p-8 min-h-[180px] border-2 border-dashed rounded-[24px] transition-all cursor-pointer bg-bg-surface overflow-hidden relative group/upload',
                      formData.ktpPhoto
                        ? 'border-brand-primary bg-brand-primary/5'
                        : 'border-border hover:border-brand-accent/30 hover:bg-bg-surface/50',
                    ]"
                  >
                    <!-- Preview Image -->
                    <div v-if="previews.ktpPhoto" class="absolute inset-0 z-0">
                      <img
                        :src="previews.ktpPhoto"
                        class="w-full h-full object-cover"
                      />
                      <div
                        class="absolute inset-0 bg-black/40 opacity-0 group-hover/upload:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <span class="text-white text-sm font-bold"
                          >Ganti Foto</span
                        >
                      </div>
                    </div>

                    <div
                      v-if="!previews.ktpPhoto"
                      class="w-16 h-16 rounded-xl flex items-center justify-center bg-bg-surface group-hover:bg-brand-accent/20 transition-colors shrink-0"
                    >
                      <svg
                        class="w-8 h-8 text-text-muted group-hover:text-brand-accent transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                        ></path>
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                        ></path>
                      </svg>
                    </div>

                    <div v-if="!previews.ktpPhoto" class="flex-1 min-w-0">
                      <p class="font-bold text-sm">
                        {{
                          formData.ktpPhoto ? "KTP Terunggah" : "Pilih Foto KTP"
                        }}
                      </p>
                      <p class="text-xs text-text-muted">
                        {{
                          formData.ktpPhoto
                            ? formData.ktpPhoto.name
                            : "Data pribadi akan terisi otomatis"
                        }}
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-4">
                  <label class="block text-sm font-medium text-text-secondary"
                    >Nama Lengkap *</label
                  >
                  <input
                    type="text"
                    v-model="formData.fullName"
                    placeholder="Masukkan nama sesuai KTP"
                    class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-accent/50 transition-all"
                    required
                  />
                </div>

                <div class="space-y-4">
                  <label class="block text-sm font-medium text-text-secondary"
                    >N I K *</label
                  >
                  <input
                    type="text"
                    v-model="formData.nik"
                    placeholder="Isilah nomor NIK dengan benar"
                    class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-accent/50 transition-all"
                    required
                  />
                </div>

                <div class="space-y-4">
                  <label class="block text-sm font-medium text-text-secondary"
                    >Jenis Kelamin *</label
                  >
                  <div class="flex gap-4">
                    <label
                      v-for="opt in ['Laki-Laki', 'Perempuan']"
                      :key="opt"
                      class="flex items-center gap-3 p-4 flex-1 rounded-2xl bg-bg-surface border border-border hover:border-brand-accent/30 transition-all cursor-pointer group"
                    >
                      <input
                        type="radio"
                        v-model="formData.gender"
                        :value="opt"
                        class="w-4 h-4 accent-brand-accent"
                        required
                      />
                      <span
                        class="text-sm text-text-muted group-hover:text-text-primary transition-colors"
                        >{{ opt }}</span
                      >
                    </label>
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-4">
                    <label class="block text-sm font-medium text-text-secondary"
                      >Tempat Lahir *</label
                    >
                    <div class="relative">
                      <input
                        type="text"
                        v-model="formData.birthPlace"
                        placeholder="Kota"
                        class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-accent/50 transition-all"
                        required
                        @focus="
                          loadCities();
                          isCityDropdownVisible = true;
                        "
                        @blur="handleBirthPlaceBlur"
                      />
                      <!-- Autocomplete Dropdown -->
                      <div
                        v-if="
                          isCityDropdownVisible && filteredCities.length > 0
                        "
                        class="absolute z-50 w-full mt-2 bg-bg-surface border border-border rounded-xl shadow-2xl max-h-60 overflow-y-auto backdrop-blur-xl"
                      >
                        <div
                          v-for="city in filteredCities"
                          :key="city.id"
                          @mousedown="selectCity(city.name)"
                          class="p-4 hover:bg-brand-accent/10 cursor-pointer border-b border-border/50 last:border-none transition-colors group/item"
                        >
                          <div class="flex items-center justify-between">
                            <p class="text-sm font-medium text-text-primary">
                              {{ city.name }}
                            </p>
                            <span
                              class="text-[10px] px-2 py-1 rounded-full bg-bg-surface border border-border text-text-muted group-hover/item:border-brand-accent/30 group-hover/item:text-brand-accent transition-all"
                            >
                              {{ city.type }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="space-y-4">
                    <label class="block text-sm font-medium text-text-secondary"
                      >Tanggal Lahir *</label
                    >
                    <input
                      type="date"
                      v-model="formData.birthDate"
                      class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary focus:outline-none focus:border-brand-accent/50 transition-all"
                      required
                    />
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-4">
                    <label class="block text-sm font-medium text-text-secondary"
                      >Agama *</label
                    >
                    <input
                      type="text"
                      v-model="formData.religion"
                      placeholder="Agama"
                      class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary focus:outline-none focus:border-brand-accent/50 transition-all font-['Inter']"
                      required
                    />
                  </div>
                  <div class="space-y-4">
                    <label class="block text-sm font-medium text-text-secondary"
                      >Status Perkawinan *</label
                    >
                    <input
                      type="text"
                      v-model="formData.maritalStatus"
                      placeholder="Status"
                      class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary focus:outline-none focus:border-brand-accent/50 transition-all font-['Inter']"
                      required
                    />
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-4">
                    <label class="block text-sm font-medium text-text-secondary"
                      >Pekerjaan *</label
                    >
                    <input
                      type="text"
                      v-model="formData.job"
                      placeholder="Pekerjaan"
                      class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary focus:outline-none focus:border-brand-accent/50 transition-all font-['Inter']"
                      required
                    />
                  </div>
                  <div class="space-y-4">
                    <label class="block text-sm font-medium text-text-secondary"
                      >Kewarganegaraan *</label
                    >
                    <select
                      v-model="formData.nationality"
                      class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary focus:outline-none focus:border-brand-accent/50 transition-all font-['Inter'] appearance-none"
                      required
                    >
                      <option value="" disabled selected>
                        Pilih Kewarganegaraan
                      </option>
                      <option value="WNI">WNI</option>
                      <option value="WNA">WNA</option>
                    </select>
                  </div>
                </div>

                <div class="space-y-4 md:col-span-2">
                  <label class="block text-sm font-medium text-text-secondary"
                    >Alamat Sesuai KTP *</label
                  >
                  <textarea
                    v-model="formData.ktpAddress"
                    rows="3"
                    placeholder="Masukkan alamat lengkap sesuai KTP"
                    class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary focus:outline-none focus:border-brand-accent/50 transition-all resize-none font-['Inter']"
                    required
                  ></textarea>
                </div>

                <div class="space-y-4 md:col-span-2">
                  <label class="block text-sm font-medium text-text-secondary"
                    >Alamat Saat ini *</label
                  >
                  <textarea
                    v-model="formData.currentAddress"
                    rows="3"
                    placeholder="Masukkan alamat tempat tinggal sekarang"
                    class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary focus:outline-none focus:border-brand-accent/50 transition-all resize-none font-['Inter']"
                    required
                  ></textarea>
                </div>
              </div>
            </div>
          </section>

          <!-- Section 4: Pendidikan & Pekerjaan -->
          <section
            class="bg-bg-surface backdrop-blur-xl border border-border rounded-[32px] p-8 md:p-10 shadow-2xl"
          >
            <h2
              class="text-xl font-bold mb-8 flex items-center gap-3 text-brand-primary"
            >
              <span
                class="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-sm"
                >04</span
              >
              Pendidikan & Pekerjaan
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >Nama Lembaga/Sekolah Terakhir *</label
                >
                <input
                  type="text"
                  v-model="formData.lastSchool"
                  placeholder="Isikan nama sekolah terakhir anda"
                  class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-primary/50 transition-all"
                  required
                />
              </div>

              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >Tahun Lulus *</label
                >
                <input
                  type="number"
                  v-model="formData.gradYear"
                  placeholder="Contoh: 2023"
                  class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-primary/50 transition-all"
                  required
                />
              </div>

              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >Status Pekerjaan *</label
                >
                <div class="flex gap-4">
                  <label
                    v-for="opt in ['Bekerja', 'Tidak Bekerja']"
                    :key="opt"
                    class="flex items-center gap-3 p-4 flex-1 rounded-2xl bg-bg-surface border border-border hover:border-brand-primary/30 transition-all cursor-pointer group"
                  >
                    <input
                      type="radio"
                      v-model="formData.jobStatus"
                      :value="opt"
                      class="w-4 h-4 accent-brand-primary"
                      required
                    />
                    <span
                      class="text-sm text-text-muted group-hover:text-text-primary transition-colors"
                      >{{ opt }}</span
                    >
                  </label>
                </div>
              </div>
            </div>
          </section>

          <!-- Section 5: Kontak -->
          <section
            class="bg-bg-surface backdrop-blur-xl border border-border rounded-[32px] p-8 md:p-10 shadow-2xl"
          >
            <h2
              class="text-xl font-bold mb-8 flex items-center gap-3 text-brand-accent"
            >
              <span
                class="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center text-sm"
                >05</span
              >
              Kontak
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >No Telpon/ WA *</label
                >
                <input
                  type="tel"
                  v-model="formData.phone"
                  placeholder="Contoh: 08123456789"
                  class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-accent/50 transition-all"
                  required
                />
              </div>

              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >Email *</label
                >
                <input
                  type="email"
                  v-model="formData.email"
                  placeholder="Isikan alamat email dengan benar"
                  class="w-full bg-bg-surface border border-border rounded-2xl p-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-accent/50 transition-all"
                  required
                />
              </div>
            </div>
          </section>

          <!-- Section 6: Data Orang Tua -->
          <section
            class="bg-bg-surface backdrop-blur-xl border border-border rounded-[32px] p-8 md:p-10 shadow-2xl"
          >
            <h2
              class="text-xl font-bold mb-8 flex items-center gap-3 text-brand-primary"
            >
              <span
                class="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-sm"
                >06</span
              >
              Data Orang Tua
            </h2>

            <div class="space-y-12">
              <!-- Ayah -->
              <div class="space-y-6">
                <h3
                  class="text-md font-semibold text-text-secondary flex items-center gap-2"
                >
                  <div class="w-2 h-2 rounded-full bg-brand-primary"></div>
                  Data Ayah
                </h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div class="space-y-3">
                    <label
                      class="text-xs text-text-muted uppercase tracking-widest"
                      >Nama Ayah *</label
                    >
                    <input
                      type="text"
                      v-model="formData.fatherName"
                      class="w-full bg-bg-surface border border-border rounded-xl p-4 text-text-primary focus:outline-none focus:border-brand-primary/30"
                      required
                    />
                  </div>
                  <div class="space-y-3">
                    <label
                      class="text-xs text-text-muted uppercase tracking-widest"
                      >Pekerjaan Ayah *</label
                    >
                    <input
                      type="text"
                      v-model="formData.fatherJob"
                      class="w-full bg-bg-surface border border-border rounded-xl p-4 text-text-primary focus:outline-none focus:border-brand-primary/30"
                      required
                    />
                  </div>
                  <div class="space-y-3">
                    <label
                      class="text-xs text-text-muted uppercase tracking-widest"
                      >Pendidikan Terakhir *</label
                    >
                    <select
                      v-model="formData.fatherEducation"
                      class="w-full bg-bg-surface border border-border rounded-xl p-4 text-text-primary focus:outline-none focus:border-brand-primary/30 appearance-none"
                      required
                    >
                      <option
                        v-for="edu in [
                          'SD',
                          'SMP',
                          'SMA',
                          'Diploma',
                          'S1',
                          'S2',
                          'S3',
                        ]"
                        :key="edu"
                        :value="edu"
                        class="bg-bg-primary"
                      >
                        {{ edu }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Ibu -->
              <div class="space-y-6">
                <h3
                  class="text-md font-semibold text-text-secondary flex items-center gap-2"
                >
                  <div class="w-2 h-2 rounded-full bg-brand-primary"></div>
                  Data Ibu
                </h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div class="space-y-3">
                    <label
                      class="text-xs text-text-muted uppercase tracking-widest"
                      >Nama Ibu *</label
                    >
                    <input
                      type="text"
                      v-model="formData.motherName"
                      class="w-full bg-bg-surface border border-border rounded-xl p-4 text-text-primary focus:outline-none focus:border-brand-primary/30"
                      required
                    />
                  </div>
                  <div class="space-y-3">
                    <label
                      class="text-xs text-text-muted uppercase tracking-widest"
                      >Pekerjaan Ibu *</label
                    >
                    <input
                      type="text"
                      v-model="formData.motherJob"
                      class="w-full bg-bg-surface border border-border rounded-xl p-4 text-text-primary focus:outline-none focus:border-brand-primary/30"
                      required
                    />
                  </div>
                  <div class="space-y-3">
                    <label
                      class="text-xs text-text-muted uppercase tracking-widest"
                      >Pendidikan Terakhir *</label
                    >
                    <select
                      v-model="formData.motherEducation"
                      class="w-full bg-bg-surface border border-border rounded-xl p-4 text-text-primary focus:outline-none focus:border-brand-primary/30 appearance-none"
                      required
                    >
                      <option
                        v-for="edu in [
                          'SD',
                          'SMP',
                          'SMA',
                          'Diploma',
                          'S1',
                          'S2',
                          'S3',
                        ]"
                        :key="edu"
                        :value="edu"
                        class="bg-bg-primary"
                      >
                        {{ edu }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Section 7: Lain-lain & Upload -->
          <section
            class="bg-bg-surface backdrop-blur-xl border border-border rounded-[32px] p-8 md:p-10 shadow-2xl"
          >
            <h2
              class="text-xl font-bold mb-8 flex items-center gap-3 text-brand-accent"
            >
              <span
                class="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center text-sm"
                >07</span
              >
              Tambahan & Berkas
            </h2>

            <div class="space-y-8">
              <div class="space-y-4">
                <label class="block text-sm font-medium text-text-secondary"
                  >Ukuran Jas Almamater *</label
                >
                <div class="flex flex-wrap gap-3">
                  <label
                    v-for="size in ['M', 'L', 'XL', 'XXL']"
                    :key="size"
                    class="flex-1 min-w-[80px] text-center p-4 rounded-xl border border-border bg-bg-surface cursor-pointer hover:border-brand-accent/30 transition-all"
                  >
                    <input
                      type="radio"
                      v-model="formData.jacketSize"
                      :value="size"
                      class="hidden peer"
                      required
                    />
                    <span
                      class="text-text-muted peer-checked:text-brand-accent font-bold transition-colors"
                      >{{ size }}</span
                    >
                  </label>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div class="space-y-3">
                  <label class="text-sm font-medium text-text-secondary"
                    >Upload Kartu Keluarga *</label
                  >
                  <div class="relative group">
                    <input
                      type="file"
                      @change="handleFileUpload($event, 'kkPhoto')"
                      class="hidden"
                      id="kk"
                      required
                    />
                    <label
                      for="kk"
                      class="flex flex-col items-center justify-center p-8 min-h-[200px] border-2 border-dashed border-border rounded-[24px] bg-bg-surface hover:bg-bg-surface/50 hover:border-brand-primary/30 transition-all cursor-pointer overflow-hidden relative group/upload"
                    >
                      <!-- Preview Image -->
                      <div v-if="previews.kkPhoto" class="absolute inset-0 z-0">
                        <img
                          :src="previews.kkPhoto"
                          class="w-full h-full object-cover"
                        />
                        <div
                          class="absolute inset-0 bg-black/40 opacity-0 group-hover/upload:opacity-100 transition-opacity flex items-center justify-center"
                        >
                          <span class="text-white text-xs font-bold"
                            >Ganti Foto</span
                          >
                        </div>
                      </div>

                      <template v-if="!previews.kkPhoto">
                        <svg
                          class="w-8 h-8 text-text-muted mb-2 group-hover:text-brand-primary transition-colors"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                          ></path>
                        </svg>
                        <span
                          class="text-xs text-text-muted group-hover:text-text-primary transition-colors"
                          >{{
                            formData.kkPhoto
                              ? formData.kkPhoto.name
                              : "Max 100 MB"
                          }}</span
                        >
                      </template>
                    </label>
                  </div>
                </div>

                <div class="space-y-3">
                  <label class="text-sm font-medium text-text-secondary"
                    >Upload Ijazah terakhir *</label
                  >
                  <div class="relative group">
                    <input
                      type="file"
                      @change="handleFileUpload($event, 'ijazahPhoto')"
                      class="hidden"
                      id="ijazah"
                      required
                    />
                    <label
                      for="ijazah"
                      class="flex flex-col items-center justify-center p-8 min-h-[200px] border-2 border-dashed border-border rounded-[24px] bg-bg-surface hover:bg-bg-surface/50 hover:border-brand-accent/30 transition-all cursor-pointer overflow-hidden relative group/upload"
                    >
                      <!-- Preview Image -->
                      <div
                        v-if="previews.ijazahPhoto"
                        class="absolute inset-0 z-0"
                      >
                        <img
                          :src="previews.ijazahPhoto"
                          class="w-full h-full object-cover"
                        />
                        <div
                          class="absolute inset-0 bg-black/40 opacity-0 group-hover/upload:opacity-100 transition-opacity flex items-center justify-center"
                        >
                          <span class="text-white text-xs font-bold"
                            >Ganti Foto</span
                          >
                        </div>
                      </div>

                      <template v-if="!previews.ijazahPhoto">
                        <svg
                          class="w-8 h-8 text-text-muted mb-2 group-hover:text-brand-accent transition-colors"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                          ></path>
                        </svg>
                        <span
                          class="text-xs text-text-muted group-hover:text-text-primary transition-colors"
                          >{{
                            formData.ijazahPhoto
                              ? formData.ijazahPhoto.name
                              : "Max 100 MB"
                          }}</span
                        >
                      </template>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Submit Button -->
          <div class="pt-8 flex flex-col items-center gap-6">
            <button
              type="submit"
              class="w-full md:w-auto px-12 py-5 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent text-white font-bold text-lg shadow-[0_0_30px_rgba(0,103,56,0.3)] hover:shadow-[0_0_50px_rgba(251,176,59,0.4)] hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
            >
              Kirim Pendaftaran
              <svg
                class="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 5l7 7-7 7M5 5l7 7-7 7"
                ></path>
              </svg>
            </button>
            <p class="text-text-muted text-sm">
              * Pastikan semua data yang diisi sudah benar dan sesuai asli.
            </p>
          </div>
        </form>
      </div>
    </main>

    <LandingFooter />
  </div>
</template>

<style scoped>
/* Custom radio & select styles */
input[type="radio"]:checked {
  background-color: currentColor;
}

input[type="date"]::-webkit-calendar-picker-indicator {
  filter: invert(1);
  opacity: 0.5;
  cursor: pointer;
}

select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1.5rem center;
  background-size: 1rem;
}

/* Section hover animation */
section {
  transition:
    transform 0.3s ease,
    border-color 0.3s ease;
}

section:hover {
  border-color: rgba(255, 255, 255, 0.2);
}
</style>
