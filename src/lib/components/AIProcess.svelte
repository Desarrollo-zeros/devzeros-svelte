<script>
  import { onMount } from 'svelte';
  
  let section;
  let visible = false;
  let showDemo = false;
  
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

<section bind:this={section} id="ia-proceso" class="py-24 px-6 lg:px-14 relative overflow-hidden">
  <div class="absolute inset-0 bg-gradient-to-br from-dev-primary/[0.05] via-transparent to-dev-primary/[0.03] pointer-events-none"></div>
  
  <div class="max-w-6xl mx-auto relative">
    <!-- Header -->
    <div class="text-center mb-16 opacity-0 {visible ? 'animate-fade-up' : ''}">
      <div class="section-tag justify-center">
        <span class="w-5 h-px bg-dev-primary"></span>
        Innovación con Inteligencia Artificial
        <span class="w-5 h-px bg-dev-primary"></span>
      </div>
      <h2 class="font-orbitron font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
        De la Idea al Producto.<br><span class="text-dev-primary">Zero Fricción. Full Autonomía.</span>
      </h2>
      <p class="text-dev-muted max-w-xl mx-auto leading-relaxed font-light">
        Nuestro equipo de agentes IA trabaja en sincronía para entregar software de calidad. 
        Tú solo provees la idea y apruebas el resultado.
      </p>
    </div>
    
    <!-- Process Cards -->
    <div class="grid md:grid-cols-3 gap-6 opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 200ms">
      <!-- Input -->
      <div class="glass-panel p-6 rounded-xl border-dev-primary/20 hover:border-dev-primary/40 transition-all duration-300 hover:-translate-y-1">
        <div class="w-12 h-12 rounded-full bg-dev-primary/20 flex items-center justify-center mb-4">
          <span class="text-2xl">💡</span>
        </div>
        <h3 class="font-orbitron text-sm font-bold text-dev-primary mb-2">HUMAN INPUT</h3>
        <p class="text-sm text-dev-muted font-light">Idea & Aprobación</p>
        <div class="mt-4 p-3 bg-dev-primary/10 rounded-lg">
          <p class="text-xs text-dev-muted">El cliente define el problema y los objetivos del proyecto</p>
        </div>
      </div>
      
      <!-- Process -->
      <div class="glass-panel p-6 rounded-xl border-dev-primary/30 hover:border-dev-primary/50 transition-all duration-300 hover:-translate-y-1 relative">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-dev-primary text-white text-xs font-mono-tech rounded-full">
          AUTONOMOUS
        </div>
        <div class="w-12 h-12 rounded-full bg-dev-primary/20 flex items-center justify-center mb-4 mx-auto">
          <svg class="w-6 h-6 text-dev-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" rx="1"/>
            <rect x="14" y="3" width="7" height="7" rx="1"/>
            <rect x="3" y="14" width="7" height="7" rx="1"/>
            <rect x="14" y="14" width="7" height="7" rx="1"/>
          </svg>
        </div>
        <h3 class="font-orbitron text-sm font-bold text-dev-primary mb-2 text-center">AI DEVELOPMENT</h3>
        <div class="space-y-2 mt-4">
          <div class="flex items-center gap-2 text-xs text-dev-muted">
            <span class="w-2 h-2 bg-dev-primary rounded-full"></span>
            PMO AI - Gestión de proyecto
          </div>
          <div class="flex items-center gap-2 text-xs text-dev-muted">
            <span class="w-2 h-2 bg-dev-primary rounded-full"></span>
            DEV AGENT - Desarrollo
          </div>
          <div class="flex items-center gap-2 text-xs text-dev-muted">
            <span class="w-2 h-2 bg-dev-primary rounded-full"></span>
            QA BOT - Testing
          </div>
          <div class="flex items-center gap-2 text-xs text-dev-muted">
            <span class="w-2 h-2 bg-dev-primary rounded-full"></span>
            ARCHITECT - Diseño
          </div>
        </div>
      </div>
      
      <!-- Output -->
      <div class="glass-panel p-6 rounded-xl border-dev-primary/20 hover:border-dev-primary/40 transition-all duration-300 hover:-translate-y-1">
        <div class="w-12 h-12 rounded-full bg-dev-primary/20 flex items-center justify-center mb-4">
          <span class="text-2xl">📱</span>
        </div>
        <h3 class="font-orbitron text-sm font-bold text-dev-primary mb-2">PRODUCT OUTPUT</h3>
        <p class="text-sm text-dev-muted font-light">Entrega Autónoma</p>
        <div class="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
          <p class="text-xs text-green-400">✓ Software desplegado y listo para producción</p>
        </div>
      </div>
    </div>
    
    <!-- Progress Bar -->
    <div class="mt-12 opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 400ms">
      <div class="glass-panel p-4 rounded-lg">
        <div class="flex items-center justify-between text-xs font-mono-tech mb-2">
          <span class="text-dev-primary">INCEPTION</span>
          <span class="text-dev-muted">AI DEVELOPMENT</span>
          <span class="text-yellow-400">REVIEW</span>
        </div>
        <div class="h-2 bg-dev-primary/10 rounded-full overflow-hidden">
          <div class="h-full w-2/3 bg-gradient-to-r from-dev-primary to-dev-light rounded-full relative">
            <div class="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- AI Stack & Trust (New Block) -->
    <div class="mt-16 text-center opacity-0 {visible ? 'animate-fade-up' : ''}" style="animation-delay: 500ms">
      <p class="text-xs font-mono-tech tracking-widest text-gray-500 uppercase mb-6">Motores de Inteligencia Artificial que utilizamos</p>
      <div class="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
        <div class="flex items-center gap-2">
          <span class="text-xl font-bold font-orbitron text-white">Claude 4.6 Opus</span>
          <span class="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-400">Anthropic</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xl font-bold font-orbitron text-white">Gemini 3.1 Pro</span>
          <span class="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-400">Google</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xl font-bold font-orbitron text-white">GLM 5</span>
          <span class="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-400">Zhipu AI</span>
        </div>
      </div>

      <div class="mt-12 inline-flex flex-col items-center w-full">
        {#if !showDemo}
          <!-- Demo Trigger CTA -->
          <button 
            on:click={() => showDemo = true} 
            class="flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-[#C8005A]/10 border border-white/10 hover:border-[#C8005A]/50 rounded-full transition-all group"
          >
            <div class="w-8 h-8 rounded-full bg-[#C8005A] flex items-center justify-center pl-0.5 group-hover:scale-110 transition-transform">
               <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <span class="font-mono-tech text-sm text-gray-300 group-hover:text-white transition-colors">Ver Demo del Proceso IA</span>
          </button>
          <span class="text-[10px] text-gray-500 mt-3 font-light">Mira cómo nuestros Agentes construyen software en tiempo real.</span>
        {:else}
          <!-- Animated SVG AI Demo - GitHub Actions Style -->
          <div class="w-full max-w-4xl mx-auto bg-[#0d1117] border border-[#30363d] rounded-xl overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-fade-in mt-4 font-sans">
            <!-- Header fake -->
            <div class="bg-[#161b22] border-b border-[#30363d] px-4 py-3 flex items-center justify-between">
              <div class="flex items-center gap-3">
                <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 16 16"><path d="M7.429 1.525a6.593 6.593 0 011.142 0c5.315.53 7.01 2.508 7.01 5.385v5.396c0 .753-.223 1.489-.646 2.084a.75.75 0 01-1.218-.868 4.093 4.093 0 00.364-1.216V6.91c0-2.126-1.39-3.626-5.83-4.072v3.412a.75.75 0 01-1.28.53L3.48 3.29a.75.75 0 010-1.06L7.472.18A.75.75 0 018.75.71v3.412a5.086 5.086 0 01-1.321-.497v-2.1z M3.22 9.45c0-.753.223-1.489.646-2.084a.75.75 0 011.218.868 4.093 4.093 0 00-.364 1.216v5.396c0 2.126 1.39 3.626 5.83 4.072v-3.412a.75.75 0 011.28-.53l3.492 3.492a.75.75 0 010 1.06l-3.992 3.992a.75.75 0 01-1.28-.53v-3.412c-5.315-.53-7.01-2.508-7.01-5.385V9.45z"></path></svg>
                <span class="text-sm font-semibold text-[#c9d1d9]">AI-Driven Release <span class="text-gray-500 font-normal">#1024</span></span>
              </div>
              <button on:click={() => showDemo = false} class="text-gray-500 hover:text-white transition-colors" aria-label="Cerrar demo">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            
            <div class="aspect-video w-full relative p-6 bg-[#0d1117] overflow-hidden">
              <svg viewBox="0 0 800 400" class="w-full h-full">
                <!-- Lines / Connectors -->
                <path d="M 120 200 L 250 120" stroke="#30363d" stroke-width="2" fill="none" />
                <path d="M 120 200 L 250 280" stroke="#30363d" stroke-width="2" fill="none" />
                <path d="M 450 120 L 580 200" stroke="#30363d" stroke-width="2" fill="none" />
                <path d="M 450 280 L 580 200" stroke="#30363d" stroke-width="2" fill="none" />

                <!-- Glow effects -->
                <defs>
                  <filter id="glow-green" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="glow-purple" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <!-- Active connector animations -->
                <path d="M 120 200 L 250 120" stroke="#58a6ff" stroke-width="2" fill="none" filter="url(#glow-blue)" stroke-dasharray="1000" stroke-dashoffset="1000">
                  <animate attributeName="stroke-dashoffset" values="1000;0" dur="2s" fill="freeze" />
                </path>
                <path d="M 120 200 L 250 280" stroke="#bf87ff" stroke-width="2" fill="none" filter="url(#glow-purple)" stroke-dasharray="1000" stroke-dashoffset="1000">
                  <animate attributeName="stroke-dashoffset" values="1000;0" dur="2s" fill="freeze" />
                </path>
                <path d="M 450 120 L 580 200" stroke="#238636" stroke-width="2" fill="none" filter="url(#glow-green)" stroke-dasharray="1000" stroke-dashoffset="1000">
                  <animate attributeName="stroke-dashoffset" values="1000;0" dur="2s" begin="2s" fill="freeze" />
                </path>
                <path d="M 450 280 L 580 200" stroke="#238636" stroke-width="2" fill="none" filter="url(#glow-green)" stroke-dasharray="1000" stroke-dashoffset="1000">
                  <animate attributeName="stroke-dashoffset" values="1000;0" dur="2s" begin="2s" fill="freeze" />
                </path>

                <!-- Nodes -->
                
                <!-- 1. Trigger / PMO -->
                <g transform="translate(20, 175)">
                  <!-- Card bg -->
                  <rect width="200" height="50" rx="6" fill="#161b22" stroke="#30363d" stroke-width="1" />
                  <!-- Left indicator -->
                  <rect width="4" height="50" rx="2" fill="#89929b" />
                  
                  <text x="20" y="20" fill="#c9d1d9" font-size="12" font-weight="bold">Requirements.md</text>
                  <text x="20" y="38" fill="#8b949e" font-size="10">Gathered by PMO Agent</text>
                  
                  <!-- Check icon -->
                  <circle cx="180" cy="25" r="8" fill="#238636" />
                  <path d="M177 25 l2 2 l4-4" stroke="#fff" stroke-width="1.5" fill="none"/>
                </g>

                <!-- 2. Claude Frontend Job -->
                <g transform="translate(250, 95)">
                  <rect width="200" height="50" rx="6" fill="#161b22" stroke="#30363d" stroke-width="1" />
                  <rect width="4" height="50" rx="2" fill="#58a6ff" />
                  
                  <!-- Loading Spinners -->
                  <circle cx="180" cy="25" r="8" fill="none" stroke="#58a6ff" stroke-width="2" stroke-dasharray="12 12" filter="url(#glow-blue)">
                    <animateTransform attributeName="transform" type="rotate" from="0 180 25" to="360 180 25" dur="1s" repeatCount="indefinite" />
                  </circle>
                  
                  <!-- Icon -->
                  <text x="20" y="20" font-size="14">💻</text>
                  <text x="45" y="20" fill="#c9d1d9" font-size="12" font-weight="bold">Claude 4.6 (Frontend)</text>
                  <text x="20" y="38" fill="#58a6ff" font-size="10" font-family="monospace">
                    <tspan x="20" dy="0">&gt; Generating React components</tspan>
                    <animate attributeName="opacity" values="0.4;1;0.4" dur="1s" repeatCount="indefinite" />
                  </text>
                </g>

                <!-- 3. Gemini Backend Job -->
                <g transform="translate(250, 255)">
                  <rect width="200" height="50" rx="6" fill="#161b22" stroke="#30363d" stroke-width="1" />
                  <rect width="4" height="50" rx="2" fill="#bf87ff" />
                  
                  <circle cx="180" cy="25" r="8" fill="none" stroke="#bf87ff" stroke-width="2" stroke-dasharray="12 12" filter="url(#glow-purple)">
                    <animateTransform attributeName="transform" type="rotate" from="0 180 25" to="360 180 25" dur="1s" repeatCount="indefinite" />
                  </circle>

                  <text x="20" y="20" font-size="14">⚙️</text>
                  <text x="45" y="20" fill="#c9d1d9" font-size="12" font-weight="bold">Gemini 3.1 Pro (Backend)</text>
                  <text x="20" y="38" fill="#bf87ff" font-size="10" font-family="monospace">
                     <tspan x="20" dy="0">&gt; Building API & Schemas</tspan>
                     <animate attributeName="opacity" values="0.4;1;0.4" dur="1s" repeatCount="indefinite" />
                  </text>
                </g>

                <!-- 4. GLM 5 DevOps / Deploy Job -->
                <g transform="translate(580, 175)">
                  <rect width="200" height="50" rx="6" fill="#161b22" stroke="#238636" stroke-width="1" filter="url(#glow-green)">
                    <animate attributeName="stroke-width" values="1;2;1" dur="2s" repeatCount="indefinite"/>
                  </rect>
                  <rect width="4" height="50" rx="2" fill="#238636" />
                  
                  <!-- Animated success checkmark that appears after delay -->
                  <g opacity="0">
                     <circle cx="180" cy="25" r="8" fill="#238636" />
                     <path d="M177 25 l2 2 l4-4" stroke="#fff" stroke-width="1.5" fill="none"/>
                     <animate attributeName="opacity" values="0;1" dur="0.5s" begin="3s" fill="freeze" />
                  </g>
                  <g opacity="1">
                    <circle cx="180" cy="25" r="8" fill="none" stroke="#8b949e" stroke-width="2" stroke-dasharray="12 12">
                      <animateTransform attributeName="transform" type="rotate" from="0 180 25" to="360 180 25" dur="1s" repeatCount="indefinite" />
                    </circle>
                    <animate attributeName="opacity" values="1;0" dur="0.1s" begin="3s" fill="freeze" />
                  </g>

                  <text x="20" y="20" font-size="14">🚀</text>
                  <text x="45" y="20" fill="#c9d1d9" font-size="12" font-weight="bold">GLM 5 (DevOps Deploy)</text>
                  <text x="20" y="38" fill="#238636" font-size="10" font-family="monospace">
                     <tspan x="20" dy="0" opacity="1">
                        &gt; Deploying to Production...
                        <animate attributeName="opacity" values="1;0" dur="0.1s" begin="3s" fill="freeze"/>
                     </tspan>
                     <tspan x="20" dy="0" opacity="0">
                        ✓ Deployed successfully
                        <animate attributeName="opacity" values="0;1" dur="0.1s" begin="3s" fill="freeze"/>
                     </tspan>
                  </text>
                </g>
                
              </svg>
            </div>
          </div>
        {/if}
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
