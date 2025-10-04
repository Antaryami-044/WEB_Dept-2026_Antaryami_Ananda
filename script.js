document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Element References ---
  const darkToggle = document.getElementById('darkToggle');
  const navToggle = document.getElementById('navToggle');
  const navContent = document.getElementById('navContent');
  const searchInput = document.getElementById('q');
  const eventList = document.getElementById('eventList');
  const stats = document.getElementById('stats');

  let allEvents = [];


  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      darkToggle.setAttribute('aria-pressed', 'true');
    } else {
      document.documentElement.removeAttribute('data-theme');
      darkToggle.setAttribute('aria-pressed', 'false');
    }
  };

  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  };

  // Initialize theme on page load
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));


  const toggleNav = () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navContent.classList.toggle('is-open');
  };

  // --- Event Handling ---
  const renderEvents = (events) => {

    eventList.innerHTML = '';

    if (events.length === 0) {
      stats.textContent = 'No events found.';
      return;
    }

    stats.textContent = `Showing ${events.length} event${events.length > 1 ? 's' : ''}.`;

    events.forEach(event => {
      const li = document.createElement('li');
      li.className = 'event-card';
      li.setAttribute('aria-expanded', 'false');

      // Format date for better readability
      const eventDate = new Date(event.date + 'T00:00:00');
      const formattedDate = eventDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });

      li.innerHTML = `
        <button class="card-header" aria-controls="card-body-${event.id}">
          <div class="card-info">
            <p class="card-title">${event.title}</p>
            <span class="card-club">${event.club}</span>
          </div>
          <span class="card-date">${formattedDate}</span>
        </button>
        <div class="card-body" id="card-body-${event.id}">
          <div>
            <p class="card-desc">${event.desc}</p>
          </div>
        </div>
      `;
      eventList.appendChild(li);
    });
  };

  const filterEvents = () => {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = allEvents.filter(event =>
      event.title.toLowerCase().includes(query) ||
      event.club.toLowerCase().includes(query)
    );
    renderEvents(filtered);
  };

  // Fetch events from JSON file
  const fetchEvents = async () => {
    try {
      const response = await fetch('events.json');
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      allEvents = await response.json();
      renderEvents(allEvents);
    } catch (error) {
      console.error("Could not fetch events:", error);
      stats.textContent = 'Failed to load events.';
    }
  };


  const handleCardClick = (e) => {
    const cardHeader = e.target.closest('.card-header');
    if (!cardHeader) return;

    const card = cardHeader.parentElement;
    const isExpanded = card.getAttribute('aria-expanded') === 'true';

    const openCard = eventList.querySelector('[aria-expanded="true"]');
    if (openCard && openCard !== card) {
      openCard.setAttribute('aria-expanded', 'false');
    }

    // Toggle the clicked card
    card.setAttribute('aria-expanded', !isExpanded);
  };

  // --- Event Listeners ---
  darkToggle.addEventListener('click', toggleTheme);
  navToggle.addEventListener('click', toggleNav);
  searchInput.addEventListener('input', filterEvents);
  eventList.addEventListener('click', handleCardClick);

  fetchEvents();
});