<template>
  <footer
    class="pt-24 pb-12 px-6 relative overflow-hidden transition-colors duration-300"
  >
    <!-- Background Glows -->
    <div
      class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-primary/10 blur-[120px] rounded-full pointer-events-none"
    ></div>

    <div class="max-w-7xl mx-auto relative z-10">
      <div
        class="grid grid-cols-1 lg:grid-cols-4 gap-12 pb-16 border-b border-border reveal reveal-up"
      >
        <!-- Brand & About -->
        <div class="lg:col-span-2 space-y-8">
          <div class="flex items-center gap-3">
            <div
              class="w-10 h-10 bg-bg-surface rounded-xl border border-border flex items-center justify-center"
            >
              <img
                src="/logo.png"
                alt="SMK Logo"
                class="w-6 h-6 object-contain"
              />
            </div>
            <span class="text-xl font-bold text-text-primary tracking-tight"
              >SMK Sayid Sabiq</span
            >
          </div>
          <p class="text-text-muted max-w-xl leading-relaxed">
            SMK Sayid Sabiq Indramayu adalah sekolah menengah kejuruan yang
            memadukan pendidikan keterampilan dengan nilai-nilai keislaman. Kami
            berkomitmen mencetak lulusan yang kompeten, berakhlak mulia, dan
            siap bersaing di dunia kerja maupun wirausaha. Dengan pembelajaran
            berbasis praktik, kurikulum selaras kebutuhan industri, serta
            lingkungan pendidikan yang religius, SMK Sayid Sabiq Indramayu
            menjadi pilihan tepat untuk membangun masa depan yang unggul dan
            berkah.
          </p>

          <!-- Socials -->
          <div class="flex items-center gap-4">
            <a
              href="https://www.instagram.com/smk_sayidsabiq/"
              target="_blank"
              class="w-10 h-10 rounded-full bg-bg-surface border border-border flex items-center justify-center text-text-muted hover:bg-brand-accent hover:text-black hover:border-brand-accent transition-all"
            >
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
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <!-- <a
              href="https://www.facebook.com/SMKsayidsabiqindramayu/"
              target="_blank"
              class="w-10 h-10 rounded-full bg-bg-surface border border-border flex items-center justify-center text-text-muted hover:bg-brand-accent hover:text-black hover:border-brand-accent transition-all"
            >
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
                <path
                  d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                />
              </svg>
            </a> -->
          </div>
        </div>

        <!-- Campus Info -->
        <div class="space-y-6">
          <h4
            class="text-text-primary font-bold uppercase tracking-wider text-sm"
          >
            Informasi Kampus
          </h4>
          <ul class="space-y-4">
            <li class="flex gap-4">
              <div class="mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FBB03B"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <p class="text-text-muted text-sm leading-relaxed">
                Jl. Raya Panyindangan Wetan No. 01, Sindang, Plumbon, Kec.
                Indramayu, Kabupaten Indramayu, Jawa Barat 45215
              </p>
            </li>
            <li class="flex gap-4">
              <div class="mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FBB03B"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                  />
                </svg>
              </div>
              <p class="text-text-muted text-sm">(0234) 274222</p>
            </li>
          </ul>
        </div>

        <!-- Quick Links -->
        <div class="space-y-6">
          <h4
            class="text-text-primary font-bold uppercase tracking-wider text-sm"
          >
            Tautan Cepat
          </h4>
          <ul class="space-y-3">
            <li>
              <a
                href="/#programs"
                class="text-text-muted text-sm hover:text-brand-accent transition-colors"
                >Program Studi</a
              >
            </li>
            <!-- <li>
              <a
                href="#"
                class="text-text-muted text-sm hover:text-brand-accent transition-colors"
                >Penerimaan Mahasiswa Baru</a
              >
            </li>
            <li>
              <a
                href="#"
                class="text-text-muted text-sm hover:text-brand-accent transition-colors"
                >Berita Terkini</a
              >
            </li>
            <li>
              <a
                href="#"
                class="text-text-muted text-sm hover:text-brand-accent transition-colors"
                >Profil Kampus</a
              >
            </li> -->
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div
        class="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <p class="text-text-muted text-xs text-center md:text-left">
          © {{ new Date().getFullYear() }} SMK Sayid Sabiq Indramayu. All Rights
          Reserved.
        </p>
        <div class="flex items-center gap-6">
          <!-- <a
            href="#"
            class="text-text-muted text-[10px] hover:text-brand-accent transition-colors uppercase tracking-widest"
            >Privacy Policy</a
          >
          <a
            href="#"
            class="text-text-muted text-[10px] hover:text-brand-accent transition-colors uppercase tracking-widest"
            >Terms of Service</a
          > -->
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useScrollReveal } from "~/composables/useScrollReveal";
useScrollReveal();
</script>

<style scoped></style>
