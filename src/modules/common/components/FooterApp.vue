<template>
  <footer class="footer w-full bg-base-200">
    <p class="flex">
      Made with 🩵 and Vue by<a
        href="https://github.com/tikendev"
        target="_blank"
        class="font-bold text-cyan-400 underline"
        >Tikendev</a
      >
    </p>
  </footer>
</template>

<style scoped>
@reference '@/assets/main.css';

.footer {
  align-items: center;
  @apply text-center flex justify-center align-baseline min-h-[15vh];
}
</style>
