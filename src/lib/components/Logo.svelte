<script>
  export let size = 44;
  export let useImage = true;
</script>

<a href="#inicio" class="flex items-center gap-3 no-underline group">
  {#if useImage}
    <img 
      src="/images/logo-devzeros.webp" 
      alt="DevZeros" 
      width="185"
      height="48"
      class="h-12 w-auto transition-transform duration-300 group-hover:scale-105"
    />
  {:else}
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" class="transition-transform duration-300 group-hover:scale-105">
      <rect x="1.5" y="1.5" width="41" height="41" rx="5" fill="rgba(200,0,90,0.1)" stroke="#C8005A" stroke-width="1.3"/>
      <rect x="1.5" y="1.5" width="3" height="3" fill="#C8005A" opacity="0.7"/>
      <rect x="39.5" y="1.5" width="3" height="3" fill="#C8005A" opacity="0.7"/>
      <rect x="1.5" y="39.5" width="3" height="3" fill="#C8005A" opacity="0.7"/>
      <rect x="39.5" y="39.5" width="3" height="3" fill="#C8005A" opacity="0.7"/>
      <rect x="9.5" y="7.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="14.5" y="7.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="29.5" y="7.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="9.5" y="12.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="29.5" y="12.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="9.5" y="17.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="9.5" y="22.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="29.5" y="22.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="9.5" y="31.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="14.5" y="31.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <rect x="29.5" y="31.5" width="5" height="5" rx="1.2" fill="#C8005A"/>
      <line x1="11" y1="34" x2="33" y2="10" stroke="#FF1A7B" stroke-width="2.4" stroke-linecap="round"/>
    </svg>
  {/if}
  
  
</a>
