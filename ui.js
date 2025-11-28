document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const links = document.querySelector('.nav__links');
    if (burger && links) {
    burger.addEventListener('click', () => {
  const open = links.style.display === 'flex';
    links.style.display = open ? 'none' : 'flex';
    burger.setAttribute('aria-expanded', String(!open));
});
}
});