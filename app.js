const events = [
  {
    title: 'Θρακικό Φεστιβάλ',
    date: '2024-05-20',
    desc: 'Μουσική & χοροί με συμμετοχές από όλη τη Θράκη.',
    location: 'Κεντρική Πλατεία',
    category: 'Μουσική',
  },
  {
    title: 'Komotini Tech Meetup',
    date: '2024-06-10',
    desc: 'Web, Drupal & AI talks για την τοπική κοινότητα.',
    location: 'Δημοτική Βιβλιοθήκη',
    category: 'Τεχνολογία',
  },
  {
    title: 'Street Food Fiesta',
    date: '2024-07-05',
    desc: 'Τοπικές γεύσεις, street chefs και live cooking.',
    location: 'Πάρκο Αγίας Παρασκευής',
    category: 'Γαστρονομία',
  },
  {
    title: 'Family Art Day',
    date: '2024-07-12',
    desc: 'Δημιουργικά εργαστήρια για παιδιά & γονείς.',
    location: 'Πολυχώρος ΧΑΝΘ',
    category: 'Οικογένεια',
  },
];

const main = document.getElementById('events');

const formatDate = (dateString) =>
  new Intl.DateTimeFormat('el-GR', {
    day: 'numeric',
    month: 'long',
  }).format(new Date(dateString));

events.forEach((event) => {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <div class="card-header">
      <span class="badge">${event.category}</span>
      <time datetime="${event.date}">${formatDate(event.date)}</time>
    </div>
    <h3>${event.title}</h3>
    <p class="card-desc">${event.desc}</p>
    <div class="card-meta">
      <span>${event.location}</span>
      <button class="link-btn">Κράτηση θέσης</button>
    </div>
  `;
  main.appendChild(card);
});
  
