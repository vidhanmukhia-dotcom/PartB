
document.addEventListener('DOMContentLoaded', function () {

  'use strict';

  // =========================================
  // MOBILE NAVIGATION
  // =========================================

  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.navlinks');

  if (menuToggle && navigation) {

    menuToggle.addEventListener('click', function () {

      const isOpen = navigation.classList.toggle('open');

      menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
      );

      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );

    });

  }

  // =========================================
  // FOOD SEARCH AND FILTERING
  // =========================================

  const searchInput = document.getElementById('offer-search');
  const foodType = document.getElementById('food-type');
  const area = document.getElementById('area');

  const filterForm = document.getElementById('offer-filter-form');

  const resetButton = document.getElementById('reset-filter');
  const resetAgainButton = document.getElementById('reset-filter-again');

  const status = document.getElementById('offer-status');
  const offerList = document.getElementById('offer-list');
  const noResults = document.getElementById('no-results');

  const selectionStatus =
    document.getElementById('selection-status');

  const offers = Array.from(
    document.querySelectorAll('#offer-list .offer')
  );

  function normalise(value) {

    return String(value || '')
      .trim()
      .toLowerCase();

  }

  function filterOffers() {

    if (!status || !offerList) return;

    const keyword = normalise(
      searchInput ? searchInput.value : ''
    );

    const selectedType = normalise(
      foodType ? foodType.value : ''
    );

    const selectedArea = normalise(
      area ? area.value : ''
    );

    let visibleCount = 0;

    offers.forEach(function (offer) {

      const searchContent = normalise(
        (offer.dataset.search || '') +
        ' ' +
        offer.textContent
      );

      const offerType = normalise(offer.dataset.type);
      const offerArea = normalise(offer.dataset.area);

      const matchesKeyword =
        !keyword || searchContent.includes(keyword);

      const matchesType =
        !selectedType || offerType === selectedType;

      const matchesArea =
        !selectedArea || offerArea === selectedArea;

      const visible =
        matchesKeyword &&
        matchesType &&
        matchesArea;

      offer.hidden = !visible;

      if (visible) {
        visibleCount++;
      }

    });

    // Update result counter.

    status.textContent =
      'Showing ' + visibleCount +
      ' illustrative offer' +
      (visibleCount === 1 ? '.' : 's.');

    // Display the empty state.

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }

    offerList.hidden = visibleCount === 0;

    // Clear old selection feedback.

    if (selectionStatus) {

      selectionStatus.hidden = true;
      selectionStatus.textContent = '';

    }

  }

  // =========================================
  // SEARCH SUBMISSION
  // =========================================

  if (filterForm) {

    filterForm.addEventListener('submit', function (event) {

      event.preventDefault();

      filterOffers();

    });

  }

  // Live keyword search.

  if (searchInput) {

    searchInput.addEventListener('input', filterOffers);

  }

  // Automatic category and area filtering.

  [foodType, area].forEach(function (element) {

    if (element) {

      element.addEventListener('change', filterOffers);

    }

  });

  // =========================================
  // CLEAR FILTERS
  // =========================================

  function clearFilters() {

    if (searchInput) searchInput.value = '';

    if (foodType) foodType.value = '';

    if (area) area.value = '';

    filterOffers();

    if (searchInput) {
      searchInput.focus();
    }

  }

  if (resetButton) {

    resetButton.addEventListener(
      'click',
      clearFilters
    );

  }

  if (resetAgainButton) {

    resetAgainButton.addEventListener(
      'click',
      clearFilters
    );

  }

  // =========================================
  // OFFER SELECTION FEEDBACK
  // =========================================

  document.querySelectorAll('.reserve').forEach(function (button) {

    button.addEventListener('click', function () {

      const offerName =
        button.dataset.offer || 'Example food offer';

      if (!selectionStatus) return;

      selectionStatus.textContent =
        offerName +
        ' selected as a demonstration. ' +
        'This does not create a reservation, order or payment.';

      selectionStatus.hidden = false;

      selectionStatus.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });

    });

  });

  // =========================================
  // BUSINESS INTEREST FORM
  // =========================================

  const businessForm =
    document.getElementById('business-form');

  const businessStatus =
    document.getElementById('biz-status');

  if (businessForm && businessStatus) {

    businessForm.addEventListener('submit', function (event) {

      event.preventDefault();

      businessStatus.textContent =
        'Thank you for your interest in BiteEco. ' +
        'This demonstration form does not send or store your information.';

      businessForm.reset();

    });

  }

  // =========================================
  // CONTACT FORM
  // =========================================

  const contactForm =
    document.getElementById('contact-form');

  const contactStatus =
    document.getElementById('contact-status');

  if (contactForm && contactStatus) {

    contactForm.addEventListener('submit', function (event) {

      event.preventDefault();

      contactStatus.textContent =
        'Thank you for your enquiry. ' +
        'This demonstration form is not connected to a messaging service. ' +
        'Your message has not been sent.';

      contactForm.reset();

    });

  }

  // =========================================
  // ACCOUNT FORM
  // =========================================

  const accountForm =
    document.getElementById('account-form');

  const accountStatus =
    document.getElementById('account-status');

  if (accountForm && accountStatus) {

    accountForm.addEventListener('submit', function (event) {

      event.preventDefault();

      accountStatus.textContent =
        'This is an account demonstration. ' +
        'Authentication and account creation are not connected.';

      accountForm.reset();

    });

  }

  // =========================================
  // NEWSLETTER FORM
  // =========================================

  const newsletterForm =
    document.getElementById('newsletter-form');

  const newsletterStatus =
    document.getElementById('newsletter-status');

  if (newsletterForm && newsletterStatus) {

    newsletterForm.addEventListener('submit', function (event) {

      event.preventDefault();

      newsletterStatus.textContent =
        'Thank you for your interest! ' +
        'This demonstration newsletter does not send or store subscriptions.';

      newsletterForm.reset();

    });

  }

  // =========================================
  // INITIALISE FOOD LISTINGS
  // =========================================

  if (offers.length > 0) {

    filterOffers();

  }

  // =========================================
  // AUTOMATIC FOOTER YEAR
  // =========================================

  document.querySelectorAll('[data-current-year]').forEach(
    function (element) {

      element.textContent = new Date().getFullYear();

    }
  );

});

