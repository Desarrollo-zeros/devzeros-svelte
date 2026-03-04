<script>
  import { onMount } from 'svelte';
  
  let cursor;
  let cursorRing;
  let ringX = 0;
  let ringY = 0;
  let targetX = 0;
  let targetY = 0;
  let rafId;
  
  onMount(() => {
    const handleMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      
      if (cursor) {
        cursor.style.left = targetX + 'px';
        cursor.style.top = targetY + 'px';
      }
    };
    
    const animateRing = () => {
      ringX += (targetX - ringX) * 0.12;
      ringY += (targetY - ringY) * 0.12;
      
      if (cursorRing) {
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
      }
      
      rafId = requestAnimationFrame(animateRing);
    };
    
    // Hover effects
    const addHoverEffects = () => {
      const interactiveElements = document.querySelectorAll('a, button, .service-card, .client-item, .course-item');
      
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
          if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(2.2)';
          if (cursorRing) {
            cursorRing.style.width = '54px';
            cursorRing.style.height = '54px';
            cursorRing.style.borderColor = 'rgba(200,0,90,0.72)';
          }
        });
        
        el.addEventListener('mouseleave', () => {
          if (cursor) cursor.style.transform = 'translate(-50%, -50%) scale(1)';
          if (cursorRing) {
            cursorRing.style.width = '38px';
            cursorRing.style.height = '38px';
            cursorRing.style.borderColor = 'rgba(200,0,90,0.42)';
          }
        });
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    rafId = requestAnimationFrame(animateRing);
    
    setTimeout(addHoverEffects, 100);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  });
</script>

<!-- Custom Cursor -->
<div 
  bind:this={cursor}
  class="fixed w-2.5 h-2.5 bg-[#FF2D8A] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100"
  style="box-shadow: 0 0 14px #FF2D8A, 0 0 28px #FF2D8A;"
></div>

<div 
  bind:this={cursorRing}
  class="fixed w-[38px] h-[38px] border border-[#C8005A]/40 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-200"
></div>

<style>
  :global(body) {
    cursor: none !important;
  }
  
  :global(a, button, [role="button"], input, textarea, select, .cursor-pointer) {
    cursor: none !important;
  }
  
  @media (pointer: coarse) {
    :global(body),
    :global(a, button, [role="button"], input, textarea, select) {
      cursor: auto !important;
    }
    
    div {
      display: none !important;
    }
  }
</style>
