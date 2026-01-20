<template>
  <div
    class="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-transparent"
  >
    <div
      v-for="(glow, index) in glows"
      :key="index"
      class="absolute animate-float"
      :style="{
        top: glow.top,
        left: glow.left,
        width: glow.size,
        height: glow.size,
        '--float-duration': glow.floatDuration,
        '--float-delay': glow.floatDelay,
        '--tx': glow.tx,
        '--ty': glow.ty,
      }"
    >
      <div
        class="w-full h-full rounded-full blur-[100px] animate-breathing"
        :style="{
          backgroundColor: glow.color,
          '--target-opacity': glow.opacity,
          '--anim-delay': glow.delay,
          '--anim-duration': glow.duration,
        }"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const glows = ref([]);

const colors = [
  "#006738", // Brand Primary
  "#fbb03b", // Brand Accent
  "#008a4b", // Lighter Primary
  "#ffc15e", // Lighter Accent
];

onMounted(() => {
  const count = Math.floor(Math.random() * 5) + 6; // 6 to 10 larger glows
  const newGlows = [];

  for (let i = 0; i < count; i++) {
    // Random float direction
    const tx = Math.floor(Math.random() * 40 - 20) + "%"; // -20% to 20%
    const ty = Math.floor(Math.random() * 40 - 20) + "%"; // -20% to 20%

    newGlows.push({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.floor(Math.random() * 800) + 500}px`,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: Math.random() * 0.2 + 0.25,
      delay: `${Math.random() * -20}s`,
      duration: `${Math.random() * 8 + 12}s`,
      // Floating params
      floatDuration: `${Math.random() * 20 + 20}s`, // 20-40s
      floatDelay: `${Math.random() * -20}s`,
      tx,
      ty,
    });
  }

  glows.value = newGlows;
});
</script>

<style scoped>
@keyframes breathing {
  0%,
  100% {
    transform: scale(1);
    opacity: var(--target-opacity);
  }
  50% {
    transform: scale(1.25);
    opacity: calc(var(--target-opacity) * 1.4);
  }
}

@keyframes float {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(var(--tx), var(--ty));
  }
}

.animate-breathing {
  animation: breathing var(--anim-duration) ease-in-out infinite alternate;
  animation-delay: var(--anim-delay);
  opacity: 0; /* JS handles the base opacity via variable */
  will-change: transform, opacity;
}

.animate-float {
  animation: float var(--float-duration) ease-in-out infinite alternate;
  animation-delay: var(--float-delay);
  will-change: transform;
}
</style>
