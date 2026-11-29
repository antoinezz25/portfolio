// Compétences : une tuile par technologie, avec son logo et les projets où je l'ai utilisée.
// icon = clé dans icons.js (logo d'une couleur) ou logo = fichier de public/img/logos (logo officiel en couleurs) ; used = [nom court du projet, slug de sa page ou null]

const STAGE = ['Stage', 'stage-dsin']
const GP = ['GP Explorer', 'gp-explorer']
const AQUA = ['Centre aquatique', 'centre-aquatique']
const ZOMBIE = ['Survie zombie', 'fps-zombie']
const BOUTIQUE = ['Boutique', null]
const OAUTH = ['OAuth', null]

export const skillGroups = [
  {
    name: 'data',
    title: 'Données & BI',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql', used: [STAGE, GP] },
      { name: 'MongoDB', icon: 'mongodb', used: [AQUA, OAUTH] },
      { name: 'Talend / Talaxie', icon: 'talend', used: [STAGE] },
      { name: 'Business Objects', icon: 'sap', used: [STAGE] },
      { name: 'QlikSense', icon: 'qlik', used: [STAGE] },
    ],
    more: ['SQL', 'MySQL', 'Merise (MCD / MLD)'],
  },
  {
    name: 'dev',
    title: 'Développement',
    items: [
      { name: 'Java', logo: 'java.svg', used: [AQUA, STAGE] },
      { name: 'Python', icon: 'python', used: [AQUA, BOUTIQUE] },
      { name: 'JavaScript · Node.js', icon: 'nodedotjs', used: [GP, AQUA] },
      { name: 'Vue.js', icon: 'vuedotjs', used: [GP, ['Ce portfolio', null]] },
      { name: 'C# · Unity', logo: 'csharp.svg', used: [ZOMBIE] },
    ],
    more: ['HTML / CSS', 'Express', 'Flask', 'scikit-learn', 'C'],
  },
  {
    name: 'outils',
    title: 'Outils & méthodes',
    items: [
      { name: 'Git · GitHub', icon: 'git', used: [['Tous les projets', null]] },
      { name: 'Docker', icon: 'docker', used: [AQUA, STAGE] },
      { name: 'Jenkins', icon: 'jenkins', used: [AQUA] },
      { name: 'Swagger', icon: 'swagger', used: [STAGE, GP] },
    ],
    more: ['Cucumber', 'Selenium', 'Méthodes agiles', 'Gantt'],
  },
]

export const softSkills = [
  { name: 'Rigueur', proof: 'Documentation technique en LaTeX pour que mon travail puisse être repris.' },
  { name: 'Autonomie', proof: 'Montée en compétence seul sur Pégase, un système d’information que je ne connaissais pas.' },
  { name: 'Travail en équipe', proof: 'Quatre projets à 2, 4 ou 5 personnes, avec Git et des revues régulières.' },
  { name: 'Communication', proof: 'Présentation de mon flux devant l’équipe et partage de solutions par écrit.' },
  { name: 'Calme', proof: 'Face à une API qui refuse les connexions : on analyse, on ne panique pas.' },
]

export const languages = [
  { name: 'Anglais', level: 'B2' },
  { name: 'Espagnol', level: 'B1' },
  { name: 'Portugais', level: 'Notions' },
]
