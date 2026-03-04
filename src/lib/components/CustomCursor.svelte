<script>
  import { onMount } from 'svelte';
  
  let cursor;
  let cursorRing;
  let ringX = 0;
  let ringY = 0;
  let targetX = 0;
  let targetY = 0;
  let rafId;
  let isHovering = false;
  
  onMount(() => {
    const handleMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      
      if (cursor) {
        cursor.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${isHovering ? 2.2 : 1})`;
      }
    };
    
    const animateRing = () => {
      ringX += (targetX - ringX) * 0.12;
      ringY += (targetY - ringY) * 0.12;
      
      if (cursorRing) {
        cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      
      rafId = requestAnimationFrame(animateRing);
    };
    
    // Hover effects
    const addHoverEffects = () => {
      const interactiveElements = document.querySelectorAll('a, button, [role="button"], .cursor-pointer, .service-card, .client-item, .course-item');
      
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
          isHovering = true;
          if (cursorRing) {
            cursorRing.style.width = '54px';
            cursorRing.style.height = '54px';
            cursorRing.style.borderColor = 'rgba(200,0,90,0.72)';
          }
        });
        
        el.addEventListener('mouseleave', () => {
          isHovering = false;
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
  class="fixed top-0 left-0 w-2.5 h-2.5 bg-[#FF2D8A] rounded-full pointer-events-none z-[9999] transition-transform duration-100 ease-out"
  style="box-shadow: 0 0 14px #FF2D8A, 0 0 28px #FF2D8A; transform: translate3d(-100px, -100px, 0);"
></div>

<div 
  bind:this={cursorRing}
  class="fixed top-0 left-0 w-[38px] h-[38px] border border-[#C8005A]/40 rounded-full pointer-events-none z-[9998] transition-all duration-200 ease-out"
  style="transform: translate3d(-100px, -100px, 0);"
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
