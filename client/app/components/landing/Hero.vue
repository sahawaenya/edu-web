<template>
  <div
    class="relative min-h-[90vh] transition-colors duration-300 overflow-hidden flex flex-col justify-center px-6 pt-56 lg:pt-20"
  >
    <!-- Futuristic Layered Background -->
    <div
      class="absolute inset-0 grid-bg opacity-[0.15] pointer-events-none"
    ></div>
    <div
      class="absolute inset-0 bg-gradient-to-b from-transparent via-brand-primary/10 to-transparent pointer-events-none"
    ></div>
    <div class="scan-line opacity-20"></div>

    <!-- Mechanical Gear Background -->
    <div
      class="absolute -top-20 -left-20 opacity-[0.03] pointer-events-none animate-mechanical-spin"
    >
      <svg
        width="400"
        height="400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="0.5"
      >
        <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        <path
          d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"
        />
      </svg>
    </div>

    <!-- HUD Decorative Brackets -->
    <div
      class="absolute top-10 left-10 w-32 h-32 border-l-2 border-t-2 border-brand-accent/20 pointer-events-none"
    ></div>
    <div
      class="absolute bottom-10 right-10 w-32 h-32 border-r-2 border-b-2 border-brand-accent/20 pointer-events-none"
    ></div>

    <!-- Automotive HUD Dashboard -->
    <div
      class="absolute bottom-20 left-10 hidden lg:flex flex-col gap-4 opacity-40 pointer-events-none"
    >
      <div class="flex items-center gap-3">
        <div class="w-16 h-16 relative animate-gauge">
          <svg viewBox="0 0 36 36" class="w-full h-full transform -rotate-90">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="rgba(0,103,56,0.2)"
              stroke-width="2"
              stroke-dasharray="75, 100"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#006738"
              stroke-width="2"
              stroke-dasharray="60, 100"
            />
          </svg>
          <div
            class="absolute inset-0 flex items-center justify-center text-[8px] font-mono text-brand-primary"
          >
            RPM
          </div>
        </div>
        <div class="flex flex-col gap-1">
          <div
            class="text-[8px] font-mono text-brand-primary uppercase tracking-[0.2em]"
          >
            ENG_STATUS: ACTIVE
          </div>
          <div
            class="text-[8px] font-mono text-brand-accent uppercase tracking-[0.2em]"
          >
            FUEL_MIX: OPTIMIZED
          </div>
        </div>
      </div>
    </div>

    <!-- Micro-Data Labels -->
    <div class="absolute top-12 left-24 hidden lg:block pointer-events-none">
      <div
        class="text-[8px] font-mono text-brand-primary/40 uppercase tracking-[0.5em] mb-1"
      >
        LAT: 06.7231° S
      </div>
      <div
        class="text-[8px] font-mono text-brand-primary/40 uppercase tracking-[0.5em] mb-1"
      >
        LONG: 108.3214° E
      </div>
      <div
        class="text-[8px] font-mono text-brand-accent/40 uppercase tracking-[0.5em]"
      >
        UNIT_ID: TSM-X109
      </div>
    </div>

    <!-- Background Glows -->
    <div
      class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10"
    >
      <!-- Left Content -->
      <!-- Left Content: High-Tech Glass Case -->
      <div
        class="flex flex-col gap-10 max-w-xl relative group reveal reveal-left"
      >
        <div
          class="absolute -inset-10 bg-brand-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
        ></div>

        <div class="flex flex-col gap-8 relative">
          <div
            class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/5 border border-brand-primary/20 w-fit backdrop-blur-md"
          >
            <div
              class="w-2 h-2 rounded-full bg-brand-primary animate-pulse shadow-[0_0_10px_#006738]"
            ></div>
            <span
              class="text-[10px] font-bold text-brand-primary uppercase tracking-[0.3em]"
              >Core System Integrated</span
            >
          </div>

          <h1
            class="text-4xl md:text-6xl lg:text-[85px] font-bold leading-[0.95] text-text-primary tracking-tighter"
          >
            Wujudkan <br class="hidden md:block" />
            <!-- <span
              class="text-text-muted/40 font-light pr-4 font-mono text-3xl align-middle"
              >[01]</span
            > -->
            Masa Depan <br class="hidden md:block" />
            <span
              class="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary bg-[length:200%_auto] animate-gradient-x"
              >Cemerlang</span
            >
            <br />
            Di
            <span class="text-brand-primary italic">
              <!-- Kampus</span> – <br />
            <span class="text-text-secondary" >
            -->
              SMK Sayid Sabiq <br class="hidden md:block" />
              Indramayu!</span
            >
          </h1>
        </div>

        <div class="flex items-center gap-6">
          <!-- <button class="bg-black text-white px-8 py-4 rounded-full border border-white/20 flex items-center gap-3 hover:bg-[#006738] hover:text-white hover:border-[#006738] transition-all group font-semibold uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(0,103,56,0.1)]">
