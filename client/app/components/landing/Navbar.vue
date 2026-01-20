<template>
  <nav class="fixed top-0 left-0 right-0 z-50 px-6 py-6">
    <div
      class="max-w-7xl mx-auto flex items-center justify-between px-8 py-3 rounded-[24px] bg-white/70 dark:bg-white/[0.03] backdrop-blur-xl border border-border transition-colors duration-300 shadow-2xl"
    >
      <!-- Brand Link -->
      <NuxtLink to="/" class="flex items-center gap-3 group">
        <div
          class="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center overflow-hidden shrink-0 shadow-lg group-hover:shadow-[0_0_20px_rgba(0,103,56,0.3)] transition-all"
        >
          <img
            src="/logo.png"
            alt="Logo SMK"
            class="w-7 h-7 md:w-8 md:h-8 object-contain"
          />
        </div>
        <div class="flex flex-col justify-center">
          <span
            class="text-[9px] md:text-[11px] text-text-secondary font-medium tracking-[0.15em] leading-tight uppercase group-hover:text-text-primary transition-colors"
            >Sekolah Menengah Kejuruan</span
          >
          <span
            class="text-sm md:text-lg text-text-primary font-bold tracking-tight leading-tight uppercase group-hover:text-brand-accent transition-colors"
            >Sayid Sabiq Indramayu</span
          >
        </div>
      </NuxtLink>

      <!-- Actions -->
      <div class="flex items-center gap-6 md:gap-10">
        <!-- Relocated Program Studi -->
        <a
          href="/#programs"
          class="hidden md:block text-text-secondary hover:text-text-primary transition-all text-sm font-medium tracking-wide"
        >
          Program Studi
        </a>

        <!-- <NuxtLink
          to="/pendaftaran"
          class="px-5 md:px-6 py-2 md:py-2.5 rounded-full bg-black text-white text-[12px] md:text-sm font-bold border border-brand-primary/40 hover:border-brand-accent/60 transition-all shadow-[0_0_20px_rgba(0,103,56,0.1)] relative overflow-hidden group shrink-0"
        >
          <span class="relative z-10">Daftar PMB</span>
          <div
            class="absolute inset-0 bg-gradient-to-r from-brand-primary/20 to-brand-accent/20 opacity-0 group-hover:opacity-100 transition-opacity"
          ></div>
        </NuxtLink> -->
        <!-- Theme Toggle -->
        <button
          @click="toggleColorMode"
          class="w-10 h-10 rounded-full flex items-center justify-center bg-bg-surface border border-border hover:border-brand-accent/50 transition-all group shadow-lg"
          aria-label="Toggle Theme"
        >
          <!-- Moon Icon (shows in light mode) -->
          <svg
            v-if="colorMode.value === 'light'"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="text-text-primary group-hover:text-brand-accent transition-colors"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
          <!-- Sun Icon (shows in dark mode) -->
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="text-text-primary group-hover:text-brand-accent transition-colors"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
const colorMode = useColorMode();

onMounted(() => {
  // Only set initial preference if not already manually set by user
  // Or if we want to force it based on time on every fresh load
  const hour = new Date().getHours();
  const isDayTime = hour >= 6 && hour < 18;

  if (!localStorage.getItem("nuxt-color-mode")) {
    colorMode.preference = isDayTime ? "light" : "dark";
  }
});

const toggleColorMode = () => {
  colorMode.preference = colorMode.value === "light" ? "dark" : "light";
};
</script>

<style scoped>
/* Scoped styles inherited from landing theme */
</style>
