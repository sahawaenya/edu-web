<script setup>
definePageMeta({
  layout: false,
});
</script>

<template>
  <div
    class="min-h-screen bg-bg-primary text-text-primary selection:bg-brand-primary/30 relative"
  >
    <LandingGlobalBackground />
    <LandingNavbar />
    <LandingHero />
    <LandingVision />
    <!-- <LandingPartners /> -->
    <LandingPrograms />
    <LandingFooter />
  </div>
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap");

html {
  scroll-behavior: smooth;
}

html,
body {
  margin: 0;
  padding: 0;
  background-color: #050508;
  font-family: "Outfit", sans-serif;
  overflow-x: hidden;
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #050508;
}

::-webkit-scrollbar-thumb {
  background: #1a1a2e;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #2a2a4e;
}
</style>
