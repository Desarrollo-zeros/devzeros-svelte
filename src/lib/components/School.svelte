<script>
  import { onMount } from 'svelte';
  import Terminal from './Terminal.svelte';
  
  const courses = [
    { name: 'Desarrollo Web Full Stack', tag: 'Bootcamp', icon: 'code' },
    { name: 'Inteligencia Artificial', tag: 'Nuevo', icon: 'ai' },
    { name: 'Diseño UX/UI y Maquetación', tag: 'Curso', icon: 'design' },
    { name: 'CiberSeguridad', tag: 'Curso', icon: 'security' },
    { name: 'Análisis con Excel & Power BI', tag: 'Curso', icon: 'data' },
    { name: 'Apps Móviles Sin Código', tag: 'Curso', icon: 'mobile' }
  ];
  
  let section;
  let terminalComponent;
  let visible = false;
  let terminalStarted = false;
  
  onMount(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          visible = true;
          if (!terminalStarted && terminalComponent) {
            terminalStarted = true;
            terminalComponent.start();
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    
    if (section) observer.observe(section);
    return () => observer.disconnect();
  });
</script>

<section bind:this={section} id="school" class="py-24 px-6 lg:px-14 relative overflow-hidden">
  <div class="absolute inset-0 bg-gradient-to-br from-dev-primary/[0.05] via-transparent to-dev-primary/[0.03] pointer-events-none"></div>
  
  <div class="max-w-7xl mx-auto relative">
    <div class="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
      <!-- Left -->
      <div class="opacity-0 {visible ? 'animate-fade-up' : ''}">
        <div class="section-tag">// División Académica</div>
        <h2 class="font-orbitron font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
          DevZeros<br><span class="text-dev-primary">School</span>
        </h2>
        <p class="text-dev-muted leading-relaxed mb-8 font-light">
          Nuestra división académica forja, cultiva y perfecciona los talentos del futuro 
          para catalizar el desarrollo tecnológico en la región Caribe colombiana.
        </p>
        
        <Terminal bind:this={terminalComponent} />
      </div>
      
      <!-- Right: Courses & Urgency -->
      <div class="opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 200ms">
        
        <!-- Urgency & Stats Box -->
        <div class="mb-8 p-6 bg-gradient-to-r from-dev-primary/10 to-transparent border border-dev-primary/20 rounded-xl relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-dev-primary/10 rounded-full blur-[40px]"></div>
          
          <div class="flex items-center gap-3 mb-3">
            <span class="relative flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span class="text-white font-bold tracking-wide">Inscripciones Abiertas</span>
          </div>
          
          <h3 class="font-orbitron text-xl text-dev-primary font-bold mb-2">Próximo Bootcamp: 15 Abril 2026</h3>
          <p class="text-sm text-gray-400 mb-4">Aprende Desarrollo Full Stack e IA con proyectos reales. <strong class="text-white">Solo 12 cupos disponibles.</strong></p>
          
          <div class="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
            <div>
              <div class="font-orbitron font-black text-2xl text-white">250+</div>
              <div class="text-[0.625rem] uppercase tracking-wider text-gray-500 font-mono-tech mt-1">Egresados</div>
            </div>
            <div>
              <div class="font-orbitron font-black text-2xl text-white">85%</div>
              <div class="text-[0.625rem] uppercase tracking-wider text-gray-500 font-mono-tech mt-1">Empleabilidad</div>
            </div>
          </div>
        </div>

        <div class="space-y-3">
          {#each courses as course}
            <div class="course-item flex items-center gap-4 p-4 bg-dev-primary/5 border border-dev-primary/10 border-l-2 border-l-dev-primary hover:bg-dev-primary/10 hover:border-l-dev-light hover:translate-x-2 transition-all duration-300 cursor-pointer rounded-r-lg">
              <div class="w-8 h-8 text-dev-primary flex-shrink-0">
                {#if course.icon === 'code'}
                  <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="4" y="4" width="28" height="28" rx="4"/>
                    <polyline points="10,14 6,18 10,22" stroke-linecap="round"/>
                    <polyline points="26,14 30,18 26,22" stroke-linecap="round"/>
                    <line x1="22" y1="10" x2="14" y2="26" stroke="#FF1A7B" stroke-linecap="round"/>
                  </svg>
                {:else if course.icon === 'ai'}
                  <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="18" cy="18" r="13"/>
                    <path d="M12 18c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke-linecap="round"/>
                    <circle cx="18" cy="18" r="3" fill="currentColor"/>
                  </svg>
                {:else if course.icon === 'design'}
                  <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="3" y="6" width="30" height="20" rx="2"/>
                    <line x1="18" y1="26" x2="18" y2="32"/>
                    <line x1="12" y1="32" x2="24" y2="32" stroke-linecap="round"/>
                  </svg>
                {:else if course.icon === 'security'}
                  <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="6" y="6" width="24" height="24" rx="3"/>
                    <path d="M12 18 l4 4 8-8" stroke="#FF1A7B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                {:else if course.icon === 'data'}
                  <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="4" y="8" width="28" height="20" rx="2"/>
                    <line x1="10" y1="14" x2="26" y2="14" stroke="#FF1A7B"/>
                    <line x1="10" y1="19" x2="20" y2="19"/>
                    <line x1="10" y1="24" x2="24" y2="24"/>
                  </svg>
                {:else}
                  <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M18 4l14 8v12l-14 8L4 24V12z"/>
                    <circle cx="18" cy="18" r="5" stroke="#FF1A7B"/>
                  </svg>
                {/if}
              </div>
              <span class="font-mono-tech text-sm text-white">{course.name}</span>
              <span class="ml-auto font-mono-tech text-xs text-dev-primary uppercase px-2 py-0.5 border border-dev-primary/30 rounded">{course.tag}</span>
            </div>
          {/each}
        </div>
        
        <div class="mt-8 flex items-center gap-4">
          <a href="https://school.devzeros.com" target="_blank" class="btn-primary">
            Asegurar mi cupo →
          </a>
          <a href="https://school.devzeros.com" target="_blank" class="text-sm text-gray-400 hover:text-white transition-colors">Ver pensum completo</a>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="max-w-7xl mx-auto px-6 lg:px-14">
  <div class="h-px bg-gradient-to-r from-transparent via-dev-primary/30 to-transparent"></div>
</div>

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
