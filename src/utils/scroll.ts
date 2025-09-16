// Smooth scroll utilities with sticky header offset

const HEADER_HEIGHT = 140; // Approximate header height including social bar

export function scrollToElement(elementId: string): void {
  const element = document.getElementById(elementId);
  if (!element) {
    console.warn(`Element with id "${elementId}" not found`);
    return;
  }

  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - HEADER_HEIGHT;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
}

export function scrollToTop(): void {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Handle hash changes on page load
export function handleInitialHash(): void {
  const hash = window.location.hash;
  if (hash) {
    const elementId = hash.substring(1); // Remove the #
    // Delay to ensure page is fully loaded
    setTimeout(() => {
      scrollToElement(elementId);
    }, 500);
  }
}

// Smooth scroll for anchor links
export function setupSmoothScrolling(): void {
  // Handle initial hash on page load
  handleInitialHash();

  // Handle hash changes
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash;
    if (hash) {
      const elementId = hash.substring(1);
      scrollToElement(elementId);
    }
  });

  // Handle anchor links
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const link = target.closest('a[href^="#"]') as HTMLAnchorElement;
    
    if (link && link.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      const elementId = link.getAttribute('href')?.substring(1);
      if (elementId) {
        scrollToElement(elementId);
        // Update URL without triggering navigation
        window.history.pushState(null, '', `#${elementId}`);
      }
    }
  });
}