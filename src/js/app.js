const news = [
  {
    title: 'Δημοτικό Συμβούλιο: νέες δράσεις για το κέντρο',
    date: '2024-05-16',
    desc: 'Εγκρίθηκε πρόγραμμα πολιτιστικών δράσεων για την ενίσχυση της αγοράς.',
    tag: 'Κοινωνία',
  },
  {
    title: 'Φοιτητικό φεστιβάλ στον πεζόδρομο',
    date: '2024-05-18',
    desc: 'Μουσικά σχήματα και εργαστήρια από το ΔΠΘ γεμίζουν το κέντρο.',
    tag: 'Πολιτισμός',
  },
  {
    title: 'Νέα διαδρομή ποδηλάτου στη γειτονιά Ν. Σιδηροχωρίου',
    date: '2024-05-19',
    desc: 'Ξεκινά πιλοτικό έργο για πιο ασφαλείς μετακινήσεις.',
    tag: 'Κοινωνία',
  },
  {
    title: 'Ακαδημία ψηφιακών δεξιοτήτων για νέους',
    date: '2024-05-21',
    desc: 'Δωρεάν σεμινάρια τεχνολογίας από τοπικούς φορείς.',
    tag: 'Εκπαίδευση',
  },
];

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

const eventsGrid = document.getElementById('events');
const newsGrid = document.getElementById('news-grid');

const formatDate = (dateString) =>
  new Intl.DateTimeFormat('el-GR', {
    day: 'numeric',
    month: 'long',
  }).format(new Date(dateString));

news.forEach((item) => {
  const card = document.createElement('article');
  card.className = 'card news-card';
  card.innerHTML = `
    <div class="card-header">
      <span class="badge">${item.tag}</span>
      <time datetime="${item.date}">${formatDate(item.date)}</time>
    </div>
    <h3>${item.title}</h3>
    <p class="card-desc">${item.desc}</p>
    <div class="card-meta">
      <span>Komotini Press</span>
      <button class="link-btn">Διάβασε περισσότερα</button>
    </div>
  `;
  newsGrid.appendChild(card);
});

events.forEach((event) => {
  const card = document.createElement('article');
  card.className = 'card event-card';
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
  eventsGrid.appendChild(card);
});
  
