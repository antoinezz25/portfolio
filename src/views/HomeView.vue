<script setup>
import { onMounted } from 'vue'
import StoryScroll from '../components/story/StoryScroll.vue'
import ContactForm from '../components/ContactForm.vue'
import { profile } from '../data/profile'
import { skillGroups, softSkills, languages } from '../data/skills'
import { icons, softIcons } from '../data/icons'
import { asset } from '../data/asset'
import { veille } from '../data/veille'

// les logos trop sombres pour le fond noir passent en blanc cassé
function logoColor(key) {
  const h = icons[key].hex
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.3 ? '#e8e8e8' : h
}

onMounted(() => (document.title = 'Antoine Duarte — Développeur data, BI et IA | Portfolio'))

</script>

<template>
  <!-- Accueil + les 4 projets principaux, racontés au défilement -->
  <StoryScroll />

  <!-- ========== À propos ========== -->
  <section id="a-propos" class="section container" aria-labelledby="t-apropos">
    <header class="sec-head">
      <p class="kicker">À propos</p>
      <h2 id="t-apropos" class="sec-title">Qui je suis</h2>
      <p class="sec-lead">Étudiant en 3<sup>e</sup> année de BUT Informatique, passionné par la donnée et l’IA.</p>
    </header>

    <div class="about">
      <div class="card about__text rise">
        <p>
          Ce qui me plaît, c’est de <strong>partir de données brutes et d’en faire quelque chose d’utile</strong> :
          une alerte, un tableau de bord, une prévision.
        </p>
        <p>
          J’ai découvert ce métier pendant mon <strong>stage à la DSIN de l’Université Marie et Louis Pasteur</strong>,
          où j’ai construit un flux de données utilisé chaque jour par une application de santé étudiante.
        </p>
        <p>
          Je suis <strong>rigoureux et autonome</strong>, mais j’aime travailler en équipe et partager une solution dès
          que je la trouve. Face à un bug tenace, je garde mon calme et je cherche méthodiquement.
        </p>
      </div>

      <div class="about__side">
        <div class="card rise">
          <h3 class="card__title">Formation</h3>
          <p><strong>BUT Informatique</strong></p>
          <p class="muted small">IUT Nord Franche-Comté, Belfort · 2024 à 2027</p>
          <p class="fact-gap"><strong>Bac général, mention bien</strong></p>
          <p class="muted small">Maths et NSI · 2024</p>
        </div>
        <div class="card rise">
          <h3 class="card__title">Langues</h3>
          <p class="chips">
            <span v-for="l in languages" :key="l.name" class="chip">{{ l.name }} · {{ l.level }}</span>
          </p>
        </div>
        <div class="card rise">
          <h3 class="card__title">Hors du clavier</h3>
          <p class="small">8 ans de football en club, jeux vidéo d’aventure, de rôle et de gestion.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ========== Compétences ========== -->
  <section id="competences" class="section container" aria-labelledby="t-comp">
    <header class="sec-head">
      <p class="kicker">Compétences</p>
      <h2 id="t-comp" class="sec-title">Ce que je sais faire</h2>
      <p class="sec-lead">Les outils que j’utilise, et les projets où je m’en suis servi.</p>
    </header>

    <div class="skills">
      <section v-for="g in skillGroups" :key="g.name" class="card skills__group rise" :aria-labelledby="`sk-${g.name}`">
        <h3 :id="`sk-${g.name}`" class="card__title">{{ g.title }}</h3>
        <ul class="skills__list">
          <li v-for="it in g.items" :key="it.name" class="skill">
            <svg v-if="it.icon" class="skill__logo" viewBox="0 0 24 24" aria-hidden="true" :style="{ color: logoColor(it.icon) }">
              <path :d="icons[it.icon].path" fill="currentColor" />
            </svg>
            <img v-else class="skill__logo" :src="asset(`img/logos/${it.logo}`)" alt="" width="26" height="26" loading="lazy" />
            <span class="skill__text">
              <span class="skill__name">{{ it.name }}</span>
              <span class="skill__used">
                <template v-for="(u, k) in it.used" :key="u[0]">
                  <RouterLink v-if="u[1]" :to="`/projets/${u[1]}`">{{ u[0] }}</RouterLink>
                  <span v-else>{{ u[0] }}</span>
                  <span v-if="k < it.used.length - 1" aria-hidden="true"> · </span>
                </template>
              </span>
            </span>
          </li>
        </ul>
        <p class="skills__more"><span class="muted">Aussi :</span> {{ g.more.join(' · ') }}</p>
      </section>
    </div>

    <h3 class="sub">Savoir-être</h3>
    <ul class="soft-skills">
      <li v-for="s in softSkills" :key="s.name" class="soft rise">
        <svg class="soft__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="softIcons[s.name]" />
        <div>
          <p class="soft__name">{{ s.name }}</p>
          <p class="soft__proof">{{ s.proof }}</p>
        </div>
      </li>
    </ul>
  </section>

  <!-- ========== Veille ========== -->
  <section id="veille" class="section container" aria-labelledby="t-veille">
    <header class="sec-head">
      <p class="kicker">Veille</p>
      <h2 id="t-veille" class="sec-title">Ce que j’apprends</h2>
      <p class="sec-lead">Les sites où je suis l’actualité de l’IA et de la data, chaque semaine.</p>
    </header>
    <div class="veille">
      <div v-for="g in veille" :key="g.title" class="card rise">
        <h3 class="card__title">{{ g.title }}</h3>
        <ul class="veille__list">
          <li v-for="src in g.sources" :key="src.url">
            <a :href="src.url" target="_blank" rel="noopener">{{ src.name }}<span class="sr-only"> (nouvel onglet)</span></a>
            <p class="muted small">{{ src.note }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- ========== Contact ========== -->
  <section id="contact" class="section container" aria-labelledby="t-contact">
    <header class="sec-head">
      <p class="kicker">Contact</p>
      <h2 id="t-contact" class="sec-title">Me contacter</h2>
      <p class="sec-lead">Une question sur un projet, ou envie d’échanger sur la data et l’IA ? Je vous réponds rapidement.</p>
    </header>

    <div class="contact">
      <dl class="card contact__list rise">
        <div><dt class="muted small">E-mail</dt><dd><a :href="`mailto:${profile.email}`">{{ profile.email }}</a></dd></div>
        <div><dt class="muted small">GitHub</dt><dd><a :href="profile.github" target="_blank" rel="noopener">github.com/{{ profile.githubUser }}</a></dd></div>
        <div><dt class="muted small">CV</dt><dd><a :href="profile.cv" download>Télécharger mon CV (PDF)</a></dd></div>
        <div><dt class="muted small">Lieu</dt><dd>{{ profile.location }} · permis B</dd></div>
      </dl>
      <div class="card rise"><ContactForm /></div>
    </div>
  </section>
</template>

<style scoped>
/* À propos */
.about { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 20px; align-items: start; }
.about__text { font-size: 18px; padding: 32px; }
.about__text p + p { margin-top: 1em; }
.about__side { display: grid; gap: 16px; }
.fact-gap { margin-top: 12px; }
@media (max-width: 900px) {
  .about { grid-template-columns: 1fr; }
}
@media (max-width: 520px) {
}

/* Compétences : 3 cartes, l'essentiel avec logo, le reste en une ligne */
.skills { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: start; }
@media (max-width: 960px) { .skills { grid-template-columns: 1fr; } }
.skills__list { display: grid; gap: 14px; }
.skill { display: flex; align-items: center; gap: 12px; }
.skill__logo { flex: none; width: 26px; height: 26px; }
.skill__text { display: flex; flex-direction: column; min-width: 0; }
.skill__name { font-weight: 600; line-height: 1.3; }
.skill__used { font-size: 13px; color: var(--muted); }
.skill__used a { color: var(--muted); text-decoration-color: var(--line); }
.skill__used a:hover { color: var(--accent); }
.skills__more { margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--line); font-size: 14px; }
.sub { font-size: 22px; margin: 48px 0 16px; }
.soft-skills { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
@media (max-width: 1100px) { .soft-skills { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.soft {
  position: relative;
  padding: 22px 18px;
  background: var(--surface);
  border: 1px solid var(--line);
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.soft:hover { border-color: var(--accent); transform: translateY(-2px); }
.soft__icon {
  width: 46px;
  height: 46px;
  padding: 10px;
  margin-bottom: 16px;
  color: var(--accent);
  background: rgba(91, 116, 255, 0.12);
  transition: background 0.2s ease, color 0.2s ease;
}
.soft:hover .soft__icon { background: var(--accent); color: #000; }
.soft__name { font-family: var(--font-display); font-size: 18px; margin-bottom: 6px; }
.soft__proof { font-size: 14px; color: var(--muted); line-height: 1.5; }
@media (max-width: 520px) {
  .about__text { padding: 22px 18px; font-size: 16px; }
}
@media (max-width: 700px) {
  .soft-skills { grid-template-columns: 1fr; gap: 8px; }
  .soft { display: flex; gap: 14px; align-items: flex-start; padding: 14px; }
  .soft__icon { flex: none; width: 40px; height: 40px; padding: 9px; margin: 0; }
  .soft__name { font-size: 16px; margin-bottom: 2px; }
}

/* Veille */
.veille { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: start; }
@media (max-width: 900px) { .veille { grid-template-columns: 1fr; } }
.veille__list li { padding: 10px 0; border-top: 1px solid var(--line); }
.veille__list li:first-child { border-top: 0; padding-top: 0; }
.veille__list a { font-weight: 600; }

/* Contact */
.contact { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: 16px; align-items: start; }
@media (max-width: 860px) { .contact { grid-template-columns: 1fr; } }
.contact__list { margin: 0; display: grid; gap: 18px; }
.contact__list dd { margin: 2px 0 0; word-break: break-word; }
</style>
