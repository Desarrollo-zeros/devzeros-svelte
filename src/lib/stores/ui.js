import { writable, derived } from 'svelte/store';

// Cursor position store
export const cursorPosition = writable({ x: 0, y: 0 });

// Scroll position store
export const scrollPosition = writable(0);

// Active section store
export const activeSection = writable('inicio');

// Mobile menu state
export const mobileMenuOpen = writable(false);

// Terminal running state
export const terminalRunning = writable(false);

// Intersection observer store for animations
export function createIntersectionObserver(options = {}) {
  const { threshold = 0.1, rootMargin = '0px' } = options;
  const elements = writable(new Set());
  const visibleElements = writable(new Set());
  
  let observer;
  
  if (typeof window !== 'undefined') {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        visibleElements.update(set => {
          if (entry.isIntersecting) {
            set.add(entry.target);
          }
          return set;
        });
      });
    }, { threshold, rootMargin });
  }
  
  return {
    elements,
    visibleElements,
    observe: (element) => {
      if (observer && element) {
        observer.observe(element);
        elements.update(set => set.add(element));
      }
    },
    unobserve: (element) => {
      if (observer && element) {
        observer.unobserve(element);
        elements.update(set => {
          set.delete(element);
          return set;
        });
      }
    },
    disconnect: () => {
      if (observer) {
        observer.disconnect();
      }
    }
  };
}

// Counter animation store
export function createCounter(target, duration = 2000) {
  const { subscribe, set } = writable(0);
  
  let animationId;
  let startTime;
  
  function animate(currentTime) {
    if (!startTime) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function (ease-out)
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easeOut * target);
    
    set(current);
    
    if (progress < 1) {
      animationId = requestAnimationFrame(animate);
    } else {
      set(target);
    }
  }
  
  return {
    subscribe,
    start: () => {
      startTime = null;
      animationId = requestAnimationFrame(animate);
    },
    stop: () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    },
    reset: () => set(0)
  };
}

// Stats store
export const stats = writable([
  { id: 'years', value: 0, target: 10, suffix: '+', label: 'Años de exp.' },
  { id: 'clients', value: 0, target: 15, suffix: '+', label: 'Clientes' },
  { id: 'custom', value: 0, target: 100, suffix: '%', label: 'A Medida' }
]);
