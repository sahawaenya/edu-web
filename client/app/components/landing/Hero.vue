<template>
  <div
    class="relative min-h-[90vh] bg-bg-primary transition-colors duration-300 overflow-hidden flex flex-col justify-center px-6 pt-56 lg:pt-20"
  >
    <!-- Background Glows -->
    <div
      class="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-brand-primary/20 blur-[150px] rounded-full"
    ></div>
    <div
      class="absolute top-[20%] right-[-10%] w-[70%] h-[70%] bg-brand-accent/10 blur-[180px] rounded-full"
    ></div>
    <div
      class="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-green-500/15 blur-[150px] rounded-full"
    ></div>
    <div
      class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10"
    >
      <!-- Left Content -->
      <div class="flex flex-col gap-8 max-w-xl">
        <h1
          class="text-4xl md:text-6xl lg:text-[80px] font-bold leading-[1] text-text-primary tracking-tight"
        >
          Wujudkan <br class="hidden md:block" />
          Masa Depan <br class="hidden md:block" />
          Cemerlang <br class="hidden md:block" />
          Di Kampus – <br />
          <span class="text-text-muted"
            >STAI Sayid Sabiq <br class="hidden md:block" />
            Indramayu!</span
          >
        </h1>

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
        class="relative h-[700px] flex items-center justify-center scale-110"
      >
        <!-- Rings -->
        <div
          class="ring-system relative w-full h-full flex items-center justify-center"
        >
          <div
            class="absolute w-[280px] h-[280px] border border-border rounded-full"
          ></div>
          <div
            class="absolute w-[440px] h-[440px] border border-border rounded-full"
          ></div>
          <div
            class="absolute w-[600px] h-[600px] border border-border/50 rounded-full"
          ></div>
          <div
            class="absolute w-[760px] h-[760px] border border-border/50 rounded-full"
          ></div>

          <!-- Central Node -->
          <div class="z-20 text-center animate-float">
            <div
              class="text-6xl font-bold text-text-primary mb-1 tracking-tight"
            >
              2k+
            </div>
            <div
              class="text-text-muted text-xs uppercase tracking-[0.2em] font-medium"
            >
              Mahasiswa
            </div>
          </div>

          <!-- Orbital Items -->
          <!-- Inner Orbit: PAI -->
          <div class="orbit-item inner-orbit" style="--d: -2s; --r: 140px">
            <a
              href="#programs"
              class="block w-full h-full"
              @click="setActiveProgram('pai')"
            >
              <div
                class="w-10 h-10 bg-bg-secondary border border-border rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20 group"
                title="Pendidikan Agama Islam (S1)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#10B981"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-0-5H20"
                  />
                </svg>
                <div
                  class="absolute -bottom-8 bg-black/80 text-[10px] text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10"
                >
                  PAI S1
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

          <!-- Middle Orbit: Perbankan Syariah -->
          <div class="orbit-item mid-orbit" style="--d: -5s; --r: 220px">
            <a
              href="#programs"
              class="block w-full h-full"
              @click="setActiveProgram('banking')"
            >
              <div
                class="w-12 h-12 bg-bg-secondary border border-border rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group"
                title="Perbankan Syariah (S1)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2563EB"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 21h18" />
                  <path d="M3 10h18" />
                  <path d="M5 6l7-3 7 3" />
                  <path d="M4 10v11" />
                  <path d="M20 10v11" />
                  <path d="M8 14v3" />
                  <path d="M12 14v3" />
                  <path d="M16 14v3" />
                </svg>
                <div
                  class="absolute -bottom-8 bg-black/80 text-[10px] text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10"
                >
                  Perbankan Syariah S1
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

          <!-- Outer Orbit: PBA -->
          <div class="orbit-item outer-orbit" style="--d: -10s; --r: 300px">
            <a
              href="#programs"
              class="block w-full h-full"
              @click="setActiveProgram('arabic')"
            >
              <div
                class="w-14 h-14 bg-bg-secondary border border-border rounded-2xl flex items-center justify-center shadow-2xl shadow-red-500/20 group"
                title="Pendidikan Bahasa Arab (S1)"
              >
                <span class="text-[#EF4444] font-bold text-xl">ع</span>
                <div
                  class="absolute -bottom-10 bg-black/80 text-[10px] text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10"
                >
                  Pendidikan Bahasa Arab S1
                </div>
              </div>
            </a>
          </div>
          <div class="orbit-item outer-orbit" style="--d: -30s; --r: 300px">
            <img
              src="https://i.pravatar.cc/100?u=grad3"
              class="w-12 h-12 rounded-full border border-white/20 shadow-2xl shadow-white/10"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useActiveProgram } from "~/composables/useActiveProgram";

const { setActiveProgram } = useActiveProgram();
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
</style>
