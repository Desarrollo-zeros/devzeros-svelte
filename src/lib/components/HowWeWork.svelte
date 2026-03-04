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

  const steps = [
    { num: '01', title: 'Descubrimiento', desc: 'Nos cuentas tu reto. Analizamos tu lógica de negocio y definimos el alcance real sin compromisos preliminares.' },
    { num: '02', title: 'Arquitectura & Propuesta', desc: 'Diseñamos la estructura técnica, stack recomendado y te entregamos un roadmap detallado con inversión exacta.' },
    { num: '03', title: 'Desarrollo Ágil', desc: 'Construimos en sprints quincenales. Tienes visibilidad total del código, demos funcionales y progreso en tiempo real.' },
    { num: '04', title: 'Lanzamiento & Soporte', desc: 'Desplegamos en infraestructura cloud robusta, garantizamos monitoreo 24/7 y te acompañamos en el crecimiento.' }
  ];

  const packages = [
    {
      name: 'Web & Presencia',
      price: 'Desde $3M COP',
      features: ['Diseño UX/UI a medida', 'Optimización SEO técnico', 'CMS / Autogestionable', 'Integración Analytics']
    },
    {
      name: 'Plataformas & SaaS',
      price: 'Desde $8M COP',
      features: ['Arquitectura Frontend/Backend', 'Bases de datos escalables', 'Paneles administrativos', 'Despliegue en AWS/GCP']
    },
    {
      name: 'Apps & Sistemas IA',
      price: 'Desde $15M COP',
      features: ['Aplicaciones iOS/Android', 'Integración Agentes LLM', 'Automatización de procesos', 'Infraestructura de alta disponibilidad']
    }
  ];
</script>

<section bind:this={section} id="como-trabajamos" class="py-24 px-6 lg:px-14 relative bg-[#06040a] border-y border-[#C8005A]/10">
  <!-- Bg Light -->
  <div class="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#C8005A]/5 rounded-full blur-[120px] pointer-events-none"></div>

  <div class="max-w-7xl mx-auto relative z-10">
    <div class="text-center mb-16 opacity-0 {visible ? 'animate-fade-up' : ''}">
      <div class="section-tag justify-center">
        <span class="w-5 h-px bg-[#C8005A]"></span>
        ¿Cómo Trabajamos?
      </div>
      <h2 class="font-orbitron font-bold text-3xl md:text-5xl leading-tight">
        Claridad técnica.<br>Cero <span class="text-[#C8005A]">incertidumbre.</span>
      </h2>
      <p class="text-gray-400 mt-4 max-w-xl mx-auto font-light leading-relaxed">
        Nuestro proceso de ingeniería está diseñado para eliminar sorpresas. Sabes exactamente qué construimos, cuándo se entrega y cuánto inviertes.
      </p>
    </div>

    <!-- Timeline Grid -->
    <div class="grid md:grid-cols-4 gap-8 mb-24 relative">
      <div class="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-px bg-gradient-to-r from-[#C8005A]/10 via-[#C8005A]/50 to-[#C8005A]/10"></div>
      
      {#each steps as step, i}
        <div class="relative opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: {100 + i * 150}ms">
          <div class="w-14 h-14 rounded-full bg-[#0a0812] border border-[#C8005A]/40 flex items-center justify-center font-orbitron font-black text-lg text-[#FF1A7B] mb-6 relative z-10 mx-auto md:mx-0 shadow-[0_0_15px_rgba(200,0,90,0.2)]">
            {step.num}
          </div>
          <div class="text-center md:text-left">
            <h3 class="font-bold text-white text-lg mb-2">{step.title}</h3>
            <p class="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
          </div>
        </div>
      {/each}
    </div>

    <!-- Investment Ranges -->
    <div class="text-center mb-10 opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 500ms">
      <h3 class="font-orbitron font-bold text-2xl md:text-3xl">Rangos de Inversión Orientativos</h3>
      <p class="text-gray-400 text-sm mt-2">Valores base de referencia para proyectos 100% a medida</p>
    </div>

    <div class="grid md:grid-cols-3 gap-6 opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 600ms">
      {#each packages as pkg, j}
        <div class="bg-[#0b0914] border border-white/5 p-8 rounded-xl hover:border-[#C8005A]/30 transition-colors group relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-b from-[#C8005A]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div class="relative z-10">
            <h4 class="text-white font-bold text-lg">{pkg.name}</h4>
            <div class="font-orbitron text-2xl text-[#C8005A] font-black mt-2 mb-6">{pkg.price}</div>
            <ul class="space-y-3">
              {#each pkg.features as f}
                <li class="flex items-start gap-3 text-sm text-gray-300">
                  <svg class="w-4 h-4 text-[#C8005A] mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              {/each}
            </ul>
          </div>
        </div>
      {/each}
    </div>

    <!-- CTA Secundario sugerido por el reporte -->
    <div class="mt-16 text-center opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 800ms">
      <div class="flex flex-wrap justify-center gap-4">
        <button 
          on:click={() => window.dispatchEvent(new CustomEvent('open-chatbot'))}
          class="btn-primary"
        >
          Solicitar Cotización Exacta
        </button>
        <a href="#clientes" class="btn-outline">Ver Ejemplos de Resultados</a>
      </div>
    </div>

  </div>
</section>

<style>
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  :global(.animate-fade-up) {
    animation: fadeInUp 0.6s ease forwards;
  }
</style>
