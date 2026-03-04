<script>
  import { onMount, onDestroy } from 'svelte';
  
  const LINES = [
    { t: 'cmd', p: '$', tx: 'cd devzeros-school' },
    { t: 'out', tx: 'Bienvenido a DevZeros School 🚀' },
    { t: 'cmd', p: '$', tx: 'npm install --bootcamp="Full Stack Web"' },
    { t: 'out', tx: '> Resolviendo dependencias...' },
    { t: 'ok', tx: '✓ HTML5, CSS3, JavaScript, React instalados' },
    { t: 'cmd', p: '$', tx: 'node modulo1.js --tema="Fundamentos Web"' },
    { t: 'bar', lb: 'HTML5  ', pc: 100 },
    { t: 'bar', lb: 'CSS3   ', pc: 94 },
    { t: 'bar', lb: 'JS     ', pc: 76 },
    { t: 'bar', lb: 'React  ', pc: 52 },
    { t: 'ok', tx: '[main 4a7b3c2] feat: primer proyecto' },
    { t: 'cmd', p: '$', tx: 'devzeros deploy --env=production' },
    { t: 'out', tx: '> Desplegando en https://miapp.devzeros.com ...' },
    { t: 'ok', tx: '✓ Deploy exitoso. ¡Certificación disponible! 🎓' },
  ];
  
  let termBody;
  let lines = [];
  let currentLine = 0;
  let currentChar = 0;
  let running = false;
  let timeoutId;
  
  function bar(lb, pc) {
    const tot = 18;
    const f = Math.round(pc / 100 * tot);
    const e = tot - f;
    return ' ' + lb + '[' + '█'.repeat(f) + '░'.repeat(e) + '] ' + pc + '%';
  }
  
  function typeNext() {
    if (currentLine >= LINES.length) {
      timeoutId = setTimeout(() => {
        lines = [];
        currentLine = 0;
        currentChar = 0;
        typeNext();
      }, 4000);
      return;
    }
    
    const line = LINES[currentLine];
    
    if (line.t === 'bar') {
      const barText = bar(line.lb, line.pc);
      const existingIndex = lines.findIndex(l => l.id === currentLine);
      if (existingIndex >= 0) {
        lines[existingIndex].text = barText;
        lines = lines;
      } else {
        lines = [...lines, { id: currentLine, type: 'bar', text: barText }];
      }
      currentLine++;
      timeoutId = setTimeout(typeNext, 50);
    } else {
      const text = line.tx || '';
      const displayText = text.slice(0, currentChar + 1);
      
      const existingIndex = lines.findIndex(l => l.id === currentLine);
      if (existingIndex >= 0) {
        lines[existingIndex].text = displayText;
        lines = lines;
      } else {
        lines = [...lines, { 
          id: currentLine, 
          type: line.t, 
          prefix: line.p,
          text: displayText 
        }];
      }
      
      if (currentChar < text.length) {
        currentChar++;
        timeoutId = setTimeout(typeNext, line.t === 'cmd' ? 40 : 12);
      } else {
        currentLine++;
        currentChar = 0;
        timeoutId = setTimeout(typeNext, line.t === 'cmd' ? 200 : 60);
      }
    }
    
    // Auto scroll
    if (termBody) {
      requestAnimationFrame(() => {
        // Just set to a very large number to scroll to bottom without reading scrollHeight
        // which triggers a reflow
        termBody.scrollTop = 99999;
      });
    }
  }
  
  export function start() {
    if (!running) {
      running = true;
      timeoutId = setTimeout(typeNext, 500);
    }
  }
  
  export function stop() {
    running = false;
    clearTimeout(timeoutId);
  }
  
  onDestroy(() => {
    clearTimeout(timeoutId);
  });
</script>

<div class="bg-black/70 border border-dev-primary/20 rounded-lg overflow-hidden font-mono-tech text-xs">
  <div class="bg-dev-primary/10 px-4 py-2 flex items-center gap-2 border-b border-dev-primary/15">
    <div class="w-3 h-3 rounded-full bg-[#FF5F57]"></div>
    <div class="w-3 h-3 rounded-full bg-[#FEBC2E]"></div>
    <div class="w-3 h-3 rounded-full bg-[#28C840]"></div>
    <span class="ml-2 text-dev-primary/60 text-[0.625rem] tracking-wider">devzeros-school — bash — 80×24</span>
  </div>
  
  <div bind:this={termBody} class="p-4 h-56 overflow-y-auto leading-relaxed">
    {#each lines as line}
      <div class="flex items-start gap-2 min-h-[1.5em]">
        {#if line.type === 'cmd'}
          <span class="text-dev-primary flex-shrink-0">{line.prefix}</span>
          <span class="text-white/80">{line.text}</span>
        {:else if line.type === 'ok'}
          <span class="text-green-500">{line.text}</span>
        {:else if line.type === 'bar'}
          <span class="text-dev-muted">{line.text}</span>
        {:else}
          <span class="text-dev-muted">{line.text}</span>
        {/if}
      </div>
    {/each}
    {#if lines.length === 0 || (currentLine < LINES.length && LINES[currentLine]?.t === 'cmd')}
      <div class="flex items-center gap-2">
        <span class="text-dev-primary">$</span>
        <span class="inline-block w-1.5 h-3 bg-dev-primary animate-pulse"></span>
      </div>
    {/if}
  </div>
</div>
