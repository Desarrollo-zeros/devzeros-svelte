<script>
  import { onMount } from 'svelte';
  
  let section;
  let visible = false;
  
  onMount(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          visible = true;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    if (section) observer.observe(section);
    return () => observer.disconnect();
  });
</script>

<section bind:this={section} class="py-32 px-6 lg:px-14 relative overflow-hidden">
  <!-- Background Animation -->
  <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
    <circle cx="600" cy="300" r="370" fill="none" stroke="rgba(200,0,90,0.065)" stroke-width="1">
      <animate attributeName="r" values="350;390;350" dur="11s" repeatCount="indefinite"/>
    </circle>
    <circle cx="600" cy="300" r="270" fill="none" stroke="rgba(200,0,90,0.05)" stroke-width="1" stroke-dasharray="16 34">
      <animateTransform attributeName="transform" type="rotate" from="0 600 300" to="360 600 300" dur="36s" repeatCount="indefinite"/>
    </circle>
    <circle cx="600" cy="300" r="170" fill="none" stroke="rgba(200,0,90,0.08)" stroke-width="1">
      <animate attributeName="r" values="160;188;160" dur="7s" repeatCount="indefinite"/>
    </circle>
  </svg>
  
  <div class="absolute inset-0 bg-[radial-gradient(ellipse_52%_52%_at_50%_50%,rgba(200,0,90,0.13)_0%,transparent_68%)] pointer-events-none"></div>
  
  <div class="max-w-4xl mx-auto text-center relative opacity-0 {visible ? 'animate-fade-up' : ''}">
    <span class="font-mono-tech text-xs tracking-[0.26em] text-dev-primary uppercase mb-4 block">
      // Comienza hoy mismo
    </span>
    <h2 class="font-orbitron font-black text-4xl md:text-5xl lg:text-6xl leading-none mb-10">
      Construyamos algo<br>
      <span class="text-transparent [-webkit-text-stroke:1px_rgba(200,0,90,0.46)]">extraordinario</span>
    </h2>
    <div class="flex flex-wrap gap-4 justify-center">
      <a href="mailto:admin@devzeros.com" class="btn-primary">admin@devzeros.com</a>
      <a href="tel:+573127834324" class="btn-outline">+57 304 3541475</a>
    </div>
  </div>
</section>

<style>
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  :global(.animate-fade-up) {
    animation: fadeInUp 0.6s ease forwards;
  }
</style>
