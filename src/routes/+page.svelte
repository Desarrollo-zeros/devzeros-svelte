<script>
  import Hero from '$lib/components/Hero.svelte';
  import Marquee from '$lib/components/Marquee.svelte';
  import Services from '$lib/components/Services.svelte';
  import About from '$lib/components/About.svelte';
  import AIProcess from '$lib/components/AIProcess.svelte';
  import HowWeWork from '$lib/components/HowWeWork.svelte';
  import Clients from '$lib/components/Clients.svelte';
  import School from '$lib/components/School.svelte';
  import CTA from '$lib/components/CTA.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import ChatBot from '$lib/components/ChatBot.svelte';
</script>

<svelte:head>
  <title>DevZeros S.A.S — Desarrollo de Software e IA en Colombia</title>
  <meta name="description" content="DevZeros transforma ideas en soluciones de software de élite. Desarrollo web moderno, apps móviles a medida y automatización con IA desde Valledupar, Colombia." />
  <meta name="keywords" content="DevZeros, desarrollo de software, desarrollo web, Valledupar, Colombia, aplicaciones móviles, software a medida, IA, automatización" />
  <meta name="author" content="DevZeros S.A.S" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="https://devzeros.com" />
  
  <!-- Open Graph -->
  <meta property="og:site_name" content="DevZeros" />
  <meta property="og:title" content="DevZeros S.A.S — Creadores de Posibilidades Digitales" />
  <meta property="og:description" content="Transformamos ideas en soluciones de software que impulsan el crecimiento digital con IA y automatización." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://devzeros.com" />
  <meta property="og:image" content="https://devzeros.com/images/logo-devzeros.png" />
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="DevZeros S.A.S — Software de Élite" />
  <meta name="twitter:description" content="Desarrollo web moderno, apps móviles y automatización empresarial." />
  <meta name="twitter:image" content="https://devzeros.com/images/logo-devzeros.png" />
</svelte:head>

<Hero />
<Marquee />
<Services />
<About />
<AIProcess />
<HowWeWork />
<Clients />
<School />
<CTA />
<Footer />
<ChatBot />
