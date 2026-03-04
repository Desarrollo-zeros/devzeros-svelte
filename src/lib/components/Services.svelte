<script>
  import { onMount } from 'svelte';
  
  const services = [
    {
      num: '01 / WEB',
      title: 'Desarrollo Web',
      description: 'Soluciones web escalables con tecnologías modernas priorizando la experiencia de usuario como base del producto.',
      icon: 'web'
    },
    {
      num: '02 / MÓVIL',
      title: 'Desarrollo Móvil',
      description: 'Apps multiplataforma para conectar tu empresa con clientes y empleados desde cualquier dispositivo.',
      icon: 'mobile'
    },
    {
      num: '03 / UX/UI',
      title: 'Diseño UX/UI',
      description: 'Experiencias digitales excepcionales, visualmente impresionantes y altamente funcionales.',
      icon: 'design'
    },
    {
      num: '04 / BPA',
      title: 'Automatización BPA',
      description: 'Automatizamos flujos, integramos sistemas y desplegamos chatbots con IA para impulsar tu negocio.',
      icon: 'automation'
    },
    {
      num: '05 / CLOUD',
      title: 'Servidores & Cloud',
      description: 'Infraestructura cloud robusta que garantiza disponibilidad, rendimiento y seguridad para tu empresa.',
      icon: 'cloud'
    },
    {
      num: '06 / E-COM',
      title: 'E-Commerce',
      description: 'Plataformas de compras personalizadas que atraen clientes y maximizan las conversiones en línea.',
      icon: 'commerce'
    }
  ];
  
  let section;
  let visible = false;
  let hoveredIndex = -1;
  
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

<section bind:this={section} id="servicios" class="py-24 px-6 lg:px-14 relative">
  <div class="max-w-7xl mx-auto">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-16 opacity-0 {visible ? 'animate-fade-up' : ''}">
      <div>
        <div class="section-tag">// Líneas de Negocio</div>
        <h2 class="font-orbitron font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
          Servicios que<br><span class="text-[#C8005A] drop-shadow-[0_0_20px_rgba(200,0,90,0.5)]">impulsan tu empresa</span>
        </h2>
      </div>
      <button 
        on:click={() => window.dispatchEvent(new CustomEvent('open-chatbot'))}
        class="btn-outline mt-6 md:mt-0"
      >
        Solicitar Cotización
      </button>
    </div>
    
    <!-- Services Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {#each services as service, i}
        <div 
          role="region"
          aria-label="{service.title}"
          class="service-card group relative overflow-hidden rounded-xl bg-[#0a0812] border border-[#C8005A]/20 p-8 transition-all duration-500 hover:border-[#C8005A] hover:bg-[#C8005A]/5 hover:-translate-y-3 hover:shadow-[0_20px_50px_-15px_rgba(200,0,90,0.4)] opacity-0 {visible ? 'animate-fade-up' : ''}"
          style="animation-delay: {i * 100}ms"
          on:mouseenter={() => hoveredIndex = i}
          on:mouseleave={() => hoveredIndex = -1}
        >
          <!-- Animated background glow -->
          <div 
            class="absolute inset-0 bg-gradient-to-br from-[#C8005A]/20 to-transparent opacity-0 transition-opacity duration-500"
            class:opacity-100={hoveredIndex === i}
          ></div>
          
          <div class="relative z-10">
            <div class="font-mono-tech text-xs tracking-[0.17em] text-[#C8005A]/60 mb-6">{service.num}</div>
            
            <!-- Icon -->
            <div class="w-12 h-12 mb-5 text-[#C8005A] transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:text-[#FF1A7B]">
              {#if service.icon === 'web'}
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="4" y="8" width="40" height="32" rx="3"/>
                  <polyline points="14,18 8,24 14,30" stroke-linecap="round"/>
                  <polyline points="34,18 40,24 34,30" stroke-linecap="round"/>
                  <line x1="28" y1="14" x2="20" y2="34" stroke="#FF1A7B" stroke-linecap="round"/>
                </svg>
              {:else if service.icon === 'mobile'}
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="12" y="4" width="24" height="40" rx="4"/>
                  <line x1="20" y1="38" x2="28" y2="38" stroke-width="2" stroke-linecap="round"/>
                  <rect x="17" y="12" width="14" height="18" rx="1" stroke="#FF1A7B"/>
                </svg>
              {:else if service.icon === 'design'}
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="4" y="4" width="20" height="20" rx="2"/>
                  <rect x="28" y="4" width="16" height="16" rx="2"/>
                  <rect x="28" y="24" width="16" height="20" rx="2" stroke="#FF1A7B"/>
                  <rect x="4" y="28" width="20" height="16" rx="2"/>
                </svg>
              {:else if service.icon === 'automation'}
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
                  <circle cx="24" cy="24" r="8"/>
                  <circle cx="24" cy="24" r="3" fill="currentColor"/>
                  <line x1="24" y1="4" x2="24" y2="14" stroke-linecap="round"/>
                  <line x1="24" y1="34" x2="24" y2="44" stroke-linecap="round"/>
                  <line x1="4" y1="24" x2="14" y2="24" stroke-linecap="round"/>
                  <line x1="34" y1="24" x2="44" y2="24" stroke-linecap="round"/>
                </svg>
              {:else if service.icon === 'cloud'}
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="8" y="8" width="32" height="12" rx="2"/>
                  <rect x="8" y="24" width="32" height="12" rx="2"/>
                  <circle cx="36" cy="14" r="2" fill="#FF1A7B"/>
                  <circle cx="36" cy="30" r="2" fill="currentColor"/>
                  <line x1="16" y1="40" x2="32" y2="40" stroke-linecap="round"/>
                  <line x1="24" y1="36" x2="24" y2="40" stroke-linecap="round"/>
                </svg>
              {:else}
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M6 8h4l4 20h20l4-14H14" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="22" cy="40" r="3" stroke="#FF1A7B"/>
                  <circle cx="34" cy="40" r="3" stroke="#FF1A7B"/>
                </svg>
              {/if}
            </div>
            
            <h3 class="font-orbitron text-lg font-bold tracking-wide mb-3 text-white group-hover:text-[#FF1A7B] transition-colors duration-300">
              {service.title}
            </h3>
            <p class="text-sm leading-relaxed text-gray-400 font-light group-hover:text-gray-300 transition-colors">{service.description}</p>
            
            <!-- Arrow -->
            <svg class="absolute bottom-8 right-8 w-6 h-6 text-[#C8005A] transform translate-x-4 translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M4 10h12M12 6l4 4-4 4" stroke-linecap="round"/>
            </svg>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<div class="max-w-7xl mx-auto px-6 lg:px-14">
  <div class="h-px bg-gradient-to-r from-transparent via-[#C8005A]/30 to-transparent"></div>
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
