const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const formulaire = document.getElementById('formulaire');
const saisie = document.getElementById('saisie');
const titre = document.getElementById('titre');
const message = document.getElementById('message');
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

let largeur, hauteur, debut = null;

function redimensionner() {
  const ratio = window.devicePixelRatio || 1;
  largeur = window.innerWidth;
  hauteur = window.innerHeight;
  canvas.width = largeur * ratio;
  canvas.height = hauteur * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener('resize', redimensionner);
redimensionner();

// Équation paramétrique du cœur
function pointCoeur(t) {
  return {
    x: 16 * Math.sin(t) ** 3,
    y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
  };
}

// Chaque particule a sa place dans le cœur et part d'un point au hasard
const particules = Array.from({ length: 1400 }, (_, i) => {
  const t = Math.random() * Math.PI * 2;
  const profondeur = i < 700 ? 1 : Math.sqrt(Math.random());
  const p = pointCoeur(t);
  return {
    x: p.x * profondeur, y: p.y * profondeur,
    dx: Math.random() - 0.5, dy: Math.random() - 0.5,
    taille: Math.random() * 1.8 + 0.6,
    couleur: ['#ff4d79', '#ff7a9c', '#ffb3c4', '#e0245e'][i % 4]
  };
});

function dessiner(temps) {
  ctx.clearRect(0, 0, largeur, hauteur);
  if (debut !== null) {
    const avance = calme ? 1 : Math.min((temps - debut) / 2200, 1);
    const douceur = 1 - (1 - avance) ** 3;
    const battement = calme ? 1 : 1 + 0.06 * Math.max(0, Math.sin(temps / 180)) ** 4 * avance;
    const echelle = Math.min(largeur / 40, hauteur / 60) * battement;
    for (const p of particules) {
      const cibleX = largeur / 2 + p.x * echelle;
      const cibleY = hauteur * 0.34 + p.y * echelle;
      const departX = largeur / 2 + p.dx * largeur * 1.4;
      const departY = hauteur / 2 + p.dy * hauteur * 1.4;
      ctx.fillStyle = p.couleur;
      ctx.beginPath();
      ctx.arc(departX + (cibleX - departX) * douceur,
              departY + (cibleY - departY) * douceur, p.taille, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  requestAnimationFrame(dessiner);
}
requestAnimationFrame(dessiner);

// Accepte « Je t'aime », « je t’aime ! », « JE TAIME », etc.
const nettoyer = texte => texte.toLowerCase().replace(/[^a-z]/g, '');

formulaire.addEventListener('submit', e => {
  e.preventDefault();
  if (nettoyer(saisie.value) === 'jetaime') {
    debut = performance.now();
    titre.textContent = 'Je t’aime';
    message.textContent = 'Mon amour, je veux juste que tu saches que je t’aime énormément. Tu es ma plus belle pensée, mon sourire au quotidien et la personne que mon coeur choisit chaque jour. Je ne demande pas grand-chose à la vie, juste de continuer à t’aimer et de te garder près de moi. Tu es précieuse à mes yeux. Je t’aime mon coeur.';
    saisie.value = '';
    saisie.blur();
  } else {
    message.textContent = 'Écris exactement « je t’aime ».';
  }
});
