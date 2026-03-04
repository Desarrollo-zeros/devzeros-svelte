<script>
  import '../app.css';
  import Navigation from '$lib/components/Navigation.svelte';
  import CustomCursor from '$lib/components/CustomCursor.svelte';
  import { onMount } from 'svelte';
  
  onMount(() => {
    // Add scanline effect
    const scanline = document.createElement('div');
    scanline.className = 'scanline';
    document.body.appendChild(scanline);
    
    // Register Service Worker for aggressive offline caching
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js');
    }
    
    return () => {
      scanline.remove();
    };
  });
</script>

<CustomCursor />
<Navigation />

<main class="relative z-10">
  <slot />
</main>
