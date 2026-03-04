<script>
  import { onMount } from 'svelte';
  
  let heroStats;
  let statsVisible = false;
  let years = 0;
  let clients = 0;
  let custom = 0;
  let showPipeline = false;
  
  function animateCounter(target, setter, duration = 2000) {
    const startTime = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setter(Math.floor(easeOut * target));
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setter(target);
      }
    }
    
    requestAnimationFrame(update);
  }
  
  onMount(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsVisible) {
          statsVisible = true;
          animateCounter(10, v => years = v);
          animateCounter(15, v => clients = v);
          animateCounter(100, v => custom = v);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    if (heroStats) observer.observe(heroStats);
    
    return () => observer.disconnect();
  });
</script>

<svelte:head>
  <link rel="preload" as="image" href="/images/DevZerosaurio.webp" fetchpriority="high" />
</svelte:head>

<section id="inicio" class="relative pt-12 md:pt-16 lg:pt-20 pb-20 overflow-hidden min-h-[85vh] flex flex-col justify-center">
  <!-- Background Grid -->
  <div class="absolute inset-0 grid-bg opacity-70"></div>

  <!-- Floating Decorative Elements (Scattered) -->
  
  <!-- Left Column Area -->
  <div class="hidden xl:block absolute left-4 top-[15%] opacity-20 animate-[bounce_5s_infinite]">
    <div class="font-mono-tech text-[#C8005A] text-xl font-bold transform -rotate-90 tracking-widest">&lt;code/&gt;</div>
  </div>
  
  <div class="hidden xl:block absolute left-20 top-[35%] opacity-10 animate-[bounce_7s_infinite_1s]">
    <div class="font-mono-tech text-gray-500 text-sm font-bold transform -rotate-90">0100110</div>
  </div>

  <div class="hidden xl:block absolute left-10 top-[60%] opacity-20 animate-[bounce_6s_infinite_2s]">
    <div class="font-mono-tech text-dev-primary text-base font-bold transform -rotate-90">init()</div>
  </div>

  <div class="hidden xl:block absolute left-24 bottom-[15%] opacity-15 animate-[bounce_4s_infinite_0.5s]">
    <div class="font-mono-tech text-gray-600 text-xs font-bold transform -rotate-90">npm run dev</div>
  </div>

  <!-- Left Lines -->
  <div class="hidden xl:block absolute left-8 top-[25%] opacity-30">
    <div class="w-px h-24 bg-gradient-to-b from-[#C8005A] to-transparent"></div>
  </div>
  <div class="hidden xl:block absolute left-16 bottom-[25%] opacity-20">
    <div class="w-px h-16 bg-gradient-to-t from-dev-primary to-transparent"></div>
  </div>


  <!-- Right Column Area -->
  <div class="hidden xl:block absolute right-16 top-[15%] opacity-15 animate-[bounce_6s_infinite_0.5s]">
    <div class="font-mono-tech text-gray-500 text-sm font-bold transform rotate-90">req.body</div>
  </div>
  
  <div class="hidden xl:block absolute right-6 top-[40%] opacity-30 animate-[bounce_5s_infinite_1.5s]">
    <div class="font-mono-tech text-[#C8005A] text-xl font-bold transform rotate-90 tracking-widest">deploy()</div>
  </div>

  <div class="hidden xl:block absolute right-24 bottom-[30%] opacity-20 animate-[bounce_4.5s_infinite_2s]">
    <div class="font-mono-tech text-dev-primary text-base font-bold transform rotate-90">=&gt; &#123;&#125;</div>
  </div>

  <div class="hidden xl:block absolute right-8 bottom-[10%] opacity-10 animate-[bounce_7s_infinite]">
    <div class="font-mono-tech text-gray-600 text-xs font-bold transform rotate-90">await fetch()</div>
  </div>

  <!-- Right Lines -->
  <div class="hidden xl:block absolute right-12 top-[20%] opacity-30">
    <div class="w-px h-32 bg-gradient-to-t from-[#C8005A] to-transparent"></div>
  </div>
  <div class="hidden xl:block absolute right-20 bottom-[15%] opacity-15">
    <div class="w-px h-20 bg-gradient-to-b from-dev-primary to-transparent"></div>
  </div>
  
  <!-- Visual Container - Right Side -->
  <div class="absolute right-0 top-1/2 -translate-y-1/2 w-full max-w-2xl h-[660px] opacity-30 lg:opacity-100 flex items-center justify-center z-0">
    
    <!-- LCP Image (Extracted from SVG for preload discovery, positioned via % to match SVG coordinates) -->
    <div 
      class="absolute z-10"
      style="top: 31.8%; left: 31.8%; width: 36.3%; height: 36.3%;"
      on:mouseleave={() => showPipeline = false}
      role="none"
    >
      {#if !showPipeline}
        <button 
          type="button"
          class="w-full h-full p-0 m-0 border-none bg-transparent cursor-pointer rounded-2xl overflow-hidden block focus:outline-none focus:ring-2 focus:ring-[#C8005A]" 
          on:click={() => showPipeline = !showPipeline}
          aria-label="Ver Pipeline de IA"
        >
          <img 
            src="/images/DevZerosaurio.webp" 
            alt="DevZerosaurio" 
            class="w-full h-full object-cover" 
            fetchpriority="high" 
            decoding="sync"
          />
        </button>
      {:else}
        <!-- Github Actions Pipeline Visual -->
        <button 
          type="button"
          class="w-full h-full bg-rgba(200,0,90,0.09) border border-[#C8005A] border-[1.3px] rounded-[20px] p-6 cursor-pointer text-left block focus:outline-none focus:ring-2 focus:ring-[#C8005A]"
          on:click={() => showPipeline = !showPipeline}
          aria-label="Volver a imagen"
        >
          <div class="font-mono">
            <h3 class="text-[#C8005A] text-base font-bold m-0">CI/CD Pipeline</h3>
            <p class="text-[#888] text-[10px] m-0 mb-4">Automated workflow</p>
            
            <div class="flex flex-col gap-2">
              <div class="flex items-center gap-3">
                <div class="w-3 h-3 rounded-full bg-[#238636]"></div>
                <span class="text-[#7ee787] text-xs">1. Build</span>
              </div>
              <div class="w-px h-4 bg-[#238636] ml-1.5 opacity-50 border-l border-dashed border-[#238636]"></div>
              
              <div class="flex items-center gap-3">
                <div class="w-3 h-3 rounded-full bg-[#238636]"></div>
                <span class="text-[#7ee787] text-xs">2. Test (AI QA)</span>
              </div>
              <div class="w-px h-4 bg-[#238636] ml-1.5 opacity-50 border-l border-dashed border-[#238636]"></div>
              
              <div class="flex flex-col gap-1">
                <div class="flex items-center gap-3">
                  <div class="w-3 h-3 rounded-full bg-[#1f6feb] animate-pulse"></div>
                  <span class="text-[#a5d6ff] text-xs">3. Deploying...</span>
                </div>
                <div class="w-full h-1 bg-[#1f6feb]/30 rounded-full mt-1 ml-[25px] max-w-[120px]">
                  <div class="h-full bg-[#1f6feb] rounded-full w-full animate-pulse"></div>
                </div>
              </div>
            </div>
            
            <div class="mt-4 bg-[#0d1117] border border-[#30363d] rounded p-2 text-[10px]">
              <div class="text-[#c9d1d9]">&gt; npm run deploy:prod</div>
              <div class="text-[#238636] mt-1">✓ Success: Live on AWS</div>
            </div>
          </div>
        </button>
      {/if}
    </div>

    <!-- Animated SVG Orbit Patterns (Background Layer) -->
    <svg viewBox="0 0 660 660" xmlns="http://www.w3.org/2000/svg" class="absolute inset-0 w-full h-auto pointer-events-none z-0">
      <defs>
        <radialGradient id="hg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#C8005A" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#C8005A" stop-opacity="0"/>
        </radialGradient>
        <filter id="hgl">
          <feGaussianBlur stdDeviation="7" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      
      <circle cx="330" cy="330" r="265" fill="url(#hg)" opacity="0.52">
        <animate attributeName="r" values="255;278;255" dur="9s" repeatCount="indefinite"/>
      </circle>
      
      <circle cx="330" cy="330" r="244" fill="none" stroke="#C8005A" stroke-width="0.5" stroke-dasharray="11 21" opacity="0.28">
        <animateTransform attributeName="transform" type="rotate" from="0 330 330" to="360 330 330" dur="34s" repeatCount="indefinite"/>
      </circle>
      <circle cx="330" cy="330" r="212" fill="none" stroke="rgba(200,0,90,0.2)" stroke-width="0.4" stroke-dasharray="4 14" opacity="0.4">
        <animateTransform attributeName="transform" type="rotate" from="360 330 330" to="0 330 330" dur="22s" repeatCount="indefinite"/>
      </circle>
      <circle cx="330" cy="330" r="178" fill="none" stroke="#FF1A7B" stroke-width="0.7" opacity="0.2">
        <animateTransform attributeName="transform" type="rotate" from="0 330 330" to="360 330 330" dur="16s" repeatCount="indefinite"/>
      </circle>
      
      <polygon points="330,100 520,215 520,445 330,560 140,445 140,215" fill="none" stroke="rgba(200,0,90,0.32)" stroke-width="0.85">
        <animateTransform attributeName="transform" type="rotate" from="0 330 330" to="360 330 330" dur="46s" repeatCount="indefinite"/>
      </polygon>
      
      <circle r="6" fill="#FF1A7B" filter="url(#hgl)" opacity="0.88">
        <animateMotion dur="8s" repeatCount="indefinite" path="M330,330 m-193,0 a193,193 0 1,0 386,0 a193,193 0 1,0 -386,0"/>
      </circle>

      <!-- Center Box Outline -->
      <g transform="translate(200,200)">
        <rect x="0" y="0" width="260" height="260" rx="20" fill="transparent" stroke="#C8005A" stroke-width="1.3">
          <animate attributeName="opacity" values="0.82;1;0.82" dur="4.5s" repeatCount="indefinite"/>
        </rect>
      </g>
    </svg>
  </div>
  
  <!-- Content -->
  <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-14 w-full">
    <div class="max-w-2xl">
      <!-- Tag -->
      <div class="font-mono-tech text-xs tracking-[0.2em] text-[#FF1A7B] uppercase flex items-center gap-3 mb-6 animate-fade-in" style="text-shadow: 0 0 10px rgba(255,26,123,0.5);">
        <span class="w-6 h-px bg-[#C8005A] shadow-[0_0_7px_#C8005A]"></span>
        Colombia — Tecnología de Impacto
      </div>
      
      <!-- Title -->
      <h1 class="font-orbitron font-black text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
        <span class="block text-white animate-slide-right drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" style="animation-delay: 0.2s">Creadores</span>
        <span class="block text-transparent [-webkit-text-stroke:2px_rgba(200,0,90,0.8)] animate-slide-right" style="animation-delay: 0.4s; text-shadow: 0 0 30px rgba(200,0,90,0.4);">de Posibilidades</span>
        <span class="block text-[#C8005A] drop-shadow-[0_0_36px_rgba(200,0,90,0.8)] animate-slide-right" style="animation-delay: 0.6s">Digitales.</span>
      </h1>
      
      <!-- Description -->
      <p class="text-gray-300 text-base md:text-lg leading-relaxed max-w-lg mb-8 animate-fade-in font-light" style="animation-delay: 0.8s; text-shadow: 0 0 20px rgba(255,255,255,0.1);">
        Desarrollo web, móvil e IA para empresas colombianas. Transformamos ideas en soluciones de software que impulsan tu crecimiento digital.
      </p>
      
      <!-- Buttons -->
      <div class="flex flex-wrap gap-4 mb-12 animate-fade-in" style="animation-delay: 1s">
        <a href="#servicios" class="btn-primary">Ver Servicios</a>
        <a href="#ia-proceso" class="btn-outline">Nuestro Proceso IA</a>
      </div>
      
      <!-- Stats -->
      <div bind:this={heroStats} class="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 pt-8 border-t border-[#C8005A]/30 animate-fade-in" style="animation-delay: 1.2s">
        <div class="group hover:scale-105 transition-transform duration-300">
          <span class="font-orbitron text-3xl font-black text-[#C8005A] drop-shadow-[0_0_18px_rgba(200,0,90,0.8)]">
            {years}+
          </span>
          <span class="block font-mono-tech text-xs tracking-widest uppercase text-white mt-1 mb-2">Años de exp.</span>
          <p class="text-gray-400 text-xs leading-relaxed group-hover:text-gray-300 transition-colors">Tecnología de vanguardia madurada en la industria.</p>
        </div>
        <div class="group hover:scale-105 transition-transform duration-300">
          <span class="font-orbitron text-3xl font-black text-[#C8005A] drop-shadow-[0_0_18px_rgba(200,0,90,0.8)]">
            {clients}+
          </span>
          <span class="block font-mono-tech text-xs tracking-widest uppercase text-white mt-1 mb-2">Clientes Activos</span>
          <p class="text-gray-400 text-xs leading-relaxed group-hover:text-gray-300 transition-colors">Empresas colombianas operan con nuestro software hoy mismo.</p>
        </div>
        <div class="group hover:scale-105 transition-transform duration-300">
          <span class="font-orbitron text-3xl font-black text-[#C8005A] drop-shadow-[0_0_18px_rgba(200,0,90,0.8)]">
            {custom}%
          </span>
          <span class="block font-mono-tech text-xs tracking-widest uppercase text-white mt-1 mb-2">A Medida</span>
          <p class="text-gray-400 text-xs leading-relaxed group-hover:text-gray-300 transition-colors">Sin plantillas genéricas. Tu empresa tiene lógica única, tu software también.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideRight {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  :global(.animate-fade-in) {
    animation: fadeInUp 0.8s ease forwards;
    opacity: 0;
  }
  
  :global(.animate-slide-right) {
    animation: slideRight 0.8s ease forwards;
    opacity: 0;
  }
</style>
