const menu = document.querySelector('.menu');
const navigation = document.getElementById('navigation');
const mobile = window.matchMedia('(max-width: 760px)');

function setMenu(open) {
  menu.hidden = !mobile.matches;
  menu.setAttribute('aria-expanded', String(open));
  navigation.dataset.collapsed = String(mobile.matches && !open);
}
setMenu(false);
mobile.addEventListener('change', () => setMenu(false));
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.querySelector('.header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const calendar = document.querySelector('.booking');
const loadCalendar = calendar.querySelector('.inline-booking');
loadCalendar.hidden = false;
loadCalendar.addEventListener('click', () => {
  const iframe = document.createElement('iframe');
  iframe.title = 'Calendly-Kalender für das AVGS-Erstgespräch';
  iframe.src = calendar.dataset.bookingUrl + '?hide_event_type_details=1';
  iframe.tabIndex = 0;
  calendar.append(iframe);
  loadCalendar.hidden = true;
  iframe.focus();
}, { once: true });
