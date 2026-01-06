<template>
  <div
    id="programs"
    class="relative py-24 px-6 bg-bg-primary transition-colors duration-300 overflow-hidden"
  >
    <!-- Section Glows -->
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] blur-[180px] rounded-full transition-all duration-1000 opacity-20"
      :style="{ backgroundColor: activeProgram.color }"
    ></div>

    <div class="max-w-7xl mx-auto relative z-10">
      <div class="text-center mb-16">
        <h2
          class="text-4xl lg:text-5xl font-bold text-text-primary mb-4 tracking-tight"
        >
          Program Studi Unggulan
        </h2>
        <p class="text-text-muted max-w-2xl mx-auto">
          Kami menghadirkan kurikulum yang mengintegrasikan nilai keislaman
          dengan kebutuhan industri modern.
        </p>
      </div>

      <div class="flex flex-wrap justify-center gap-4 mb-16">
        <button
          v-for="program in programs"
          :key="program.id"
          @click="setActiveProgram(program.id)"
          class="px-8 py-3 rounded-full border transition-all duration-300 font-semibold text-sm"
          :class="
            activeProgramId === program.id
              ? 'bg-brand-primary text-white border-brand-primary shadow-[0_0_20px_rgba(0,103,56,0.3)]'
              : 'bg-bg-surface text-text-muted border-border hover:border-border/30 hover:text-text-primary'
          "
        >
          {{ program.name }}
        </button>
      </div>

      <!-- Program Content -->
      <Transition name="program-fade" mode="out-in">
        <div
          :key="activeProgramId"
          class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
        >
          <!-- Left: Program Image -->
          <div class="relative group">
            <div
              class="aspect-video lg:aspect-[4/5] rounded-3xl overflow-hidden border border-border bg-bg-surface relative"
            >
              <img
                :src="activeProgram.image"
                :alt="activeProgram.name"
                class="absolute inset-0 w-full h-full object-contain transition-transform duration-1000 group-hover:scale-110"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-60"
              ></div>

              <div class="absolute bottom-8 left-8 right-8">
                <div
                  class="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-2xl backdrop-blur-xl border border-white/20"
                  :style="{ backgroundColor: activeProgram.color + '40' }"
                  v-html="activeProgram.iconSvg"
                ></div>
                <h3 class="text-3xl font-bold text-white mb-1">
                  {{ activeProgram.name }}
                </h3>
                <p
                  class="text-white/80 font-medium tracking-widest uppercase text-xs"
                >
                  {{ activeProgram.level }}
                </p>
              </div>
            </div>

            <div
              class="absolute top-12 -right-8 bg-bg-surface backdrop-blur-xl border border-border p-6 rounded-2xl shadow-2xl max-w-xs animate-float z-20"
            >
              <div class="flex items-center gap-4 mb-3">
                <div
                  class="w-2 h-2 rounded-full animate-pulse"
                  :style="{ backgroundColor: activeProgram.color }"
                ></div>
                <span
                  class="text-text-primary text-xs font-bold uppercase tracking-wider"
                  >{{ currentHighlight.title }}</span
                >
              </div>
              <p
                class="text-text-muted text-xs leading-relaxed transition-all duration-500"
              >
                {{ currentHighlight.description }}
              </p>
            </div>
          </div>

          <!-- Right: Details -->
          <div class="space-y-10">
            <!-- Tentang Section -->
            <div class="space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-8 h-px bg-brand-primary/40"></div>
                <h4
                  class="text-xs font-bold text-text-muted uppercase tracking-[0.3em]"
                >
                  Tentang Prodi
                </h4>
              </div>
              <p class="text-text-secondary leading-relaxed text-lg">
                {{ activeProgram.about }}
              </p>
            </div>

            <!-- Tabs for Details -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-4">
                <h4
                  class="text-sm font-bold text-text-primary uppercase tracking-wider flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="text-brand-accent"
                  >
                    <path
                      d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"
                    />
                  </svg>
                  Keunggulan
                </h4>
                <ul class="space-y-2">
                  <li
                    v-for="point in activeProgram.advantages"
                    :key="point"
                    class="flex gap-3 text-text-muted text-sm leading-relaxed"
                  >
                    <span class="text-brand-primary/40">•</span>
                    {{ point }}
                  </li>
                </ul>
              </div>

              <div class="space-y-4">
                <h4
                  class="text-sm font-bold text-text-primary uppercase tracking-wider flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="text-text-muted"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v5" />
                  </svg>
                  Kompetensi Lulusan
                </h4>
                <ul class="space-y-2">
                  <li
                    v-for="point in activeProgram.competencies"
                    :key="point"
                    class="flex gap-3 text-text-muted text-sm leading-relaxed"
                  >
                    <span class="text-brand-primary/40">•</span>
                    {{ point }}
                  </li>
                </ul>
              </div>
            </div>

            <div class="space-y-4 pt-6 border-t border-border">
              <h4
                class="text-sm font-bold text-text-primary uppercase tracking-wider flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="text-text-muted"
                >
                  <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                Peluang Karier
              </h4>
              <p class="text-text-secondary text-sm leading-relaxed">
                {{ activeProgram.careers }}
              </p>
            </div>
            <NuxtLink to="/pendaftaran">
              <div class="pt-8">
                <button
                  class="w-full lg:w-auto px-10 py-4 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold hover:bg-brand-accent hover:text-black transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(251,176,59,0.1)]"
                >
                  Daftar Sekarang
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="m5 12 7-7 7 7" />
                    <path d="M12 19V5" />
                  </svg>
                </button>
              </div>
            </NuxtLink>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { computed, shallowRef } from "vue";
