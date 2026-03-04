<script>
  const items = [
    'Desarrollo Web',
    'Apps Móviles',
    'UX / UI Design',
    'Automatización BPA',
    'Cloud & Servidores',
    'E-Commerce',
    'Chatbots & IA',
    'Plataformas IoT'
  ];
</script>

<div class="py-5 border-y border-[#C8005A]/20 overflow-hidden relative bg-[#C8005A]/5">
  <div class="flex animate-marquee">
    {#each [...items, ...items, ...items, ...items] as item}
      <span class="font-orbitron text-[14px] md:text-base tracking-[0.17em] text-gray-400 uppercase px-10 flex items-center gap-3 whitespace-nowrap hover:text-[#C8005A] transition-colors">
        <span class="w-2 h-2 bg-[#C8005A] rounded-full shadow-[0_0_10px_#C8005A] animate-pulse"></span>
        {item}
      </span>
    {/each}
  </div>
</div>

<style>
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  
  :global(.animate-marquee) {
    animation: marquee 25s linear infinite;
  }
  
  :global(.animate-marquee:hover) {
    animation-play-state: paused;
  }
</style>
