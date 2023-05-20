<template>
  <div class="relative h-full overflow-hidden">
    <MainAsideHeader
      class="absolute top-0 left-0 z-20 w-60 flex-none border-r border-gray-700 bg-gray-800"
    />
    <div
      class="no-scrollbar flex h-full flex-1 snap-both scroll-pl-60 scroll-pt-[69px] flex-col overflow-auto pl-60"
    >
      <MainViewsLinearDays />
      <MainViewsLinearCalendars />
    </div>
  </div>
</template>
