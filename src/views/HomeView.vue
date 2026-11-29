<script setup>
import { onMounted } from 'vue'
import StoryScroll from '../components/story/StoryScroll.vue'
import ContactForm from '../components/ContactForm.vue'
import { profile } from '../data/profile'
import { skillGroups, softSkills } from '../data/skills'
import { icons, softIcons, lineIcons } from '../data/icons'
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
      <section v-for="(g, gi) in veille" :key="g.title" class="card veille__group rise" :aria-labelledby="`v-${gi}`">
        <h3 :id="`v-${gi}`" class="veille__title">{{ g.title }}</h3>
        <ul class="veille__list">
          <li v-for="src in g.sources" :key="src.url">
            <a :href="src.url" target="_blank" rel="noopener" class="source plain">
              <img class="source__badge" :src="asset(`img/veille/${src.favicon}`)" alt="" width="32" height="32" loading="lazy" />
              <span class="source__text">
                <span class="source__name">{{ src.name }}<span class="sr-only"> (nouvel onglet)</span></span>
                <span class="source__note">{{ src.note }}</span>
              </span>
              <svg class="source__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="lineIcons['arrow-up-right']" />
            </a>
          </li>
        </ul>
      </section>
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
@media (max-width: 700px) {
  .soft-skills { grid-template-columns: 1fr; gap: 8px; }
  .soft { display: flex; gap: 14px; align-items: flex-start; padding: 14px; }
  .soft__icon { flex: none; width: 40px; height: 40px; padding: 9px; margin: 0; }
  .soft__name { font-size: 16px; margin-bottom: 2px; }
}

/* Veille : 3 groupes, chaque source est une ligne cliquable avec son logo */
.veille { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: start; }
@media (max-width: 960px) { .veille { grid-template-columns: 1fr; } }
.veille__group { padding: 22px 16px 14px; }
.veille__title { font-size: 18px; margin: 0 8px 12px; }
.veille__list { display: grid; gap: 2px; }
.source {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 8px;
  color: var(--text);
  transition: background 0.2s ease;
}
.source:hover { background: var(--surface-2); }
.source__badge { flex: none; width: 32px; height: 32px; border-radius: 6px; }
.source__text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.source__name { font-weight: 600; }
.source__note { font-size: 13px; color: var(--muted); line-height: 1.4; }
.source__arrow { flex: none; width: 18px; height: 18px; color: var(--muted); transition: transform 0.2s ease, color 0.2s ease; }
.source:hover .source__arrow { color: var(--accent); transform: translate(2px, -2px); }
.source:hover .source__name { color: var(--accent); }
.source:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

/* Contact */
.contact { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: 16px; align-items: start; }
@media (max-width: 860px) { .contact { grid-template-columns: 1fr; } }
.contact__list { margin: 0; display: grid; gap: 18px; }
.contact__list dd { margin: 2px 0 0; word-break: break-word; }
</style>
