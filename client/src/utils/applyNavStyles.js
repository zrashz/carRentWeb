/**
 * This utility applies custom styles directly to navigation elements
 * Use this if CSS alone isn't working
 */
export function applyNavbarStyles() {
  // Wait for DOM to be ready
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      // Apply styles to all navbar links
      const navLinks = document.querySelectorAll('nav a, header a, .navbar a');
      
      navLinks.forEach(link => {
        // Basic nav styling
        link.style.color = '#350202';
        link.style.fontSize = '22px';
        link.style.fontWeight = '900';
        link.style.textTransform = 'uppercase';
        link.style.padding = '0.5rem 1rem';
        
        // Find "List Cars" or similar link by text content
        if (link.textContent.toLowerCase().includes('list') || 
            link.textContent.toLowerCase().includes('car') ||
            link.href.includes('list') || 
            link.href.includes('cars')) {
          link.style.backgroundColor = '#350202';
          link.style.color = 'white';
          link.style.padding = '10px 20px';
          link.style.borderRadius = '8px';
          link.style.margin = '0 10px';
          link.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
        }
      });
    }, 500); // Small delay to ensure all elements are loaded
  });
}
