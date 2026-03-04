<script>
  import { onMount } from 'svelte';
  
  // hasWhiteBg: logo image has a white/light background that needs a pill container
  const clients = [
    { name: 'EvolutionSC', sub: 'S.A.S',       logo: '/images/logo-empresas/logoEvolution.png',          hasWhiteBg: false },
    { name: 'DERCO',                             logo: '/images/logo-empresas/Derco-Colombia.png',         hasWhiteBg: false },
    { name: 'GPI',         sub: 'Constructora', logo: '/images/logo-empresas/gpi_constructores_logo.jpg', hasWhiteBg: true  },
    { name: 'Fedecafé',                          logo: '/images/logo-empresas/Logo-fncc.png',              hasWhiteBg: true  },
    { name: 'MICAV',       sub: 'ICBF',         logo: '/images/logo-empresas/micav.jpg',                  hasWhiteBg: true  },
    { name: 'Bienestar',   sub: 'App ICBF',     logo: '/images/logo-empresas/bienestar-app-icbf.png',     hasWhiteBg: false },
    { name: 'SUIN ICBF',                         logo: '/images/logo-empresas/sui-snbf-icons_32.png',      hasWhiteBg: false },
    { name: 'Mocion',                            logo: '/images/logo-empresas/mocion_logo.jpg',            hasWhiteBg: false },
    { name: 'Turismo',     sub: 'Pacífico',     logo: '/images/logo-empresas/turismo-pacifico.jpeg',      hasWhiteBg: true  },
    { name: 'AFFI',                              logo: '/images/logo-empresas/affi.jpg',                   hasWhiteBg: true  },
    { name: 'Alcielo',     sub: 'Constructora', logo: '/images/logo-empresas/alcielo.jpg',                hasWhiteBg: true  },
    { name: 'Simbio',      sub: 'Systemas',     logo: '/images/logo-empresas/symbiosistemas.jpg',         hasWhiteBg: true  },
    { name: 'Mentor 360',                        logo: '/images/logo-empresas/mentor360.png',              hasWhiteBg: true  },
  ];
  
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

