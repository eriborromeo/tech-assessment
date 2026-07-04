/**
 * Product Card - Variant Swatch Interactions
 * Handles clicking variant swatches to update product images and styling
 */

document.addEventListener('DOMContentLoaded', function() {
  initializeProductCards();
});

function initializeProductCards() {
  const productCards = document.querySelectorAll('.product-card-wrapper');
  
  productCards.forEach(card => {
    const swatches = card.querySelectorAll('.product-card-swatch');
    const mainImage = card.querySelector('.product-card-main-image');
    
    if (!mainImage || swatches.length === 0) return;
    
    // Add click handlers to each swatch
    swatches.forEach((swatch, index) => {
      swatch.addEventListener('click', function(e) {
        e.preventDefault();
        handleSwatchClick(this, mainImage, swatches);
      });
      
      // Add keyboard support
      swatch.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSwatchClick(this, mainImage, swatches);
        }
      });
    });
  });
}

function handleSwatchClick(clickedSwatch, mainImage, allSwatches) {
  // Get the new image URL
  const newImageUrl = clickedSwatch.getAttribute('data-variant-image');
  if (!newImageUrl) return;
  
  // Update active class on swatches
  allSwatches.forEach(swatch => {
    swatch.classList.remove('active');
  });
  clickedSwatch.classList.add('active');
  
  // Update secondary (hover) image if it exists
  const card = clickedSwatch.closest('.product-card-wrapper');
  if (card) {
    const secondaryImage = card.querySelector('.product-card-secondary-image');
    const newSecondaryUrl = clickedSwatch.getAttribute('data-secondary-image');
    if (secondaryImage && newSecondaryUrl) {
      secondaryImage.src = newSecondaryUrl;
    }
  }
  
  // Preload and update main image
  const tempImg = new Image();
  tempImg.onload = function() {
    mainImage.style.opacity = '0.7';
    mainImage.style.transition = 'opacity 0.3s ease-in-out';
    
    setTimeout(() => {
      mainImage.src = newImageUrl;
      mainImage.style.opacity = '1';
    }, 150);
  };
  tempImg.onerror = function() {
    mainImage.src = newImageUrl;
  };
  tempImg.src = newImageUrl;
}

// Handle dynamic product cards added to DOM
if (typeof MutationObserver !== 'undefined') {
  const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.addedNodes.length) {
        mutation.addedNodes.forEach(function(node) {
          if (node.nodeType === 1) {
            if (node.classList && node.classList.contains('product-card-wrapper')) {
              initializeProductCards();
            } else if (node.querySelectorAll) {
              const newCards = node.querySelectorAll('.product-card-wrapper');
              if (newCards.length > 0) {
                initializeProductCards();
              }
            }
          }
        });
      }
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}