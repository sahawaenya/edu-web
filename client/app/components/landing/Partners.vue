<template>
  <div
    class="bg-transparent border-t border-border py-10 px-6 mt-[-100px] relative z-20"
  >
    <div
      class="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-10 opacity-30 hover:opacity-100 transition-opacity duration-700"
    >
      <div
        v-for="partner in partners"
        :key="partner.name"
        class="flex items-center gap-3 grayscale hover:grayscale-0 transition-all cursor-pointer group"
      >
        <div
          class="w-8 h-8 rounded bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors"
        >
          <svg
            v-if="partner.icon === 'circle'"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
          </svg>
          <svg
            v-else-if="partner.icon === 'triangle'"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"
            />
          </svg>
          <svg
            v-else-if="partner.icon === 'square'"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" />
          </svg>
          <svg
            v-else-if="partner.icon === 'diamond'"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M2.7 10.3a2.41 2.41 0 0 0 0 3.4l8.6 8.6a2.41 2.41 0 0 0 3.4 0l8.6-8.6a2.41 2.41 0 0 0 0-3.4l-8.6-8.6a2.41 2.41 0 0 0-3.4 0Z"
            />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"
            />
          </svg>
        </div>
        <span
          class="text-text-primary font-bold tracking-tight text-base uppercase opacity-80 group-hover:opacity-100 transition-opacity"
          >{{ partner.name }}</span
        >
      </div>
    </div>
  </div>
</template>

<script setup>
const partners = [
  // { name: 'Kemendikbud', icon: 'triangle' },
  // { name: 'Kemenag RI', icon: 'diamond' },
  // { name: 'BAN-PT', icon: 'circle' },
  // { name: 'Kopertais', icon: 'square' },
  // { name: 'EMIS', icon: 'star' },
];
</script>
