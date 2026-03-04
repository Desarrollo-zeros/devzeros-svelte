<script>
  import { onMount } from 'svelte';
  import Logo from './Logo.svelte';
  
  let scrolled = false;
  let mobileMenuOpen = false;
  let activeSection = '';
  
  const navLinks = [
    { id: 'servicios', label: 'Servicios' },
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'ia-proceso', label: 'IA & Proceso' },
    { id: 'clientes', label: 'Clientes' },
    { id: 'school', label: 'School' },
  ];
  
  onMount(() => {
    // Scroll state
    const handleScroll = () => {
      scrolled = window.scrollY > 50;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Scroll Spy Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          activeSection = entry.target.id;
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    
    // Attempt observing after a short timeout to ensure DOM is ready
    setTimeout(() => {
      navLinks.forEach(link => {
        const el = document.getElementById(link.id);
        if (el) observer.observe(el);
      });
    }, 500);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  });
  
  function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      mobileMenuOpen = false;
    }
  }
</script>

<nav 
  class="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl transition-all duration-500"
>
  <div 
    class="flex items-center justify-between px-6 py-3 rounded-2xl border transition-all duration-500 {scrolled 
      ? 'bg-[#05050A]/95 backdrop-blur-xl border-[#C8005A]/40 shadow-[0_0_40px_-10px_rgba(200,0,90,0.3)]' 
      : 'bg-[#05050A]/80 backdrop-blur-md border-[#C8005A]/20'}"
  >
    <Logo size={40} textSize="text-lg" />
    
    <!-- Desktop Navigation -->
    <ul class="hidden md:flex items-center gap-1">
      {#each navLinks as link}
        <li>
          <button 
            on:click={() => scrollToSection(link.id)}
            class="relative px-4 py-2 font-mono-tech text-xs tracking-widest uppercase transition-all duration-300 group rounded-lg hover:bg-[#C8005A]/10 {activeSection === link.id ? 'text-white font-bold' : 'text-gray-400 hover:text-white'}"
          >
            {link.label}
            <span class="absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-[#C8005A] to-[#FF1A7B] transition-all duration-300 rounded-full shadow-[0_0_10px_#C8005A] {activeSection === link.id ? 'w-3/4' : 'w-0 group-hover:w-3/4'}"></span>
          </button>
        </li>
      {/each}
    </ul>
    
    <button 
      on:click={() => window.dispatchEvent(new CustomEvent('open-chatbot'))}
      class="hidden md:flex items-center gap-2 font-mono-tech text-xs tracking-widest uppercase px-5 py-2.5 bg-gradient-to-r from-[#C8005A] to-[#8B0039] text-white rounded-xl hover:shadow-[0_0_25px_rgba(200,0,90,0.5)] hover:scale-105 transition-all duration-300 border border-[#FF1A7B]/30"
    >
      <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
      Contactar
    </button>
    
    <!-- Mobile Menu Button -->
    <button 
      class="md:hidden text-white p-2 hover:bg-[#C8005A]/20 rounded-lg transition-colors"
      on:click={() => mobileMenuOpen = !mobileMenuOpen}
      aria-label="Toggle menu"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {#if mobileMenuOpen}
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        {:else}
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        {/if}
      </svg>
    </button>
  </div>
  
  <!-- Mobile Menu -->
  {#if mobileMenuOpen}
    <div class="md:hidden mt-2 mx-2 bg-[#05050A]/95 backdrop-blur-xl border border-[#C8005A]/30 rounded-xl p-4 shadow-[0_10px_40px_-10px_rgba(200,0,90,0.4)]">
      <ul class="flex flex-col gap-2">
        {#each navLinks as link}
          <li>
            <button 
              on:click={() => scrollToSection(link.id)}
              class="w-full text-left px-4 py-3 font-mono-tech text-sm tracking-widest uppercase rounded-lg transition-all {activeSection === link.id ? 'text-white bg-[#C8005A]/20 font-bold border-l-2 border-[#C8005A]' : 'text-gray-300 hover:text-white hover:bg-[#C8005A]/10'}"
            >
              {link.label}
            </button>
          </li>
        {/each}
        <li class="pt-2 border-t border-[#C8005A]/20">
          <button 
            on:click={() => { mobileMenuOpen = false; window.dispatchEvent(new CustomEvent('open-chatbot')); }}
            class="w-full flex items-center justify-center gap-2 font-mono-tech text-xs tracking-widest uppercase px-5 py-3 bg-[#C8005A] text-white rounded-xl hover:bg-[#FF1A7B] transition-all"
          >
            <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Contactar
          </button>
        </li>
      </ul>
    </div>
  {/if}
</nav>

<!-- Spacer for fixed nav -->
<div class="h-24"></div>
