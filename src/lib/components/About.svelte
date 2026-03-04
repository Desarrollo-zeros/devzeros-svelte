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

<section bind:this={section} id="nosotros" class="py-24 px-6 lg:px-14 relative overflow-hidden">
  <div class="absolute inset-0 bg-gradient-to-b from-transparent via-dev-primary/[0.02] to-transparent pointer-events-none"></div>
  
  <div class="max-w-7xl mx-auto relative">
    <div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
      <!-- Content -->
      <div class="opacity-0 {visible ? 'animate-fade-up' : ''}">
        <div class="section-tag">// Quiénes Somos</div>
        <h2 class="font-orbitron font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
          No solo somos<br>desarrolladores<br><span class="text-dev-primary">de software.</span>
        </h2>
        <div class="space-y-4 text-dev-muted leading-relaxed font-light">
          <p>
            Fundada en 2024 por <strong>Carlos</strong> en Valledupar, César, <strong class="text-white font-semibold">DevZeros</strong> nació con una misión clara: demostrar que desde Colombia se puede exportar ingeniería de software de élite. Somos <strong class="text-white font-semibold">creadores de posibilidades</strong>.
          </p>
          <p>
            Como agencia boutique, no somos una fábrica de código genérico. Nos involucramos profundamente en la lógica de negocio de cada cliente. Hoy, empresas de todos los sectores económicos, desde el 
            <strong class="text-white font-semibold">ICBF</strong> hasta la 
            <strong class="text-white font-semibold">Federación Colombiana de Cafeteros</strong>, 
            operan infraestructura crítica construida por nuestro equipo.
          </p>
          <p>
            Construimos a medida, aceleramos desarrollo con IA real y entregamos plataformas que escalan.
          </p>
        </div>
        <a href="mailto:admin@devzeros.com" class="btn-primary inline-block mt-8">Trabajar con Nosotros</a>
      </div>
      
      <!-- Visual -->
      <div class="opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 200ms">
        <svg viewBox="0 0 460 460" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-md mx-auto">
          <defs>
            <radialGradient id="ag" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#C8005A" stop-opacity="0.16"/>
              <stop offset="100%" stop-color="#C8005A" stop-opacity="0"/>
            </radialGradient>
          </defs>
          
          <circle cx="230" cy="230" r="180" fill="url(#ag)"/>
          <circle cx="230" cy="230" r="162" fill="none" stroke="rgba(200,0,90,0.12)" stroke-width="1"/>
          <circle cx="230" cy="230" r="124" fill="none" stroke="rgba(200,0,90,0.16)" stroke-width="1"/>
          <circle cx="230" cy="230" r="86" fill="none" stroke="rgba(200,0,90,0.2)" stroke-width="1"/>
          <circle cx="230" cy="230" r="48" fill="none" stroke="rgba(200,0,90,0.25)" stroke-width="1"/>
          
          <g stroke="rgba(200,0,90,0.1)" stroke-width="1">
            <line x1="230" y1="68" x2="230" y2="392"/>
            <line x1="68" y1="230" x2="392" y2="230"/>
            <line x1="116" y1="116" x2="344" y2="344"/>
            <line x1="344" y1="116" x2="116" y2="344"/>
          </g>
          
          <circle cx="230" cy="230" r="9" fill="#C8005A" opacity="0.88">
            <animate attributeName="r" values="9;14;9" dur="2.2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.88;0.38;0.88" dur="2.2s" repeatCount="indefinite"/>
          </circle>
          
          <g fill="#C8005A">
            <circle cx="230" cy="68" r="4" opacity="0.6">
              <animate attributeName="opacity" values="0.6;0.12;0.6" dur="3s" repeatCount="indefinite"/>
            </circle>
            <circle cx="392" cy="230" r="4" opacity="0.48">
              <animate attributeName="opacity" values="0.48;0.12;0.48" dur="4s" repeatCount="indefinite" begin="-1s"/>
            </circle>
            <circle cx="230" cy="392" r="4" opacity="0.6">
              <animate attributeName="opacity" values="0.6;0.12;0.6" dur="3.5s" repeatCount="indefinite" begin="-0.5s"/>
            </circle>
            <circle cx="68" cy="230" r="4" opacity="0.48">
              <animate attributeName="opacity" values="0.48;0.12;0.48" dur="4.5s" repeatCount="indefinite" begin="-2s"/>
            </circle>
          </g>
          
          <g stroke="#C8005A" stroke-width="1.5" fill="none" opacity="0.5">
            <polyline points="22,22 22,50 50,50"/>
            <polyline points="438,22 438,50 410,50"/>
            <polyline points="22,438 22,410 50,410"/>
            <polyline points="438,438 438,410 410,410"/>
          </g>
          
          <text x="230" y="224" text-anchor="middle" font-family="Orbitron, sans-serif" font-size="25" font-weight="900" fill="#C8005A">DEV</text>
          <text x="230" y="252" text-anchor="middle" font-family="Orbitron, sans-serif" font-size="25" font-weight="900" fill="white">ZEROS</text>
        </svg>
      </div>
    </div>
  </div>
</section>

<div class="max-w-7xl mx-auto px-6 lg:px-14">
  <div class="h-px bg-gradient-to-r from-transparent via-dev-primary/30 to-transparent"></div>
</div>
