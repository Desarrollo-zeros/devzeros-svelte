<script>
  const services = [
    'Desarrollo Web',
    'Apps Móviles',
    'UX / UI',
    'Automatización',
    'E-Commerce',
    'Servidores'
  ];
  
  const company = [
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'IA & Proceso', href: '#ia-proceso' },
    { label: 'Clientes', href: '#clientes' },
    { label: 'School', href: 'https://school.devzeros.com', external: true },
    { label: 'Contacto', href: 'mailto:admin@devzeros.com' }
  ];
  
  const contact = [
    { icon: 'email', text: 'admin@devzeros.com', href: 'mailto:admin@devzeros.com' },
    { icon: 'phone', text: '+57 304 3541475', href: 'tel:+573127834324' },
    { icon: 'location', text: 'Primavera Campestre, Bosconia' },
    { icon: 'web', text: 'www.devzeros.com', href: 'https://devzeros.com', external: true }
  ];
</script>

<footer class="border-t border-dev-primary/10 pt-14 pb-8 px-6 lg:px-14">
  <div class="max-w-7xl mx-auto">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
      <!-- Brand & Socials (Spans 2 cols) -->
      <div class="lg:col-span-2">
        <div class="flex items-center gap-3">
          <img src="/images/logo-devzeros.webp" alt="DevZeros" width="185" height="48" loading="lazy" class="h-12 w-auto"/>
        </div>
        <p class="text-sm text-dev-muted mt-4 leading-relaxed font-light max-w-sm">
          Creadores de posibilidades digitales. Software a medida, automatización y educación tecnológica.
        </p>
        
        <div class="mt-4 p-3 bg-white/5 border border-white/10 rounded-lg inline-block">
          <p class="font-mono-tech text-xs text-gray-300">
            <strong class="text-white">DevZeros S.A.S</strong><br>
            <span class="text-[#FF1A7B]">NIT:</span> 901.815.118-2<br>
            <span class="text-gray-400 text-[0.625rem]">Cámara de Comercio de Valledupar</span>
          </p>
        </div>

        <!-- Social Proof Metrics -->
        <div class="mt-6 flex flex-wrap gap-4">
          <a href="https://www.linkedin.com/company/devzeros-s-a-s/" target="_blank" class="flex items-center gap-2 group">
            <div class="w-8 h-8 rounded-full bg-[#0077b5]/10 flex items-center justify-center border border-[#0077b5]/30 group-hover:bg-[#0077b5] transition-colors">
              <svg class="w-4 h-4 text-[#0077b5] group-hover:text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </div>
            <div>
              <div class="text-xs text-white font-bold group-hover:text-[#0077b5] transition-colors">LinkedIn</div>
              <div class="text-[0.625rem] text-gray-400 font-mono-tech">15K+ Seguidores</div>
            </div>
          </a>
          
          <a href="https://github.com/Desarrollo-zeros" target="_blank" class="flex items-center gap-2 group">
            <div class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/20 group-hover:bg-white transition-colors">
              <svg class="w-4 h-4 text-gray-300 group-hover:text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </div>
            <div>
              <div class="text-xs text-white font-bold group-hover:text-gray-300 transition-colors">GitHub</div>
              <div class="text-[0.625rem] text-gray-400 font-mono-tech">40+ Repos</div>
            </div>
          </a>
        </div>
      </div>
      
      <!-- Services -->
      <div>
        <h3 class="font-orbitron text-xs tracking-[0.13em] uppercase text-[#FF1A7B] mb-5">Servicios</h3>
        <ul class="space-y-2">
          {#each services as service}
            <li>
              <a href="#servicios" class="font-mono-tech text-sm text-dev-muted hover:text-dev-primary transition-colors">
                {service}
              </a>
            </li>
          {/each}
        </ul>
      </div>
      
      <!-- Company -->
      <div>
        <h3 class="font-orbitron text-xs tracking-[0.13em] uppercase text-[#FF1A7B] mb-5">Empresa</h3>
        <ul class="space-y-2">
          {#each company as item}
            <li>
              <a 
                href={item.href} 
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                class="font-mono-tech text-sm text-dev-muted hover:text-dev-primary transition-colors"
              >
                {item.label}
              </a>
            </li>
          {/each}
        </ul>
      </div>
      
      <!-- Contact & Locations -->
      <div>
        <h3 class="font-orbitron text-xs tracking-[0.13em] uppercase text-[#FF1A7B] mb-5">Contacto</h3>
        <ul class="space-y-3 mb-6">
          {#each contact as item}
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-dev-primary flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                {#if item.icon === 'email'}
                  <path d="M3 8l9 6 9-6V6a2 2 0 00-2-2H5a2 2 0 00-2 2v2zM3 8v10a2 2 0 002 2h14a2 2 0 002-2V8"/>
                {:else if item.icon === 'phone'}
                  <path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 012.08 5.18 2 2 0 014.11 3h3a2 2 0 012 1.72c.13 1.06.36 2.1.7 3.12a2 2 0 01-.45 2.11L8.09 11a16 16 0 006.91 6.91l1.05-1.27a2 2 0 012.11-.45c1.02.34 2.06.57 3.12.7A2 2 0 0122 16.92z"/>
                {:else if item.icon === 'location'}
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                {:else}
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
                {/if}
              </svg>
              {#if item.href}
                <a 
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  class="font-mono-tech text-sm text-dev-muted hover:text-dev-primary transition-colors"
                >
                  {item.text}
                </a>
              {:else}
                <span class="font-mono-tech text-sm text-dev-muted">{item.text}</span>
              {/if}
            </li>
          {/each}
        </ul>
        
        <!-- Google Maps Embed -->
        <div class="rounded-lg overflow-hidden border border-white/10 h-24 relative opacity-80 hover:opacity-100 transition-opacity">
          <!-- Filter invert + hue-rotate roughly creates a dark mode map from the standard one -->
          <iframe 
            src="https://maps.google.com/maps?q=9.964210,-73.911886&z=15&output=embed" 
            width="100%" 
            height="100%" 
            style="border:0; filter: grayscale(1) invert(0.9) hue-rotate(180deg);" 
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade"
            title="DevZeros Location">
          </iframe>
        </div>
      </div>
    </div>
    
    <!-- Bottom -->
    <div class="pt-6 border-t border-dev-primary/10 flex flex-col md:flex-row justify-between items-center gap-4">
      <p class="font-mono-tech text-xs text-gray-400 tracking-wide order-2 md:order-1">
        © 2026 DevZeros S.A.S — Todos los derechos reservados
      </p>
      <div class="flex flex-wrap gap-4 order-1 md:order-2 justify-center">
        <a href="https://www.instagram.com/devzer0s/?hl=en" target="_blank" rel="noopener noreferrer" class="font-mono-tech text-xs text-gray-400 hover:text-[#FF1A7B] transition-colors flex items-center gap-1">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg> 
          Instagram
        </a>
        <a href="https://www.facebook.com/DevZerosSAS" target="_blank" rel="noopener noreferrer" class="font-mono-tech text-xs text-gray-400 hover:text-[#FF1A7B] transition-colors flex items-center gap-1">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
          Facebook SAS
        </a>
        <a href="https://www.facebook.com/DevzerosSchool/" target="_blank" rel="noopener noreferrer" class="font-mono-tech text-xs text-gray-400 hover:text-[#FF1A7B] transition-colors flex items-center gap-1">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
          School
        </a>
        <a href="https://devzeros.com" target="_blank" rel="noopener noreferrer" class="font-mono-tech text-xs text-gray-400 hover:text-[#FF1A7B] transition-colors">
          devzeros.com
        </a>
      </div>
    </div>
  </div>
</footer>
