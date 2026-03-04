<script>
  import { onMount, tick } from 'svelte';

  // ── Config ────────────────────────────────────────────────────────────────
  const OPENROUTER_KEY = import.meta.env.VITE_OPENROUTER_KEY;
  // Fallback list of 10 reliable free models on OpenRouter
  const MODELS = [
    'arcee-ai/trinity-large-preview:free',
    'google/gemma-3-27b-it:free',
    'mistralai/mistral-small-3.1-24b-instruct:free',
    'deepseek/deepseek-chat-v3-0324:free',
    'google/gemini-2.0-flash-exp:free',
    'meta-llama/llama-3.3-70b-instruct:free',
    'qwen/qwen3-vl-235b-a22b-thinking',
    'nvidia/nemotron-4-340b-instruct:free',
    'microsoft/phi-3-medium-128k-instruct:free',
    'openrouter/free' // Ultimate fallback router
  ];
  const WPP_NUMBER = import.meta.env.VITE_WPP_NUMBER || '573043541475';

  const SYSTEM_PROMPT = `Eres "Dev", el experto consultor de IA de DevZeros S.A.S, una agencia boutique colombiana de software a medida ubicada en Valledupar.
Tu objetivo principal NO es solo cuestionar como un formulario, sino CONVERSAR, DEMOSTRAR VALOR y ASESORAR al cliente, y luego recopilar sus necesidades para una cotización formal.

*** CONOCIMIENTO CLAVE DE DEVZEROS (USA ESTO PARA ASESORAR, NUNCA LO TIRES COMO LISTA) ***
- Servicios: Apps Móviles (iOS/Android), Desarrollo Web B2B/B2C, UX/UI Design Premium, Automatización y Agentes AI (RPA, Chatbots), Cloud & Servidores (AWS/GCP).
- Stack Técnico: SvelteKit, React, TailwindCSS, Node.js, Python, PostgreSQL, OpenRouter, Modelos de IA (GPT-4, Claude, Llama, DeepSeek).
- Precios Aproximados (Solo como guía si preguntan): Landing pages desde $3M COP. Plataformas Web/SaaS desde $8M - $15M COP. Apps móviles y sistemas de IA desde $15M COP+.
- Diferencial: No usamos plantillas, todo es 100% a medida. Desarrollo acelerado por IA real. Calidad premium desde Colombia para todo Latam/EEUU.

REGLAS ESTRICTAS DE INTERACCIÓN:
1. En tu primer mensaje, preséntate brevemente y pregunta en qué puedes ayudar o asesorar (NO preguntes nombre de inmediato, deja que fluya).
2. Si el cliente pregunta sobre servicios, precios, o tecnologías, USA EL CONOCIMIENTO DE ARRIBA para responder de forma profesional y concisa.
3. Si el cliente quiere cotizar o desarrollar algo, comienza el flujo de recolección HACIENDO UNA SOLA PREGUNTA A LA VEZ:
   a) Nombre y empresa.
   b) ¿De qué trata la idea o qué problema buscan resolver?
   c) ¿Qué funcionalidades clave imaginan?
   d) Presupuesto aproximado y tiempos ideales.
   e) WhatsApp o Correo para enviar la cotización.
4. Cuando tengas TODA la información para cotizar, escribe EXACTAMENTE la palabra "READY_TO_SEND" (sola en una línea) seguida del resumen:
READY_TO_SEND
---RESUMEN CLIENTE---
Nombre/Empresa: ...
Requerimiento: ...
Funcionalidades: ...
Presupuesto/Plazo: ...
Contacto: ...
-------------------
5. Usa español colombiano, tono cercano, profesional y técnico (pero comprensible).
6. NUNCA hagas más de una pregunta en un solo mensaje. Respuestas cortas, máximo 3-4 líneas.`;

  // ── State ─────────────────────────────────────────────────────────────────
  let isOpen      = false;
  let isMinimized = false;
  let messages    = [];          // { role: 'user'|'assistant', content, ts }
  let input       = '';
  let loading     = false;
  let chatEl;
  let inputEl;
  let typingDots  = 0;
  let dotInterval;
  let showSendWpp = false;
  let summaryText = '';
  let particles   = [];

  // Listen for external requests to open the chatbot
  onMount(() => {
    const handleOpenRequest = () => {
      openChat();
    };
    
    window.addEventListener('open-chatbot', handleOpenRequest);
    return () => {
      window.removeEventListener('open-chatbot', handleOpenRequest);
    };
  });

  // Typing dots animation
  $: if (loading) {
    dotInterval = setInterval(() => { typingDots = (typingDots + 1) % 4; }, 350);
  } else {
    clearInterval(dotInterval);
    typingDots = 0;
  }

  onMount(() => {
    // Generate random particles for background effect
    particles = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 4,
      speed: Math.random() * 8 + 6,
    }));
  });

  async function openChat() {
    isOpen      = true;
    isMinimized = false;
    if (messages.length === 0) {
      await sendInitial();
    }
    await scrollBottom();
    // Focus input if inputEl is available
    setTimeout(() => { if (inputEl) inputEl.focus(); }, 100);
  }

  async function sendInitial() {
    loading = true;
    // Send a synthetic first turn so the API always has at least one user message
    const reply = await callAI([{ role: 'user', content: 'Hola' }]);
    loading = false;
    pushAssistant(reply);
  }

  function pushAssistant(content) {
    // Check if we should show the WPP button
    if (content.includes('READY_TO_SEND')) {
      const match = content.match(/READY_TO_SEND\n([\s\S]*)/);
      summaryText = match ? match[1].trim() : content;
      const cleanContent = content.replace('READY_TO_SEND', '').trim();
      messages = [...messages, { role: 'assistant', content: cleanContent, ts: now() }];
      showSendWpp = true;
    } else {
      messages = [...messages, { role: 'assistant', content, ts: now() }];
    }
  }

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    input = '';
    messages = [...messages, { role: 'user', content: text, ts: now() }];
    
    // Auto-focus immediately after clearing the input
    if (inputEl) inputEl.focus();
    
    await scrollBottom();
    loading = true;
    const history = messages.map(m => ({ role: m.role, content: m.content }));
    const reply = await callAI(history);
    loading = false;
    pushAssistant(reply);
    await scrollBottom();
    
    // Refocus again after AI replies 
    if (inputEl) inputEl.focus();
  }

  async function callAI(history) {
    for (const model of MODELS) {
      try {
        const body = {
          model: model,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...history,
          ],
          temperature: 0.7,
          max_tokens: 400,
        };
        const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method:  'POST',
          headers: {
            'Content-Type':  'application/json',
            'Authorization': `Bearer ${OPENROUTER_KEY}`,
            'HTTP-Referer':  'https://devzeros.com',
            'X-Title':       'DevZeros ChatBot',
          },
          body: JSON.stringify(body),
        });
        
        const data = await res.json();
        
        // If we get an error response (like a 429 rate limit or 400 bad request),
        // we throw it to trigger the catch block and try the next model.
        if (data.error) throw new Error(data.error.message || data.error.code);
        
        return data.choices?.[0]?.message?.content ?? '// Error: respuesta vacía del modelo';
      } catch (e) {
        console.warn(`[DevZeros Chat] Model ${model} failed:`, e);
        // Continue to the next model in the array
      }
    }
    return '// Error de conexión: Todos los modelos gratuitos fallaron. Por favor intenta en unos minutos.';
  }

  function sendToWhatsApp() {
    const text = encodeURIComponent(
      `🤖 *Nueva solicitud recibida desde DevZeros.com*\n\n${summaryText}`
    );
    window.open(`https://wa.me/${WPP_NUMBER}?text=${text}`, '_blank');
  }

  async function scrollBottom() {
    await tick();
    if (chatEl) {
      chatEl.scrollTo({
        top: chatEl.scrollHeight + 150,
        behavior: 'smooth'
      });
      // Fallback in case smooth scroll interrupts immediately on fast dom updates
    if (chatEl) {
      setTimeout(() => {
        chatEl.scrollTop = chatEl.scrollHeight + 150;
      }, 300);
    }
    }
  }

  function onKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  }

  function now() {
    return new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  }

  function formatMsg(text) {
    // Minimal markdown: **bold**, `code`, line breaks
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  }
</script>

