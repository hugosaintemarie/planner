<template>
  <div class="flex h-full flex-1 overflow-hidden">
    <MainAside />
    <div class="flex h-full flex-1 flex-col p-4 pb-0">
      <MainViewsFullHeader />
      <div class="mt-3 -mb-px flex w-full flex-1 flex-col overflow-hidden">
        <MainViewsFullDays />
        <MainViewsFullCalendar />
      </div>
    </div>
  </div>
</template>
