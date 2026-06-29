(function () {
  function initFilters() {
    document.querySelectorAll('.filters').forEach(function (filterGroup) {
      filterGroup.querySelectorAll('.chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          filterGroup.querySelectorAll('.chip').forEach(function (item) {
            item.classList.remove('active');
          });
          chip.classList.add('active');
        });
      });
    });
  }

  function initModals() {
    window.openModal = function (id) {
      const modal = document.getElementById(id);
      if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    };

    window.closeModal = function (id) {
      const modal = document.getElementById(id);
      if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    };

    document.querySelectorAll('.modal-bg').forEach(function (overlay) {
      overlay.addEventListener('click', function (event) {
        if (event.target === overlay) {
          window.closeModal(overlay.id);
        }
      });
    });
  }

  function initNotifications() {
    const markAllButton = document.querySelector('[data-mark-all-read]');
    if (!markAllButton) return;

    markAllButton.addEventListener('click', function () {
      document.querySelectorAll('.notif.unread').forEach(function (item) {
        item.classList.remove('unread');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFilters();
    initModals();
    initNotifications();
  });
})();
