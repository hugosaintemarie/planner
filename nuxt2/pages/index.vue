<template>
  <div class="flex h-screen flex-col bg-gray-900 text-sm text-white">
    <Header />
    <Main />
    <Palette />
    <Tooltip />
    <Toast />
    <Keyboard />
  </div>
</template>

<style lang="scss">
html,
body {
  height: 100vh;
  overflow: hidden;
}

body {
  font-family: 'Inter', sans-serif;
}
</style>
