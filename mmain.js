const tabs = document.querySelectorAll('.tab');
const map = document.getElementById('map');

const maps = {
  schel: "https://www.google.com/maps/embed?pb=!1m18!...vosxod",
  vertel: "https://www.google.com/maps/embed?pb=!1m18!...parus",
  krasn: "https://www.google.com/maps/embed?pb=!1m18!...ryabinushka",
  diur: "https://www.google.com/maps/embed?pb=!1m18!...pelys"
};

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    map.src = maps[tab.dataset.map];
  });
});
