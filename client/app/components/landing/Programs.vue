<template>
  <div
    id="programs"
    class="relative py-24 px-6 transition-colors duration-300 overflow-hidden"
  >
    <!-- Futuristic Layered Background -->
    <div
      class="absolute inset-0 grid-bg opacity-[0.15] pointer-events-none"
    ></div>
    <div
      class="absolute inset-0 bg-gradient-to-b from-transparent via-brand-primary/10 to-transparent pointer-events-none"
    ></div>
    <div class="scan-line opacity-20"></div>

    <!-- HUD Background Labels -->
    <div
      class="absolute top-10 left-10 hidden lg:block opacity-20 pointer-events-none"
    >
      <div
        class="text-[10px] font-mono text-brand-primary uppercase tracking-[0.4em]"
      >
        Section: Program_Matrix
      </div>
    </div>

    <!-- Section Glows -->

    <!-- Mechanical Overlay for TSM context -->
    <Transition name="fade">
      <div
        v-if="activeProgramId === 'tsm'"
        class="absolute inset-0 pointer-events-none opacity-[0.03]"
      >
        <div class="absolute top-40 right-10 animate-mechanical-spin">
          <svg
            width="600"
            height="600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="0.2"
          >
            <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            <path
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"
            />
          </svg>
        </div>
        <div
          class="absolute -bottom-20 -left-20 animate-mechanical-spin opacity-50"
          style="animation-direction: reverse"
        >
          <svg
            width="400"
            height="400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="0.3"
          >
            <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            <path
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"
            />
          </svg>
        </div>
      </div>
    </Transition>

    <div class="max-w-7xl mx-auto relative z-10">
      <div class="text-center mb-16 reveal reveal-up">
        <h2
          class="text-4xl lg:text-5xl font-bold text-text-primary mb-4 tracking-tight"
        >
          Konsentrasi Keahlian
        </h2>
        <p class="text-text-muted max-w-2xl mx-auto">
          Kami menghadirkan kurikulum yang mengintegrasikan nilai keislaman
          dengan kebutuhan industri modern.
        </p>
      </div>

      <div
        class="flex flex-wrap justify-center gap-6 mb-20 relative px-4 reveal reveal-up reveal-delay-2"
      >
        <button
          v-for="program in programs"
          :key="program.id"
          @click="setActiveProgram(program.id)"
          class="group relative overflow-hidden px-8 py-4 rounded-2xl transition-all duration-500 tech-bracket"
          :class="
            activeProgramId === program.id
              ? 'cyber-glass scale-105 shadow-[0_0_30px_rgba(0,103,56,0.1)]'
              : 'opacity-50 hover:opacity-100 hover:scale-102'
          "
        >
          <div class="tech-bracket-inner"></div>
          <div class="relative z-10 flex flex-col items-center gap-1">
            <span
              class="text-[10px] font-mono opacity-40 group-hover:opacity-60 transition-opacity"
              >DATA_NODE: {{ program.id.toUpperCase() }}</span
            >
            <span
              class="text-sm font-bold tracking-widest uppercase"
              :class="
                activeProgramId === program.id
                  ? 'text-brand-primary dark:text-white'
                  : 'text-text-muted'
              "
            >
              {{ program.name }}
            </span>
            <div
              class="w-full h-px mt-2 transition-all duration-700"
              :class="
                activeProgramId === program.id
                  ? 'bg-brand-primary scale-x-100'
                  : 'bg-white/5 scale-x-0 group-hover:scale-x-50'
              "
            ></div>
          </div>
        </button>
      </div>

      <!-- Program Content -->
      <Transition name="program-fade" mode="out-in">
        <div
          :key="activeProgramId"
          class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
        >
          <!-- Left: Program Image - High Tech Display -->
          <div class="relative group tech-bracket">
            <div class="tech-bracket-inner"></div>
            <div
              class="aspect-video lg:aspect-[4/5] rounded-[40px] overflow-hidden cyber-glass border border-white/5 shadow-2xl relative"
            >
              <!-- HUD Overlay -->
              <div class="absolute inset-0 z-20 pointer-events-none">
                <div
                  class="absolute top-8 left-8 w-12 h-12 border-l border-t border-white/20"
                ></div>
                <div
                  class="absolute top-8 right-8 w-12 h-12 border-r border-t border-white/20"
                ></div>
                <div
                  class="absolute bottom-8 left-8 w-12 h-12 border-l border-b border-white/20"
                ></div>
                <div
                  class="absolute bottom-8 right-8 w-12 h-12 border-r border-b border-white/20"
                ></div>

                <!-- Scanning Bar -->
                <div
                  class="absolute top-0 left-0 w-full h-[10%] bg-gradient-to-b from-brand-primary/10 to-transparent animate-scan-fast opacity-30"
                ></div>

                <!-- Corner Metadata -->
                <div class="absolute top-10 left-12 flex flex-col gap-1">
                  <div
                    class="text-[8px] font-mono text-brand-primary uppercase"
                  >
                    SCAN_REQ: ID_{{ activeProgram.id }}
                  </div>
                  <div class="text-[8px] font-mono text-text-muted uppercase">
                    STABILITY: OPTIMIZED
                  </div>
                </div>
              </div>

              <img
                :src="activeProgram.image"
                :alt="activeProgram.name"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100"
              ></div>
              <div class="absolute bottom-10 left-10 right-10 z-30">
                <div
                  class="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-2xl backdrop-blur-3xl border border-white/10 cyber-glass"
                  :style="{ backgroundColor: activeProgram.color + '20' }"
                  v-html="activeProgram.iconSvg"
                ></div>
                <h3 class="text-4xl font-bold text-white mb-2 tracking-tight">
                  <span
                    class="text-brand-accent/60 font-mono text-xl mr-2 italic"
                    >//</span
                  >{{ activeProgram.name }}
                </h3>
                <div class="flex items-center gap-3">
                  <div class="h-px w-8 bg-brand-primary"></div>
                  <p
                    class="text-white/60 font-medium tracking-[0.3em] uppercase text-[10px]"
                  >
                    {{ activeProgram.level }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Bubble Card Overlapping Image Top-Right -->
            <div
              class="absolute top-12 right-12 cyber-glass bg-bg-secondary/90 dark:bg-zinc-900/70 border border-border p-6 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] max-w-[240px] animate-float z-40 tech-bracket hidden lg:block"
            >
              <div class="tech-bracket-inner"></div>
              <div class="relative z-10">
                <div class="flex items-center gap-4 mb-3">
                  <div
                    class="w-2.5 h-2.5 rounded-full animate-ping"
                    :style="{ backgroundColor: activeProgram.color }"
                  ></div>
                  <span
                    class="text-brand-primary dark:text-brand-accent text-[9px] font-bold font-mono uppercase tracking-[0.3em]"
                    >{{ currentHighlight.title }}</span
                  >
                </div>
                <p
                  class="text-text-primary dark:text-white/90 text-[11px] leading-relaxed transition-all duration-500 font-medium italic"
                >
                  "{{ currentHighlight.description }}"
                </p>
              </div>
            </div>
          </div>

          <!-- Right: Details -->
          <div class="space-y-10">
            <!-- Tentang Section -->
            <div class="space-y-6">
              <div class="flex items-center gap-4">
                <div class="w-12 h-[2px] bg-brand-primary"></div>
                <h4
                  class="text-[10px] font-mono text-brand-primary uppercase tracking-[0.5em]"
                >
                  _SYSTEM_PROFILE
                </h4>
              </div>
              <p class="text-text-primary leading-relaxed text-xl font-medium">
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
import { computed, shallowRef, ref, watch, onMounted, onUnmounted } from "vue";
import { useActiveProgram } from "~/composables/useActiveProgram";
import { useScrollReveal } from "~/composables/useScrollReveal";

const { activeProgramId, setActiveProgram } = useActiveProgram();
useScrollReveal();

const NetworkIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2" /><rect x="2" y="14" width="20" height="8" rx="2" ry="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" /></svg>`;

const WrenchIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`;

const programs = [
  {
    id: "tjkt",
    name: "Teknik Jaringan Komputer dan Telekomunikasi",
    level: "Konsentrasi Keahlian",
    color: "#006738",
    image: "/pai.jpg", // Placeholder, ideally should be updated
    iconSvg: NetworkIcon,
    about:
      "Program Keahlian Teknik Jaringan Komputer dan Telekomunikasi membekali siswa dengan pengetahuan dan keterampilan di bidang teknologi informasi, jaringan komputer, serta sistem telekomunikasi modern. Siswa dipersiapkan untuk menghadapi kebutuhan industri digital yang terus berkembang, baik di dunia kerja maupun wirausaha.",
    highlights: [
      {
        title: "Kurikulum Berbasis Industri IT",
        description:
          "Belajar dengan kurikulum yang dirancang mengikuti kebutuhan nyata industri IT dan telekomunikasi masa kini.",
      },
      {
        title: "Belajar Langsung dengan Praktik Nyata",
        description:
          "Nikmati pembelajaran yang menekankan praktik langsung agar siap menghadapi dunia kerja sejak dini.",
      },
      {
        title: "Bangun dan Kelola Jaringan Komputer",
        description:
          "Pelajari cara membangun, menginstal, dan mengelola jaringan komputer secara profesional.",
      },
      {
        title: "Konfigurasi Perangkat Jaringan Profesional",
        description:
          "Kuasai pengaturan router, switch, dan access point seperti di dunia industri.",
      },
      {
        title: "Pahami Teknologi Internet Modern",
        description:
          "Dapatkan pemahaman mendalam tentang sistem internet dan pengalamatan jaringan.",
      },
      {
        title: "Ahli Mengatasi Gangguan Jaringan",
        description:
          "Latih kemampuan troubleshooting jaringan secara cepat dan tepat.",
      },
      {
        title: "Rakit dan Rawat Komputer Sendiri",
        description:
          "Kuasai perakitan, instalasi sistem, serta perawatan perangkat komputer.",
      },
      {
        title: "Kuasai Jaringan Wireless",
        description:
          "Bangun jaringan nirkabel yang stabil dan aman untuk berbagai kebutuhan.",
      },
      {
        title: "Belajar Dasar Keamanan Jaringan",
        description:
          "Lindungi sistem jaringan dengan pemahaman keamanan data dan jaringan.",
      },
      {
        title: "Kelola Server dan Client",
        description:
          "Pelajari pengelolaan server untuk mendukung sistem jaringan yang andal.",
      },
      {
        title: "Kenali Teknologi Telekomunikasi",
        description:
          "Dapatkan pengetahuan tentang perangkat dan sistem telekomunikasi.",
      },
      {
        title: "Desain Jaringan dengan Software",
        description:
          "Rancang sistem jaringan melalui simulasi sebelum diterapkan langsung.",
      },
      {
        title: "Dibimbing Guru Berpengalaman",
        description:
          "Belajar bersama tenaga pengajar kompeten dan berpengalaman di bidangnya.",
      },
      {
        title: "Siap Uji Kompetensi Keahlian",
        description:
          "Persiapkan diri menghadapi uji kompetensi sebagai bukti kemampuan profesional.",
      },
      {
        title: "Asah Soft Skill Dunia Kerja",
        description:
          "Kembangkan sikap disiplin, komunikasi, dan kerja sama tim.",
      },
      {
        title: "Siap Kerja di Bidang IT",
        description:
          "Raih peluang karier sebagai teknisi jaringan atau IT support.",
      },
      {
        title: "Bekal Kuat untuk Kuliah",
        description:
          "Miliki dasar ilmu yang kuat untuk melanjutkan pendidikan tinggi.",
      },
      {
        title: "Peluang Wirausaha Digital",
        description:
          "Mulai usaha jasa instalasi dan perawatan jaringan komputer.",
      },
      {
        title: "Selalu Update Teknologi Terbaru",
        description:
          "Belajar teknologi jaringan terbaru sesuai perkembangan industri.",
      },
      {
        title: "Karier Luas dan Menjanjikan",
        description:
          "Peluang kerja terbuka luas di berbagai sektor dan instansi.",
      },
    ],
    advantages: [
      "Pembelajaran berbasis praktik dengan perangkat jaringan dan teknologi terkini.",
      "Kurikulum selaras dengan kebutuhan industri IT dan telekomunikasi.",
      "Dibimbing oleh guru berpengalaman dan kompeten di bidangnya.",
      "Peluang sertifikasi kompetensi di bidang jaringan komputer.",
      "Lulusan siap kerja, siap kuliah, dan siap berwirausaha di bidang teknologi.",
    ],
    competencies: [
      "Merancang, menginstal, dan mengelola jaringan komputer (LAN, WAN).",
      "Melakukan konfigurasi perangkat jaringan (router, switch, access point).",
      "Melakukan instalasi dan perawatan sistem komputer.",
      "Menganalisis dan mengatasi gangguan jaringan.",
      "Mengoperasikan dan memelihara sistem telekomunikasi dasar.",
      "Memiliki sikap profesional, disiplin, dan mampu bekerja dalam tim.",
    ],
    careers:
      "Network Engineer, Teknisi Jaringan, IT Support, System Administrator, Wirausaha Bidang IT, Cyber Security Analyst Junior.",
  },
  {
    id: "tsm",
    name: "Teknik Sepeda Motor",
    level: "Konsentrasi Keahlian",
    color: "#FBB03B",
    image: "/psy.jpg", // Placeholder
    iconSvg: WrenchIcon,
    about:
      "Program Keahlian Teknik Sepeda Motor dirancang untuk mencetak tenaga terampil di bidang perawatan, perbaikan, dan modifikasi sepeda motor. Siswa dibekali kemampuan teknis dan pemahaman teknologi kendaraan roda dua yang terus berkembang, termasuk sistem injeksi dan kelistrikan modern.",
    highlights: [
      {
        title: "Kurikulum Sesuai Dunia Otomotif",
        description:
          "Belajar dengan kurikulum yang disesuaikan kebutuhan bengkel dan industri otomotif.",
      },
      {
        title: "Praktik Bengkel Sejak Awal",
        description: "Rasakan pengalaman belajar langsung di bengkel sekolah.",
      },
      {
        title: "Ahli Perawatan Sepeda Motor",
        description: "Kuasai teknik servis ringan hingga perawatan berkala.",
      },
      {
        title: "Mahir Perbaikan Mesin Motor",
        description: "Pelajari perbaikan mesin secara tepat dan profesional.",
      },
      {
        title: "Pelajari Teknologi Motor Modern",
        description: "Kuasai teknologi mesin konvensional hingga injeksi.",
      },
      {
        title: "Kuasai Sistem Injeksi Motor",
        description:
          "Siap menangani sepeda motor dengan teknologi injeksi terkini.",
      },
      {
        title: "Pahami Sistem Kelistrikan Motor",
        description:
          "Pelajari sistem kelistrikan dan pengapian secara menyeluruh.",
      },
      {
        title: "Analisis Kerusakan dengan Tepat",
        description: "Tingkatkan kemampuan mendiagnosis masalah sepeda motor.",
      },
      {
        title: "Gunakan Alat Bengkel Standar Industri",
        description:
          "Biasakan bekerja dengan peralatan sesuai standar profesional.",
      },
      {
        title: "Servis Berkala Standar Pabrikan",
        description: "Lakukan servis sesuai prosedur bengkel resmi.",
      },
      {
        title: "Overhaul Mesin Profesional",
        description: "Pelajari pembongkaran dan perakitas mesin sepeda motor.",
      },
      {
        title: "Utamakan Keselamatan Kerja",
        description:
          "Terapkan prinsip keselamatan dan kesehatan kerja di bengkel.",
      },
      {
        title: "Bangun Mental Kerja Profesional",
        description: "Bentuk disiplin, tanggung jawab, dan etos kerja tinggi.",
      },
      {
        title: "Dibimbing Guru Otomotif Berpengalaman",
        description:
          "Belajar langsung dari pengajar yang ahli di bidang otomotif.",
      },
      {
        title: "Siap Mengikuti Uji Kompetensi",
        description: "Buktikan keahlian melalui sertifikasi kompetensi.",
      },
      {
        title: "Siap Kerja di Bengkel Motor",
        description: "Peluang kerja terbuka di bengkel resmi maupun umum.",
      },
      {
        title: "Bekal Wirausaha Bengkel Mandiri",
        description: "Mulai dan kembangkan usaha bengkel sepeda motor sendiri.",
      },
      {
        title: "Peluang Karier Otomotif Luas",
        description: "Dibutuhkan di berbagai bidang industri otomotif.",
      },
      {
        title: "Ikuti Perkembangan Teknologi Motor",
        description: "Materi selalu menyesuaikan teknologi kendaraan terbaru.",
      },
      {
        title: "Masa Depan Otomotif Cerah",
        description:
          "Raih karier menjanjikan dengan keahlian yang dibutuhkan industri.",
      },
    ],
    advantages: [
      "Pembelajaran dominan praktik di bengkel sekolah.",
      "Menggunakan standar kerja industri otomotif.",
      "Mengenal teknologi sepeda motor konvensional hingga modern.",
      "Membentuk jiwa wirausaha bengkel sepeda motor.",
      "Peluang kerja luas di industri otomotif dan bengkel mandiri.",
    ],
    competencies: [
      "Melakukan perawatan dan perbaikan mesin sepeda motor.",
      "Mendiagnosis kerusakan pada sistem mesin, kelistrikan, dan rangka.",
      "Menangani sistem bahan bakar konvensional dan injeksi.",
      "Melakukan servis berkala sesuai standar industri.",
      "Menggunakan alat ukur dan peralatan bengkel dengan benar.",
      "Memiliki etos kerja, tanggung jawab, dan kesiapan kerja tinggi.",
    ],
    careers:
      "Mekanik Sepeda Motor, Service Advisor, Kepala Bengkel, Wirausaha Bengkel Motor, Teknisi Perakitan, Modifikator Motor.",
  },
];

const photos = [
  "/photos/WhatsApp Image 2026-01-06 at 18.05.33 (1).jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.33 (2).jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.33.jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.34 (1).jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.34 (2).jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.34 (3).jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.34.jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.35 (1).jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.35 (2).jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.35.jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.36 (1).jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.36 (2).jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.36.jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.37.jpeg",
  "/photos/WhatsApp Image 2026-01-06 at 18.05.57.jpeg",
];

const shuffleArray = (array) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

const programsWithImages = ref([]);
const activeProgram = computed(() => {
  const targetId = activeProgramId.value;
  // Try to find the program in the image-augmented list
  const withImage = programsWithImages.value.find((p) => p.id === targetId);
  if (withImage) return withImage;

  // Fallback to the static list
  return programs.find((p) => p.id === targetId) || programs[0];
});
const currentHighlight = ref({ title: "", description: "" });

const updateHighlight = () => {
  const highlights = activeProgram.value?.highlights || [];
  if (highlights.length > 0) {
    const randomIndex = Math.floor(Math.random() * highlights.length);
    currentHighlight.value = highlights[randomIndex];
  }
};

let highlightInterval;
const startHighlightCycle = () => {
  if (!import.meta.client) return;
  if (highlightInterval) clearInterval(highlightInterval);
  highlightInterval = setInterval(updateHighlight, 4000);
};

watch(activeProgramId, () => {
  updateHighlight();
  if (import.meta.client) startHighlightCycle();
});

onMounted(() => {
  const shuffledPhotos = shuffleArray(photos);
  programsWithImages.value = programs.map((p, index) => ({
    ...p,
    image: shuffledPhotos[index % shuffledPhotos.length],
  }));

  // Set default if not set
  if (!activeProgramId.value) {
    setActiveProgram("tjkt");
  }
  updateHighlight();
  if (import.meta.client) startHighlightCycle();
});

onUnmounted(() => {
  if (highlightInterval) clearInterval(highlightInterval);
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

@keyframes scan-fast {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(1000%);
  }
}

.animate-scan-fast {
  animation: scan-fast 3s infinite linear;
}

.animate-float {
  animation: float 5s ease-in-out infinite;
}

/* Program Transition */
.program-fade-enter-active,
.program-fade-leave-active {
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.program-fade-enter-from {
  opacity: 0;
  transform: translateY(30px);
  filter: blur(10px);
}

.program-fade-leave-to {
  opacity: 0;
  transform: translateY(-30px);
  filter: blur(10px);
}
</style>
