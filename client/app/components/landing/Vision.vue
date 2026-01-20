<template>
  <div class="relative py-24 px-6 overflow-hidden">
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
        Section: Vision_Console
      </div>
    </div>

    <!-- Background Elements -->

    <div class="max-w-7xl mx-auto relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-20 animate-digital reveal reveal-up">
        <h2
          class="text-4xl lg:text-5xl font-bold text-text-primary mb-6 tracking-tight"
        >
          Visi & Misi
        </h2>
        <div
          class="w-24 h-1.5 bg-brand-accent mx-auto rounded-full shadow-[0_0_15px_rgba(251,176,59,0.5)]"
        ></div>
      </div>

      <!-- Vision Section: Main Console -->
      <div class="mb-24 relative tech-bracket reveal reveal-up reveal-delay-2">
        <div class="tech-bracket-inner"></div>
        <div
          class="relative cyber-glass rounded-[40px] p-8 lg:p-16 overflow-hidden group transition-all duration-700 hover:shadow-[0_0_50px_rgba(0,103,56,0.15)]"
        >
          <!-- HUD Metadata -->
          <div
            class="absolute top-6 left-10 flex items-center gap-4 opacity-40"
          >
            <div
              class="px-2 py-0.5 border border-brand-primary/30 rounded text-[8px] font-mono text-brand-primary"
            >
              SYS_AUTH: STABLE
            </div>
            <div
              class="px-2 py-0.5 border border-brand-primary/30 rounded text-[8px] font-mono text-brand-primary"
            >
              CORE.V_1.01
            </div>
            <div
              class="px-2 py-0.5 border border-brand-accent/30 rounded text-[8px] font-mono text-brand-accent hidden md:block"
            >
              RPM: 8500
            </div>
            <div
              class="px-2 py-0.5 border border-brand-accent/30 rounded text-[8px] font-mono text-brand-accent hidden md:block"
            >
              TRQ: 14.5 NM
            </div>
          </div>
          <div
            class="absolute top-6 right-10 flex items-center gap-2 opacity-40"
          >
            <div
              class="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"
            ></div>
            <div class="text-[8px] font-mono text-brand-primary">
              LIVE_DATA_STREAM
            </div>
          </div>

          <div
            class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-50"
          ></div>

          <div class="relative z-10 flex flex-col items-center text-center">
            <div
              class="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mb-6 text-brand-primary group-hover:scale-110 transition-transform duration-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M2 12h20" />
                <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6" />
                <path d="M12 2 2 7l10 5 10-5-10-5Z" />
                <path d="m2 12 10 5 10-5" />
              </svg>
            </div>

            <h3
              class="text-xs font-mono text-brand-accent mb-6 uppercase tracking-[0.8em]"
            >
              // Principal Vision
            </h3>
            <p
              class="text-2xl lg:text-4xl text-text-primary font-bold leading-[1.3] max-w-4xl tracking-tight"
            >
              “Menghasilkan peserta didik yang
              <span class="text-brand-primary">bertaqwa</span>,
              <span class="text-brand-accent">ahli dibidangnya</span> dan
              <span
                class="text-brand-primary dark:text-white underline decoration-brand-accent/30 decoration-offset-8"
                >kompetitif</span
              >
              yang berjiwa pancasila”
            </p>
          </div>

          <!-- Decorative blurred orb behind text -->
          <div
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-primary/5 blur-[80px] rounded-full pointing-events-none"
          ></div>
        </div>
      </div>

      <!-- Mission Section: 3D Orbital Carousel -->
      <div class="relative py-20 mt-10">
        <!-- 3D Stage -->
        <div class="perspective-stage">
          <div
            class="carousel-container"
            :style="{ transform: `rotateY(${rotationDegrees}deg)` }"
          >
            <div
              v-for="(item, index) in missionWithImages"
              :key="index"
              class="orbital-card group"
              :style="getCardStyle(index)"
            >
              <div
                class="cyber-glass p-8 rounded-[32px] border border-white/5 group-hover:border-brand-primary/30 transition-all duration-500 relative h-full flex flex-col justify-between overflow-hidden"
              >
                <!-- Background Image -->
                <div
                  class="absolute inset-0 z-0 scale-110 group-hover:scale-100 transition-transform duration-1000"
                >
                  <img
                    :src="item.image"
                    class="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity"
                  />
                  <div
                    class="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/80 to-transparent"
                  ></div>
                </div>

                <div class="relative z-10 flex flex-col h-full justify-between">
                  <div
                    class="absolute top-0 right-0 text-[8px] font-mono text-brand-primary/30"
                  >
                    LOG_ID: SS-{{ index + 101 }}
                  </div>
                  <div class="flex flex-col gap-6">
                    <div
                      class="w-10 h-10 rounded-lg bg-bg-secondary/50 border border-border/50 flex items-center justify-center text-xs font-mono font-bold text-brand-accent group-hover:bg-brand-accent group-hover:text-black transition-all duration-500"
                    >
                      0{{ index + 1 }}
                    </div>
                    <p
                      class="text-sm text-text-secondary group-hover:text-text-primary transition-colors leading-relaxed font-medium"
                    >
                      {{ item.text }}
                    </p>
                  </div>
                  <!-- HUD Data for active item -->
                  <div
                    class="mt-4 pt-4 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div
                      class="text-[8px] font-mono text-brand-primary uppercase"
                    >
                      ORBIT_POS: {{ index }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Carousel Navigation -->
        <div class="flex justify-center gap-12 mt-32 relative z-20">
          <button
            @click="rotate(1)"
            class="w-14 h-14 rounded-full border border-brand-primary/30 flex items-center justify-center text-brand-primary hover:bg-brand-primary/10 hover:border-brand-primary transition-all group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="group-hover:-translate-x-1 transition-transform"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <!-- Mid HUD Data -->
          <div class="flex flex-col items-center justify-center min-w-[200px]">
            <div
              class="text-[10px] font-mono text-brand-accent animate-pulse mb-1"
            >
              LIVE_ORBITAL_SCAN
            </div>
            <div
              class="text-xs font-mono text-text-muted uppercase tracking-[0.2em]"
            >
              MISSION_SYNC: {{ carouselIndex + 1 }} / {{ missions.length }}
            </div>
          </div>

          <button
            @click="rotate(-1)"
            class="w-14 h-14 rounded-full border border-brand-primary/30 flex items-center justify-center text-brand-primary hover:bg-brand-primary/10 hover:border-brand-primary transition-all group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="group-hover:translate-x-1 transition-transform"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useScrollReveal } from "~/composables/useScrollReveal";

useScrollReveal();

const missions = [
  "Meningkatkan kompetensi peserta didik dalam bidang teknologi.",
  "Meningkatkan kreativitas peserta didik yang mandiri, berwawasan luas dan berjiwa wirausaha.",
  "Menyelenggarakan sistem pembelajaran yang aktif, inovatif, kreatif dan menyenangkan.",
  "Membina kemandirian dan bertanggung jawab.",
  "Meningkatkan prestasi dalam bidang akademik dan non akademik.",
  "Mencetak generasi tangguh dalam menghadapi dinamika sosial.",
  "Berwawasan global dengan tetap memegang teguh budaya luhur.",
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

const missionWithImages = ref([]);
const carouselIndex = ref(0);
const rotationDegrees = ref(0);
const radius = 500; // Orbit radius in pixels

const rotate = (direction) => {
  carouselIndex.value =
    (carouselIndex.value - direction + missions.length) % missions.length;
  rotationDegrees.value += direction * (360 / missions.length);
};

const getCardStyle = (index) => {
  const angle = index * (360 / missions.length);
  return {
    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
  };
};

const shuffleArray = (array) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

let autoRotateInterval;
onMounted(() => {
  const shuffledPhotos = shuffleArray(photos);
  missionWithImages.value = missions.map((text, index) => ({
    text,
    image: shuffledPhotos[index % shuffledPhotos.length],
  }));

  autoRotateInterval = setInterval(() => {
    rotate(-1);
  }, 5000);
});

onUnmounted(() => {
  clearInterval(autoRotateInterval);
});
</script>

<style scoped>
.perspective-stage {
  perspective: 2000px;
  height: 400px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.carousel-container {
  position: relative;
  width: 320px;
  height: 380px;
  transform-style: preserve-3d;
  transition: transform 1.2s cubic-bezier(0.23, 1, 0.32, 1);
}

.orbital-card {
  position: absolute;
  width: 320px;
  height: 380px;
  left: 0;
  top: 0;
  backface-visibility: hidden;
}

/* Add a subtle fade for cards in the back */
.orbital-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--bg-primary);
  opacity: 0;
  border-radius: 32px;
  transition: opacity 1.2s;
  pointer-events: none;
  z-index: 5;
}

/* We use JavaScript to figure out which card is in front or we can use CSS if preferred */
/* For now, simplified version. Can enhance with more CSS logic if needed */

@media (max-width: 768px) {
  .perspective-stage {
    perspective: 1200px;
  }
  .carousel-container,
  .orbital-card {
    width: 280px;
  }
}
</style>