import { useActiveProgram } from "~/composables/useActiveProgram";

const { activeProgramId, setActiveProgram } = useActiveProgram();

const BookOpenIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-0-5H20"/></svg>`;

const LandmarkIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7-3 7 3"/><path d="M4 10v11"/><path d="M20 10v11"/><path d="M8 14v3"/><path d="M12 14v3"/><path d="M16 14v3"/></svg>`;

const LanguagesIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`;

const programs = [
  {
    id: "pai",
    name: "Pendidikan Agama Islam",
    level: "Strata 1 (S1)",
    color: "#10B981",
    image: "/pai.jpg",
    iconSvg: BookOpenIcon,
    about:
      "Program Studi S1 Pendidikan Agama Islam (PAI) menyiapkan calon pendidik dan tenaga profesional bidang pendidikan Islam yang berakhlak, adaptif, dan kompeten.",
    highlights: [
      {
        title: "Integrasi Keislaman",
        description:
          "Kurikulum yang memadukan ilmu kependidikan dengan nilai-nilai Al-Qur’an dan Hadis dalam pembentukan karakter pendidik.",
      },
      {
        title: "Kompetensi Pedagogik",
        description:
          "Pembelajaran terarah untuk menguasai perencanaan, strategi, media, dan evaluasi pembelajaran PAI.",
      },
      {
        title: "Praktik Mengajar",
        description:
          "Penguatan pengalaman lapangan melalui microteaching dan praktik pembelajaran di lingkungan pendidikan.",
      },
      {
        title: "Kajian Keilmuan PAI",
        description:
          "Pendalaman Akidah Akhlak, Fikih, Al-Qur’an Hadis, dan Sejarah Kebudayaan Islam sebagai fondasi materi ajar.",
      },
      {
        title: "Literasi Digital Pendidikan",
        description:
          "Pemanfaatan teknologi pembelajaran untuk menciptakan kelas PAI yang kreatif, interaktif, dan relevan.",
      },
      {
        title: "Pembinaan Karakter Pendidik",
        description:
          "Penanaman etika profesi, kepemimpinan, dan tanggung jawab sosial dalam peran sebagai guru.",
      },
    ],
    advantages: [
      "Penguatan kompetensi guru: perencanaan, strategi, media, dan evaluasi pembelajaran.",
      "Integrasi ilmu pendidikan dan studi keislaman (Al-Qur’an, Hadis, Fikih).",
      "Pembinaan karakter dan etika profesi pendidik.",
      "Pengalaman praktik lapangan (PPL/PLP) dan pengabdian masyarakat.",
    ],
    competencies: [
      "Menjadi guru Pendidikan Agama Islam pada satuan pendidikan.",
      "Menyusun perangkat ajar (modul, RPP, asesmen) berbasis capaian.",
      "Mengembangkan metode dakwah edukatif dan pembinaan keagamaan.",
      "Melakukan penelitian pendidikan untuk perbaikan mutu.",
    ],
    careers:
      "Guru PAI, tenaga kependidikan, pengelola lembaga pendidikan Islam, pendamping program keagamaan, penyuluh, peneliti pendidikan, serta wirausaha edukasi.",
  },
  {
    id: "banking",
    name: "Perbankan Syariah",
    level: "Strata 1 (S1)",
    color: "#2563EB",
    image: "/psy.jpg",
    iconSvg: LandmarkIcon,
    about:
      "Program Studi S1 Perbankan Syariah mempersiapkan sumber daya insani yang memahami sistem keuangan syariah secara komprehensif dari akad hingga manajemen risiko.",
    highlights: [
      {
        title: "Integrasi Syariah dan Keuangan",
        description:
          "Kurikulum yang menggabungkan prinsip syariah dengan praktik industri perbankan dan keuangan masa kini.",
      },
      {
        title: "Penguatan Akad dan Produk",
        description:
          "Pemahaman mendalam tentang akad serta implementasinya dalam tabungan, pembiayaan, dan layanan jasa syariah.",
      },
      {
        title: "Analisis Pembiayaan",
        description:
          "Pembekalan kemampuan menilai kelayakan usaha, mitigasi risiko, dan penyusunan skema pembiayaan sesuai ketentuan.",
      },
      {
        title: "Kepatuhan dan Etika Bisnis",
        description:
          "Penguatan prinsip kepatuhan syariah, tata kelola, dan etika layanan sebagai dasar profesionalitas.",
      },
      {
        title: "Layanan Nasabah Profesional",
        description:
          "Peningkatan keterampilan komunikasi dan pelayanan prima untuk menghadirkan pengalaman layanan yang aman dan nyaman.",
      },
      {
        title: "Keuangan Digital dan Fintech",
        description:
          "Pengenalan ekosistem layanan digital dan inovasi teknologi keuangan yang berkembang di industri syariah.",
      },
    ],
    advantages: [
      "Fokus pada praktik dan penerapan akad serta produk perbankan syariah.",
      "Pembelajaran gabungan syariah, manajemen, akuntansi, dan regulasi.",
      "Penguatan literasi digital dan layanan keuangan modern (fintech).",
      "Peluang magang/kunjungan industri dan proyek berbasis studi kasus.",
    ],
    competencies: [
      "Menganalisis kebutuhan nasabah dan merancang solusi pembiayaan syariah.",
      "Memahami proses operasional bank: funding, financing, dan jasa.",
      "Menyusun analisis kelayakan pembiayaan dan pengelolaan risiko.",
      "Mengelola administrasi dan pelaporan keuangan dasar.",
    ],
    careers:
      "Staf bank syariah (teller, CS, funding), analis pembiayaan, auditor internal, staf kepatuhan syariah, BMT/koperasi syariah, hingga entrepreneur keuangan syariah.",
  },
  {
    id: "arabic",
    name: "Pendidikan Bahasa Arab",
    level: "Strata 1 (S1)",
    color: "#EF4444",
    image: "/pba.jpg",
    iconSvg: LanguagesIcon,
    about:
      "Program Studi S1 Pendidikan Bahasa Arab (PBA) menyiapkan pendidik bahasa Arab yang unggul dalam penguasaan kebahasaan dan metodologi pembelajaran kreatif.",
    highlights: [
      {
        title: "Integrasi Bahasa dan Keislaman",
        description:
          "Kurikulum yang menguatkan bahasa Arab sebagai kunci memahami khazanah keilmuan Islam dari sumber otentik.",
      },
      {
        title: "Empat Keterampilan Berbahasa",
        description:
          "Penguasaan istima’ (menyimak), kalam (berbicara), qira’ah (membaca), dan kitabah (menulis) secara bertahap.",
      },
      {
        title: "Metodologi Pembelajaran PBA",
        description:
          "Pembekalan strategi mengajar, penyusunan perangkat ajar, serta asesmen pembelajaran bahasa Arab yang efektif.",
      },
      {
        title: "Praktik Microteaching",
        description:
          "Latihan mengajar terstruktur untuk membangun kepercayaan diri, teknik mengelola kelas, dan variasi metode pembelajaran.",
      },
      {
        title: "Kajian Teks Klasik dan Modern",
        description:
          "Pengembangan kemampuan memahami teks Arab (turots dan kontemporer) sesuai konteks pendidikan dan kebutuhan zaman.",
      },
      {
        title: "Media dan Konten Pembelajaran",
        description:
          "Pelatihan pembuatan media ajar serta konten digital bahasa Arab yang menarik, komunikatif, dan mudah dipahami.",
      },
    ],
    advantages: [
      "Penguatan 4 keterampilan berbahasa (Istima', Kalam, Qira'ah, Kitabah).",
      "Pembelajaran metodik kreatif: desain, media, dan microteaching.",
      "Pengayaan kajian linguistik Arab dan studi teks klasik/modern.",
      "Praktik mengajar dan kegiatan pengabdian sebagai ruang aktualisasi.",
    ],
    competencies: [
      "Mengajar bahasa Arab di sekolah/madrasah dan lembaga kursus.",
      "Menyusun bahan ajar, modul, dan media pembelajaran berbasis kebutuhan.",
      "Melakukan penerjemahan dasar dan pendampingan baca kitab.",
      "Melakukan penelitian pembelajaran untuk peningkatan mutu.",
    ],
    careers:
      "Guru bahasa Arab, instruktur kursus, pengelola program bahasa, pengembang konten pembelajaran, penerjemah dasar, hingga wirausaha pendidikan.",
  },
];

const activeProgram = computed(() =>
  programs.find((p) => p.id === activeProgramId.value),
);
const currentHighlight = ref({ title: "", description: "" });

const updateHighlight = () => {
  const highlights = activeProgram.value?.highlights || [];
  if (highlights.length > 0) {
    const randomIndex = Math.floor(Math.random() * highlights.length);
    currentHighlight.value = highlights[randomIndex];
  }
};

watch(
  activeProgramId,
  () => {
    updateHighlight();
  },
  { immediate: true },
);

onMounted(() => {
  updateHighlight();
});
</script>

<style scoped>
@keyframes float {
  0% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-10px) rotate(1deg);
  }
  100% {
    transform: translateY(0px) rotate(0deg);
  }
}

.animate-float {
  animation: float 5s ease-in-out infinite;
}

/* Program Transition */
.program-fade-enter-active,
.program-fade-leave-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.program-fade-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.program-fade-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
