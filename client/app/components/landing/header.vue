<template>
  <div class="flex justify-between px-2 py-4 items-center border-b-2">
    <div class="flex gap-2">
      <img src="/logo_stai.png" alt="Logo" width="50" />
      <div class="flex flex-col text-sm justify-center">
        <div>SEKOLAH TINGGI AGAMA ISLAM</div>
        <div class="font-bold">SAYID SABIQ INDRAMAYU</div>
      </div>
    </div>
    <div class="flex gap-4">
      <div
        class="cursor-pointer transition duration-500 ease-in-out hover:scale-110 hover:text-blue-600"
      >
        Pendaftaran
      </div>
      <div
        class="cursor-pointer transition duration-500 ease-in-out hover:scale-110 hover:text-blue-600"
      >
        Pendidikan
      </div>
      <div
        class="cursor-pointer transition duration-500 ease-in-out hover:scale-110 hover:text-blue-600"
      >
        Penelitian
      </div>
      <div
        class="cursor-pointer transition duration-500 ease-in-out hover:scale-110 hover:text-blue-600"
      >
        Pengabdian
      </div>
      <div
        class="cursor-pointer transition duration-500 ease-in-out hover:scale-110 hover:text-blue-600"
      >
        Layanan
      </div>
      <div
        class="cursor-pointer transition duration-500 ease-in-out hover:scale-110 hover:text-blue-600"
      >
        Tentang Kami
      </div>
    </div>
  </div>
</template>
<script setup>
useSeoMeta({
  ogImage: "/logo_stai.png",
});
</script>