<section bind:this={section} id="clientes" class="py-20 px-6 lg:px-14">
  <div class="max-w-7xl mx-auto">
    <!-- Header -->
    <div class="text-center mb-14 opacity-0 {visible ? 'animate-fade-up' : ''}">
      <div class="section-tag justify-center">
        <span class="w-5 h-px bg-[#C8005A]"></span>
        Empresas Aliadas
      </div>
      <h2 class="font-orbitron font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
        Empresas a las que<br>hemos dado <span class="text-[#C8005A]">soluciones</span>
      </h2>
      <p class="text-gray-400 mt-4 max-w-lg mx-auto font-light">
        Desde gobierno hasta construcción, café, turismo y tecnología a nivel nacional.
      </p>
    </div>
    
    <!-- Clients Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {#each clients as client, i}
        <div 
          class="client-card bg-[#0a0812] border border-[#C8005A]/20 p-4 flex flex-col items-center justify-center text-center rounded-lg transition-all duration-300 hover:border-[#C8005A] hover:bg-[#C8005A]/10 hover:scale-105 hover:shadow-[0_0_30px_rgba(200,0,90,0.2)] cursor-pointer opacity-0 {visible ? 'animate-fade-up' : ''}"
          style="animation-delay: {i * 50}ms"
        >
          <!-- Logo container: white pill for logos with light bg, transparent for dark/transparent logos -->
          <div class="logo-wrapper logo-pill">
            <img
              src={client.logo}
              alt={client.name}
              width="120"
              height="60"
              class="client-logo"
              loading="lazy"
            />
          </div>
          <span class="mt-2 font-orbitron text-[0.625rem] tracking-wider uppercase text-[#C8005A] leading-tight">
            {client.name}{#if client.sub}<br><span class="text-[0.5625rem] text-gray-500">{client.sub}</span>{/if}
          </span>
        </div>
      {/each}
      <div
        class="client-card bg-[#C8005A]/10 border border-[#C8005A]/40 p-6 flex items-center justify-center text-center rounded-lg text-[#FF1A7B] opacity-0 {visible ? 'animate-fade-up' : ''}"
        style="animation-delay: 650ms"
      >
        <span class="font-orbitron text-sm tracking-wider uppercase leading-relaxed font-bold">
          +Más<br>Clientes
        </span>
      </div>
    </div>
  </div>

  <!-- Casos de Éxito / Testimonials -->
  <div class="max-w-7xl mx-auto mt-32">
    <div class="text-center mb-14 opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 300ms">
      <div class="section-tag justify-center">
        <span class="w-5 h-px bg-[#C8005A]"></span>
        Casos de Éxito
      </div>
      <h3 class="font-orbitron font-bold text-2xl md:text-3xl lg:text-4xl leading-tight">
        Resultados <span class="text-[#C8005A]">Medibles</span>
      </h3>
    </div>

    <!-- Carousel Container -->
    <div class="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 pt-4 custom-scrollbar lg:-mx-6 lg:px-6">
      
      <!-- Caso 1: ICBF -->
      <div class="min-w-[300px] md:min-w-[350px] shrink-0 snap-start bg-[#0b0914] border border-[#C8005A]/15 rounded-xl p-8 hover:border-[#C8005A]/40 transition-colors opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 400ms">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0 overflow-hidden">
             <img src="/images/logo-empresas/micav.jpg" alt="ICBF" width="48" height="48" loading="lazy" class="w-full h-full object-cover">
          </div>
          <div>
            <h4 class="font-bold text-white text-lg">ICBF</h4>
            <span class="text-xs tracking-wider text-[#C8005A] font-mono-tech uppercase">Sector Público</span>
          </div>
        </div>
        <p class="text-gray-300 text-sm leading-relaxed mb-6">
          "DevZeros transformó por completo nuestro proceso de gestión. Pasamos de manejar cientos de archivos manuales a un sistema centralizado y automatizado."
        </p>
        <div class="pt-6 border-t border-white/5">
          <div class="font-orbitron text-3xl font-black text-white mb-1">-40%</div>
          <p class="text-xs text-gray-500 font-mono-tech uppercase">Tiempo de gestión documental</p>
        </div>
      </div>

      <!-- Caso 2: DERCO -->
      <div class="min-w-[300px] md:min-w-[350px] shrink-0 snap-start bg-[#0b0914] border border-[#C8005A]/15 rounded-xl p-8 hover:border-[#C8005A]/40 transition-colors opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 500ms">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0 overflow-hidden">
             <img src="/images/logo-empresas/Derco-Colombia.png" alt="Derco Colombia" width="48" height="48" loading="lazy" class="w-full h-full object-contain p-1">
          </div>
          <div>
            <h4 class="font-bold text-white text-lg">DERCO</h4>
            <span class="text-xs tracking-wider text-[#C8005A] font-mono-tech uppercase">Automotriz</span>
          </div>
        </div>
        <p class="text-gray-300 text-sm leading-relaxed mb-6">
          "La plataforma desarrollada a medida escaló nuestras operaciones de venta. El equipo técnico entendió perfectamente nuestra lógica de negocio."
        </p>
        <div class="pt-6 border-t border-white/5">
          <div class="font-orbitron text-3xl font-black text-white mb-1">+2.5x</div>
          <p class="text-xs text-gray-500 font-mono-tech uppercase">Capacidad de procesamiento</p>
        </div>
      </div>

      <!-- Caso 3: GPI Constructora -->
      <div class="min-w-[300px] md:min-w-[350px] shrink-0 snap-start bg-[#0b0914] border border-[#C8005A]/15 rounded-xl p-8 hover:border-[#C8005A]/40 transition-colors opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 600ms">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0 overflow-hidden">
             <img src="/images/logo-empresas/gpi_constructores_logo.jpg" alt="GPI Constructores" width="48" height="48" loading="lazy" class="w-full h-full object-cover">
          </div>
          <div>
            <h4 class="font-bold text-white text-lg">GPI Constructora</h4>
            <span class="text-xs tracking-wider text-[#C8005A] font-mono-tech uppercase">Construcción</span>
          </div>
        </div>
        <p class="text-gray-300 text-sm leading-relaxed mb-6">
          "Increíble nivel técnico. Nos construyeron un sistema core que hoy es el pilar de la gestión de nuestros proyectos a nivel nacional."
        </p>
        <div class="pt-6 border-t border-white/5">
          <div class="font-orbitron text-3xl font-black text-white mb-1">100%</div>
          <p class="text-xs text-gray-500 font-mono-tech uppercase">Trazabilidad operativa</p>
        </div>
      </div>

      <!-- Caso 4: Turismo Pacífico -->
      <div class="min-w-[300px] md:min-w-[350px] shrink-0 snap-start bg-[#0b0914] border border-[#C8005A]/15 rounded-xl p-8 hover:border-[#C8005A]/40 transition-colors opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 700ms">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0 overflow-hidden">
             <img src="/images/logo-empresas/turismo-pacifico.jpeg" alt="Turismo Pacífico" width="48" height="48" loading="lazy" class="w-full h-full object-cover p-1">
          </div>
          <div>
            <h4 class="font-bold text-white text-lg">Turismo Pacífico</h4>
            <span class="text-xs tracking-wider text-[#C8005A] font-mono-tech uppercase">Turismo & Ocio</span>
          </div>
        </div>
        <p class="text-gray-300 text-sm leading-relaxed mb-6">
          "La implementación de nuestro e-commerce y motor de reservas aumentó dramáticamente las conversiones y simplificó nuestras operaciones turísticas."
        </p>
        <div class="pt-6 border-t border-white/5">
          <div class="font-orbitron text-3xl font-black text-white mb-1">+35%</div>
          <p class="text-xs text-gray-500 font-mono-tech uppercase">Incremento en Conversiones</p>
        </div>
      </div>

      <!-- Caso 5: Mentor 360 -->
      <div class="min-w-[300px] md:min-w-[350px] shrink-0 snap-start bg-[#0b0914] border border-[#C8005A]/15 rounded-xl p-8 hover:border-[#C8005A]/40 transition-colors opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 800ms">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0 overflow-hidden">
             <img src="/images/logo-empresas/mentor360.png" alt="Mentor 360" width="48" height="48" loading="lazy" class="w-full h-full object-contain p-1">
          </div>
          <div>
            <h4 class="font-bold text-white text-lg">Mentor 360</h4>
            <span class="text-xs tracking-wider text-[#C8005A] font-mono-tech uppercase">Startup EdTech</span>
          </div>
        </div>
        <p class="text-gray-300 text-sm leading-relaxed mb-6">
          "El desarrollo de la App Móvil con IA integrada fue impecable y ejecutado en tiempos récord. Cuentan con talento de clase mundial."
        </p>
        <div class="pt-6 border-t border-white/5">
          <div class="font-orbitron text-3xl font-black text-white mb-1">50K+</div>
          <p class="text-xs text-gray-500 font-mono-tech uppercase">Usuarios Activos Mensuales</p>
        </div>
      </div>
      
    </div>
  </div>
</section>

<div class="max-w-7xl mx-auto px-6 lg:px-14 mt-10">
  <div class="h-px bg-gradient-to-r from-transparent via-[#C8005A]/30 to-transparent"></div>
</div>

<style>
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  :global(.animate-fade-up) {
    animation: fadeInUp 0.5s ease forwards;
  }

  .client-card {
    min-height: 130px;
  }

  /* ── Logo container ──────────────────────────── */
  .logo-wrapper {
    width: 100%;
    height: 68px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: 8px;
    transition: background 0.3s ease;
  }

  /* 
   * White border pill: crisp white outline around logos so they stand out
   * without covering the dark card background — black logo elements stay visible.
   */
  .logo-pill {
    background: rgba(255, 255, 255, 0.08);
    border: 1.5px solid rgba(255, 255, 255, 0.75);
    padding: 6px 10px;
  }

  .client-card:hover .logo-pill {
    border-color: rgba(255, 255, 255, 0.95);
    box-shadow: 0 0 10px rgba(200, 0, 90, 0.2);
    background: rgba(255, 255, 255, 0.12);
  }

  /* ── Logo image ──────────────────────────────── */
  .client-logo {
    max-width: 100%;
    max-height: 56px;
    width: auto;
    height: auto;
    object-fit: contain;
    transition: filter 0.3s ease, transform 0.3s ease;
    /* Prevent browser from blurring small/upscaled images */
    image-rendering: -webkit-optimize-contrast;
    image-rendering: crisp-edges;
    image-rendering: auto; /* modern browsers prefer this last */
  }

  .client-card:hover .client-logo {
    filter: drop-shadow(0 0 6px rgba(200, 0, 90, 0.45));
    transform: scale(1.04);
  }
  
  /* Scrollbar styles for carousel */
  .custom-scrollbar::-webkit-scrollbar {
    height: 8px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.02);
    border-radius: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(200, 0, 90, 0.3);
    border-radius: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(200, 0, 90, 0.6);
  }
</style>
