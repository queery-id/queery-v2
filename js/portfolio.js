/**
 * Queery.my.id V2 - Portfolio Filter
 * Handles project filtering by category
 */

class PortfolioFilter {
  constructor() {
    this.filterTabs = document.querySelectorAll('.filter-tab');
    this.projectCards = document.querySelectorAll('.project-card');
    this.activeFilter = 'all';

    this.init();
  }

  init() {
    this.filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        this.setFilter(filter);
      });
    });
  }

  setFilter(filter) {
    this.activeFilter = filter;

    // Update active tab
    this.filterTabs.forEach(tab => {
      if (tab.dataset.filter === filter) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    // Filter projects
    this.projectCards.forEach(card => {
      const category = card.dataset.category;

      if (filter === 'all' || category === filter) {
        card.style.display = '';
        card.style.animation = 'fadeIn 0.3s ease forwards';
      } else {
        card.style.display = 'none';
      }
    });
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  new PortfolioFilter();
});