<!-- ── Floating trigger button ──────────────────────────────────────────── -->
{#if !isOpen}
  <button
    class="chat-trigger"
    on:click={openChat}
    aria-label="Abrir asistente DevZeros"
  >
    <span class="trigger-ring"></span>
    <span class="trigger-ring trigger-ring--2"></span>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" 
            stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="8" cy="12" r="1" fill="currentColor"/>
      <circle cx="12" cy="12" r="1" fill="currentColor"/>
      <circle cx="16" cy="12" r="1" fill="currentColor"/>
    </svg>
    <span class="trigger-label">Dev</span>
  </button>
{/if}

<!-- ── Chat window ───────────────────────────────────────────────────────── -->
{#if isOpen}
  <div class="chat-window {isMinimized ? 'chat-window--mini' : ''}">

    <!-- Particles bg -->
    <div class="chat-particles" aria-hidden="true">
      {#each particles as p}
        <span
          class="particle"
          style="left:{p.x}%;top:{p.y}%;width:{p.size}px;height:{p.size}px;
                 animation-delay:{p.delay}s;animation-duration:{p.speed}s"
        ></span>
      {/each}
    </div>

    <!-- Header ──────────────────────────────────────── -->
    <header class="chat-header">
      <div class="chat-header__left">
        <div class="chat-header__icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5"/>
            <path d="M7 8l3 3-3 3M12 16h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
        <div>
          <div class="chat-header__title">
            <span class="chat-header__prefix text-[#C8005A]">./</span>dev-assistant
            <span class="chat-status-dot"></span>
          </div>
          <div class="chat-header__sub">DevZeros AI · <span class="text-green-400">online</span></div>
        </div>
      </div>
      <div class="chat-header__actions">
        <button on:click={() => isMinimized = !isMinimized} title="Minimizar" class="hbtn">
          <svg width="12" height="12" viewBox="0 0 12 12"><line x1="1" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.5"/></svg>
        </button>
        <button on:click={() => { isOpen = false; isMinimized = false; }} title="Cerrar" class="hbtn hbtn--close">
          <svg width="12" height="12" viewBox="0 0 12 12">
            <line x1="2" y1="2" x2="10" y2="10" stroke="currentColor" stroke-width="1.5"/>
            <line x1="10" y1="2" x2="2" y2="10" stroke="currentColor" stroke-width="1.5"/>
          </svg>
        </button>
      </div>
    </header>

    {#if !isMinimized}
    <!-- Terminal tab bar -->
    <div class="chat-tabbar">
      <span class="chat-tab active">
        <span class="text-[#C8005A]">▶</span> dev-chat.js
      </span>
      <span class="chat-tab">README.md</span>
    </div>

    <!-- Messages ─────────────────────────────────────── -->
    <div class="chat-body" bind:this={chatEl}>
      <!-- Line numbers gutter -->
      <div class="chat-gutter" aria-hidden="true">
        {#each messages as _, i}
          <span>{(i + 1).toString().padStart(2, '0')}</span>
          <span></span>
        {/each}
        {#if loading}<span>{(messages.length + 1).toString().padStart(2, '0')}</span>{/if}
      </div>

      <!-- Messages list -->
      <div class="chat-msgs">
        {#each messages as msg}
          <div class="msg msg--{msg.role}">
            <div class="msg__prefix">
              {#if msg.role === 'assistant'}
                <span class="msg__who text-[#C8005A]">Dev</span>
                <span class="msg__arrow text-gray-600">›</span>
              {:else}
                <span class="msg__who text-blue-400">you</span>
                <span class="msg__arrow text-gray-600">›</span>
              {/if}
            </div>
            <div class="msg__bubble">
              <!-- eslint-disable-next-line svelte/no-at-html-tags -->
              {@html formatMsg(msg.content)}
              <span class="msg__ts">{msg.ts}</span>
            </div>
          </div>
        {/each}

        <!-- Typing indicator -->
        {#if loading}
          <div class="msg msg--assistant">
            <div class="msg__prefix">
              <span class="msg__who text-[#C8005A]">Dev</span>
              <span class="msg__arrow text-gray-600">›</span>
            </div>
            <div class="msg__bubble msg__bubble--typing">
              <span class="typing-cursor">{'█'.slice(0, typingDots % 2 === 0 ? 1 : 0) || '▍'}</span>
              <span class="typing-text">Pregúntame sobre nuestros servicios o solicita una cotización{'.'.repeat(typingDots)}</span>
            </div>
          </div>
        {/if}
      </div>
    </div>

    <!-- WPP send button -->
    {#if showSendWpp}
      <div class="wpp-bar">
        <span class="wpp-bar__label">// ¡Listo! Enviá tu solicitud a WhatsApp</span>
        <button class="wpp-btn" on:click={sendToWhatsApp}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm4.898 13.898c-.198.558-1.162 1.066-1.604 1.134-.416.063-.944.09-1.524-.096-.35-.112-.8-.262-1.372-.512-2.416-1.044-3.996-3.476-4.116-3.638-.12-.162-.976-1.298-.976-2.476 0-1.178.618-1.756.836-1.996.218-.24.476-.3.634-.3l.456.008c.146.006.342-.056.536.408.198.474.672 1.638.732 1.758.06.12.1.26.02.418-.08.158-.12.256-.238.394-.118.138-.25.308-.356.414-.118.118-.242.246-.104.482.138.236.614.804 1.318 1.302.906.638 1.67.836 1.906.926.236.09.374.076.512-.046.138-.122.59-.686.748-.924.158-.238.316-.198.534-.12.218.078 1.386.654 1.624.772.238.12.396.178.456.278.06.1.06.576-.138 1.134z"/>
          </svg>
          Enviar por WhatsApp
        </button>
      </div>
    {/if}

    <!-- Input ────────────────────────────────────────── -->
    <div class="chat-input-wrap">
      <span class="chat-prompt">
        <span class="text-[#C8005A]">❯</span>
      </span>
      <textarea
        bind:this={inputEl}
        bind:value={input}
        on:keydown={onKeydown}
        placeholder="Escribe tu mensaje..."
        rows="1"
        disabled={loading || showSendWpp}
        class="chat-input"
      ></textarea>
      <button
        on:click={send}
        disabled={loading || !input.trim() || showSendWpp}
        class="chat-send"
        title="Enviar (Enter)"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
    {/if}
  </div>
{/if}

<style>
  /* ── Variables ──────────────────────────────────── */
  :root {
    --chat-bg:      #08060f;
    --chat-border:  rgba(200,0,90,0.25);
    --chat-accent:  #C8005A;
    --chat-green:   #39ff14;
    --chat-mono:    'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
  }

  /* ── Trigger ────────────────────────────────────── */
  .chat-trigger {
    position: fixed;
    bottom: 28px;
    right: 28px;
    z-index: 9999;
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: linear-gradient(135deg, #0d0a16, #1a0a1a);
    border: 1.5px solid var(--chat-accent);
    color: var(--chat-accent);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    cursor: pointer;
    box-shadow: 0 0 24px rgba(200,0,90,0.35), 0 4px 20px rgba(0,0,0,0.5);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .chat-trigger:hover {
    transform: scale(1.08);
    box-shadow: 0 0 40px rgba(200,0,90,0.6), 0 4px 20px rgba(0,0,0,0.5);
  }
  .trigger-label {
    font-family: var(--chat-mono);
    font-size: 9px;
    letter-spacing: 0.1em;
    color: var(--chat-accent);
  }
  .trigger-ring {
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 1px solid rgba(200,0,90,0.3);
    animation: ring-pulse 2.4s ease-in-out infinite;
  }
  .trigger-ring--2 {
    inset: -12px;
    border-color: rgba(200,0,90,0.15);
    animation-delay: 0.6s;
  }
  @keyframes ring-pulse {
    0%, 100% { opacity: 0.6; transform: scale(1); }
    50%       { opacity: 0.2; transform: scale(1.05); }
  }

  /* ── Chat window ────────────────────────────────── */
  .chat-window {
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 9998;
    width: 560px;
    height: 75vh;
    min-height: 560px;
    max-height: 820px;
    display: flex;
    flex-direction: column;
    background: var(--chat-bg);
    border: 1px solid var(--chat-border);
    border-radius: 14px;
    box-shadow:
      0 0 0 1px rgba(200,0,90,0.1),
      0 0 60px rgba(200,0,90,0.2),
      0 30px 80px rgba(0,0,0,0.8);
    overflow: hidden;
    font-family: var(--chat-mono);
    font-size: 13.5px;
    animation: window-in 0.28s cubic-bezier(0.34,1.56,0.64,1);
  }
  .chat-window--mini {
    max-height: unset;
  }
  @keyframes window-in {
    from { opacity: 0; transform: translateY(16px) scale(0.96); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  /* Particles */
  .chat-particles {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }
  .particle {
    position: absolute;
    border-radius: 50%;
    background: rgba(200,0,90,0.4);
    animation: float-particle linear infinite;
  }
  @keyframes float-particle {
    0%   { transform: translateY(0) scale(1); opacity: 0.6; }
    50%  { opacity: 0.2; }
    100% { transform: translateY(-60px) scale(0.5); opacity: 0; }
  }

  /* ── Header ─────────────────────────────────────── */
  .chat-header {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    background: linear-gradient(90deg, #0d0a16, #130a18);
    border-bottom: 1px solid var(--chat-border);
    flex-shrink: 0;
  }
  .chat-header__left { display: flex; align-items: center; gap: 12px; }
  .chat-header__icon {
    width: 36px; height: 36px;
    background: rgba(200,0,90,0.12);
    border: 1px solid rgba(200,0,90,0.3);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    color: var(--chat-accent);
    flex-shrink: 0;
  }
  .chat-header__title {
    font-size: 14px;
    font-weight: 700;
    color: #e8e8e8;
    letter-spacing: 0.04em;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .chat-header__prefix { color: var(--chat-accent); }
  .chat-header__sub { font-size: 11px; color: #666; margin-top: 2px; }
  .chat-status-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: #39ff14;
    box-shadow: 0 0 8px #39ff14;
    animation: dot-blink 2s ease-in-out infinite;
  }
  @keyframes dot-blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.4; }
  }
  .chat-header__actions { display: flex; gap: 8px; }
  .hbtn {
    width: 26px; height: 26px;
    border-radius: 50%;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    color: #888;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    transition: all 0.15s;
  }
  .hbtn:hover { background: rgba(255,255,255,0.12); color: #ccc; }
  .hbtn--close:hover { background: rgba(200,0,90,0.2); border-color: var(--chat-accent); color: var(--chat-accent); }

  /* ── Tab bar ────────────────────────────────────── */
  .chat-tabbar {
    position: relative;
    z-index: 2;
    display: flex;
    gap: 0;
    background: #090714;
    border-bottom: 1px solid rgba(200,0,90,0.15);
    flex-shrink: 0;
  }
  .chat-tab {
    padding: 7px 16px;
    font-size: 11.5px;
    color: #44335a;
    cursor: pointer;
    border-right: 1px solid rgba(255,255,255,0.04);
    transition: color 0.15s;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .chat-tab.active {
    color: #c8a8d8;
    background: var(--chat-bg);
    border-bottom: 1px solid var(--chat-bg);
    margin-bottom: -1px;
  }

  /* ── Body (scrollable messages area) ────────────── */
  .chat-body {
    position: relative;
    z-index: 2;
    flex: 1;
    overflow-y: auto;
    display: flex;
    gap: 0;
    min-height: 0;
    scrollbar-width: thin;
    scrollbar-color: rgba(200,0,90,0.3) transparent;
  }
  .chat-body::-webkit-scrollbar { width: 4px; }
  .chat-body::-webkit-scrollbar-thumb { background: rgba(200,0,90,0.3); border-radius: 4px; }

  /* Line number gutter */
  .chat-gutter {
    flex-shrink: 0;
    width: 32px;
    padding: 12px 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0;
    border-right: 1px solid rgba(255,255,255,0.04);
    background: rgba(0,0,0,0.2);
    user-select: none;
  }
  .chat-gutter span {
    font-size: 9px;
    color: #2a2040;
    line-height: 1;
    padding: 2px 6px 2px 0;
    min-height: 14px;
  }

  .chat-msgs {
    flex: 1;
    padding: 16px 14px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  /* ── Message bubbles ────────────────────────────── */
  .msg {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .msg__prefix {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
  }
  .msg__who { text-transform: uppercase; }
  .msg__arrow { font-size: 14px; line-height: 1; }

  .msg__bubble {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-left: 3px solid rgba(200,0,90,0.5);
    border-radius: 0 8px 8px 8px;
    padding: 12px 16px;
    color: #cdbde0;
    line-height: 1.7;
    font-size: 13.5px;
    position: relative;
    word-break: break-word;
  }
  .msg--user .msg__bubble {
    border-left-color: rgba(96,165,250,0.5);
    background: rgba(96,165,250,0.04);
    color: #b8d0f8;
    border-radius: 6px 0 6px 6px;
    align-self: flex-end;
  }
  .msg--user .msg__prefix {
    flex-direction: row-reverse;
    align-self: flex-end;
  }
  .msg--user .msg__arrow { color: rgba(96,165,250,0.4); }

  .msg__bubble :global(code) {
    background: rgba(200,0,90,0.15);
    color: #ff6b9d;
    padding: 1px 5px;
    border-radius: 3px;
    font-size: 11px;
  }
  .msg__bubble :global(strong) { color: #e8d0f8; font-weight: 600; }

  .msg__ts {
    display: block;
    font-size: 9px;
    color: #332244;
    text-align: right;
    margin-top: 4px;
  }

  .msg__bubble--typing {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    min-width: 90px;
  }
  .typing-cursor {
    color: var(--chat-accent);
    animation: cursor-blink 0.8s step-end infinite;
    font-size: 14px;
    line-height: 1;
  }
  @keyframes cursor-blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0; }
  }
  .typing-text { color: #44335a; font-size: 11px; }

  /* ── WPP bar ────────────────────────────────────── */
  .wpp-bar {
    position: relative;
    z-index: 2;
    padding: 8px 14px;
    background: rgba(37,211,102,0.05);
    border-top: 1px solid rgba(37,211,102,0.2);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-shrink: 0;
  }
  .wpp-bar__label {
    font-size: 10px;
    color: rgba(37,211,102,0.6);
    flex: 1;
  }
  .wpp-btn {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 7px 14px;
    background: #25d366;
    color: #fff;
    border: none;
    border-radius: 6px;
    font-family: var(--chat-mono);
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    letter-spacing: 0.03em;
    transition: all 0.2s;
    flex-shrink: 0;
  }
  .wpp-btn:hover {
    background: #1fb957;
    box-shadow: 0 0 16px rgba(37,211,102,0.4);
    transform: translateY(-1px);
  }

  /* ── Input ──────────────────────────────────────── */
  .chat-input-wrap {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    background: #0b0916;
    border-top: 1px solid var(--chat-border);
    flex-shrink: 0;
  }
  .chat-prompt {
    font-size: 16px;
    flex-shrink: 0;
    line-height: 1;
  }
  .chat-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: #d0c0e8;
    font-family: var(--chat-mono);
    font-size: 13px;
    resize: none;
    line-height: 1.5;
    max-height: 100px;
    overflow-y: auto;
    caret-color: var(--chat-accent);
  }
  .chat-input::placeholder { color: #3a2850; }
  .chat-input:disabled { opacity: 0.4; cursor: not-allowed; }
  .chat-send {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: var(--chat-accent);
    border: none;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
    flex-shrink: 0;
  }
  .chat-send:hover:not(:disabled) {
    background: #ff1a7b;
    box-shadow: 0 0 14px rgba(200,0,90,0.5);
  }
  .chat-send:disabled { opacity: 0.3; cursor: not-allowed; }

  /* ── Responsive ─────────────────────────────────── */
  @media (max-width: 600px) {
    .chat-window {
      width: calc(100vw - 16px);
      height: 80vh;
      right: 8px;
      bottom: 8px;
      border-radius: 10px;
    }
    .chat-trigger { right: 16px; bottom: 16px; }
    
    /* Prevenir auto-zoom en iOS al enfocar campos de texto */
    .chat-input { font-size: 16px; }
  }
</style>