Daftar Sekarang            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="group-hover:translate-x-1 transition-transform"><path d="m9 18 6-6-6-6"/></svg>
          </button> -->

          <!-- Cursor Tag -->
          <NuxtLink to="/pendaftaran">
            <div class="relative flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="text-brand-accent -rotate-90"
              >
                <path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
              </svg>
              <div
                class="hover:cursor-pointer px-4 py-1.5 bg-brand-accent text-black text-xs font-bold rounded-full shadow-[0_0_15px_rgba(251,176,59,0.5)] uppercase tracking-tight"
              >
                Daftar Sekarang
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>

      <!-- Right Content: Orbital System -->
      <div
        class="relative h-[700px] flex items-center justify-center scale-110 reveal reveal-right"
      >
        <!-- Rings -->
        <div
          class="ring-system relative w-full h-full flex items-center justify-center"
        >
          <div
            class="absolute w-[280px] h-[280px] border border-brand-primary/20 rounded-full"
          ></div>
          <div
            class="absolute w-[440px] h-[440px] border border-brand-accent/10 rounded-full"
          ></div>
          <div
            class="absolute w-[600px] h-[600px] border border-white/5 rounded-full"
          ></div>

          <!-- Photon Particles along Rings -->
          <div class="absolute w-[440px] h-[440px] animate-spin-slow">
            <div
              class="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-brand-accent rounded-full shadow-[0_0_15px_#FBB03B]"
            ></div>
          </div>
          <div class="absolute w-[280px] h-[280px] animate-spin-reverse-slow">
            <div
              class="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-primary rounded-full shadow-[0_0_15px_#006738]"
            ></div>
          </div>

          <!-- Central Node -->
          <div class="z-20 text-center animate-float">
            <div
              class="text-6xl font-bold text-text-primary mb-1 tracking-tight"
            >
              500+
            </div>
            <div
              class="text-text-secondary text-xs uppercase tracking-[0.2em] font-medium"
            >
              Siswa
            </div>
          </div>

          <!-- Orbital Items -->
          <!-- Inner Orbit: TJKT -->
          <div class="orbit-item inner-orbit" style="--d: -2s; --r: 140px">
            <a
              href="#programs"
              class="block w-full h-full"
              @click="setActiveProgram('tjkt')"
            >
              <div
                class="w-10 h-10 bg-bg-secondary border border-border rounded-xl flex items-center justify-center shadow-lg shadow-[#006738]/20 group"
                title="Teknik Jaringan Komputer dan Telekomunikasi"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#006738"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                  <line x1="6" y1="6" x2="6.01" y2="6" />
                  <line x1="6" y1="18" x2="6.01" y2="18" />
                </svg>
                <div
                  class="absolute -bottom-8 bg-black/80 text-[10px] text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10"
                >
                  TJKT
                </div>
              </div>
            </a>
          </div>
          <div class="orbit-item inner-orbit" style="--d: -15s; --r: 140px">
            <img
              src="https://i.pravatar.cc/100?u=grad1"
              class="w-8 h-8 rounded-full border border-white/20 shadow-lg shadow-white/5"
            />
          </div>

          <!-- Middle Orbit: TSM -->
          <div class="orbit-item mid-orbit" style="--d: -5s; --r: 220px">
            <a
              href="#programs"
              class="block w-full h-full"
              @click="setActiveProgram('tsm')"
            >
              <div
                class="w-12 h-12 bg-bg-secondary border border-border rounded-xl flex items-center justify-center shadow-lg shadow-[#FBB03B]/20 group"
                title="Teknik Sepeda Motor"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FBB03B"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
                  />
                </svg>
                <div
                  class="absolute -bottom-8 bg-black/80 text-[10px] text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10"
                >
                  TSM
                </div>
              </div>
            </a>
          </div>
          <div class="orbit-item mid-orbit" style="--d: -25s; --r: 220px">
            <img
              src="https://i.pravatar.cc/100?u=grad2"
              class="w-10 h-10 rounded-full border border-white/20 shadow-lg shadow-white/5"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useActiveProgram } from "~/composables/useActiveProgram";
import { useScrollReveal } from "~/composables/useScrollReveal";

const { setActiveProgram } = useActiveProgram();
useScrollReveal();
</script>

<style scoped>
.orbit-item {
  position: absolute;
  top: 50%;
  left: 50%;
  margin-left: -20px;
  margin-top: -20px;
}

.inner-orbit {
  animation: orbit 30s linear infinite;
  animation-delay: var(--d);
}

.mid-orbit {
  animation: orbit 45s linear infinite reverse;
  animation-delay: var(--d);
}

.outer-orbit {
  animation: orbit 60s linear infinite;
  animation-delay: var(--d);
}

@keyframes orbit {
  from {
    transform: rotate(0deg) translateX(var(--r)) rotate(0deg);
  }
  to {
    transform: rotate(360deg) translateX(var(--r)) rotate(-360deg);
  }
}

@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
}

.animate-float {
  animation: float 4s ease-in-out infinite;
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes spin-reverse-slow {
  from {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0deg);
  }
}

@keyframes gradient-x {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-spin-slow {
  animation: spin-slow 15s linear infinite;
}

.animate-spin-reverse-slow {
  animation: spin-reverse-slow 10s linear infinite;
}

.animate-gradient-x {
  animation: gradient-x 5s ease infinite;
}
</style>
