<script setup>
definePageMeta({
  layout: false,
});

const token = ref("");
const isTokenValid = ref(false);
const errorMsg = ref("");
const isLoading = ref(false);

const validateToken = async () => {
  if (!token.value) {
    errorMsg.value = "Harap masukkan token pendaftaran";
    return;
  }

  isLoading.value = true;
  errorMsg.value = "";

  // Simulate API call for now
  setTimeout(() => {
    // TODO: Replace with actual API/Database check
    // For development/demo purposes
    if (token.value.toUpperCase() === "PMB2025" || token.value === "dev") {
      isTokenValid.value = true;
    } else {
      errorMsg.value = "Token tidak valid. Silakan periksa kembali.";
    }
    isLoading.value = false;
  }, 800);
};
</script>

<template>
  <div
    class="min-h-screen bg-bg-primary text-text-primary selection:bg-brand-primary/30 font-['Outfit'] transition-colors duration-300"
  >
    <!-- If token is valid, show the form -->
    <FormulirPendaftaran v-if="isTokenValid" />

    <!-- Token Gate UI -->
    <div
      v-else
      class="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden"
    >
      <!-- Background Elements -->
      <div
        class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none"
      >
        <div
          class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/20 rounded-full blur-[120px]"
        ></div>
        <div
          class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/10 rounded-full blur-[120px]"
        ></div>
      </div>

      <LandingNavbar />

      <div class="max-w-md w-full relative z-10">
        <div
          class="bg-bg-surface/50 backdrop-blur-xl border border-border rounded-[32px] p-8 md:p-10 shadow-2xl"
        >
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold mb-2">Token Pendaftaran</h1>
            <p class="text-text-muted">
              Masukkan token akses untuk membuka formulir pendaftaran.
            </p>
          </div>

          <form @submit.prevent="validateToken" class="space-y-6">
            <div class="space-y-2">
              <label class="block text-sm font-medium text-text-secondary"
                >Token Akses</label
              >
              <input
                type="text"
                v-model="token"
                placeholder="Masukkan Token"
                class="w-full bg-bg-primary border border-border rounded-xl p-4 text-center text-lg font-bold tracking-widest text-text-primary focus:outline-none focus:border-brand-accent/50 transition-all uppercase placeholder:normal-case placeholder:font-normal placeholder:tracking-normal placeholder:text-text-muted"
                autofocus
              />
            </div>

            <div
              v-if="errorMsg"
              class="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center font-medium animate-pulse"
            >
              {{ errorMsg }}
            </div>

            <button
              type="submit"
              :disabled="isLoading"
              class="w-full py-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent text-white font-bold text-lg shadow-[0_0_20px_rgba(0,103,56,0.3)] hover:shadow-[0_0_30px_rgba(251,176,59,0.4)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span v-if="isLoading" class="flex items-center gap-2">
                <svg
                  class="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Memvalidasi...
              </span>
              <span v-else>Buka Formulir</span>
            </button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-xs text-text-muted">
              Belum memiliki token? Silakan hubungi panitia PMB atau admin
              kampus.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
