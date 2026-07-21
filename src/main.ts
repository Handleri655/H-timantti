import './style.css'

const BOOKING_URL = 'https://h-timantti.setmore.com/hardi'
const PHONE = '045 220 6422'
const PHONE_TEL = '+358452206422'
const EMAIL = 'h.timanttiautopesu@gmail.com'
const ADDRESS = 'Hepolamminkatu 24, 33720 Tampere'
const MAPS_URL = 'https://www.google.com/maps?cid=67436633689972668'
const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps?cid=67436633689972668&hl=fi'
const GOOGLE_WRITE_REVIEW_URL =
  'https://www.google.com/search?hl=fi&q=H-timantti+Autojen+K%C3%A4sinpesu+Hepolamminkatu+24+Tampere&ludocid=67436633689972668#lrd=0x0:0xef9542d3f05fbc,3,,,'
const FACEBOOK_URL = 'https://www.facebook.com/HTimantti'
const INSTAGRAM_URL = 'https://www.instagram.com/autopesutimantti.fi/'

const HERO_IMAGE = '/images/hero.jpg'
const HERO_IMAGE_WEBP = '/images/hero.webp'
const ABOUT_IMAGE = '/images/gallery-04.jpg'
const ABOUT_IMAGE_WEBP = '/images/gallery-04.webp'

const galleryItems = [
  {
    id: '01',
    alt: 'Keltainen Skoda Octavia käsinpesun jälkeen',
    label: 'Työnjälki',
    size: 'featured',
    position: '50% 55%',
  },
  {
    id: '02',
    alt: 'Tesla Model X avoimilla ovilla pesuhallissa',
    label: 'Premium',
    size: 'normal',
    position: '55% 45%',
  },
  {
    id: '04',
    alt: 'Musta Mercedes H-timantin käsinpesun edessä',
    label: 'Hervanta',
    size: 'normal',
    position: '48% 55%',
  },
  {
    id: '05',
    alt: 'Auton sisätilat puhdistuksen jälkeen',
    label: 'Sisäpuhdistus',
    size: 'normal',
    position: '50% 45%',
  },
  {
    id: '03',
    alt: 'Käsinpesu käynnissä H-timantin hallissa',
    label: 'Käsinpesu',
    size: 'normal',
    position: '50% 40%',
  },
  {
    id: '06',
    alt: 'Matkailuvaunu pesupalvelussa',
    label: 'Vaunut',
    size: 'normal',
    position: '45% 50%',
  },
] as const

const galleryCards = galleryItems
  .map(
    (item, index) => `
    <button
      type="button"
      class="gallery__item gallery__item--${item.size} reveal"
      data-reveal
      data-gallery-index="${index}"
      aria-label="Avaa kuva: ${item.alt}"
    >
      <picture>
        <source srcset="/images/gallery-${item.id}-thumb.webp" type="image/webp" />
        <img
          src="/images/gallery-${item.id}.jpg"
          alt="${item.alt}"
          width="900"
          height="700"
          loading="lazy"
          decoding="async"
          style="object-position: ${item.position}"
        />
      </picture>
      <span class="gallery__label">${item.label}</span>
    </button>
  `,
  )
  .join('')


const reviews = [
  {
    name: 'Henri Haho',
    rating: 5,
    text: 'Nopea, edullinen ja tosi hyvä pesujälki. Olen pesettänyt monesti auton sisältä ja ulkoa tässä paikassa.',
  },
  {
    name: 'Sinikka Salminen',
    rating: 5,
    text: 'Auto oli naarmuilla ja kurainen ja sisältä hiekkainen ja pölyinen. 6 tuntia H-timantti pesussa, ja auto on kiiltävä ja naarmuton, ja sisältä putipuhdas. Suosittelen.',
  },
  {
    name: 'Hannu-Pekka Hyppänen',
    rating: 5,
    text: 'Erittäin hyvä palvelu ja hyvä pesutulos sisältä ja ulkoa.',
  },
  {
    name: 'Johanna Soikka',
    rating: 4,
    text: 'Puhdasta tuli (auton pesu ulkopuolelta ja imurointi sisältä)! Hinta-laatusuhde kohdillaan. Kiitos teille! Hyvin sujui myös kommunikointi.',
  },
  {
    name: 'Niko Hormalainen',
    rating: 5,
    text: 'Nopeaa ja erinomaista palvelua. Tätä pesulaa tulee käytettyä useamman kerran viikossa — vahva suositus!',
  },
] as const

const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n)

const reviewCards = reviews
  .map(
    (r) => `
    <article class="review reveal" data-reveal>
      <div class="review__meta">
        <p class="review__stars" aria-label="${r.rating} tähteä viidestä">${stars(r.rating)}</p>
        <p class="review__source">Google</p>
      </div>
      <blockquote class="review__text">“${r.text}”</blockquote>
      <p class="review__name">${r.name}</p>
    </article>
  `,
  )
  .join('')

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="page">
    <header class="nav" data-nav>
      <a class="nav__brand" href="#top" aria-label="H-timantti etusivu">
        <span class="nav__mark" aria-hidden="true"></span>
        <span>H-timantti</span>
      </a>
      <nav class="nav__links" aria-label="Päänavigaatio">
        <a href="#palvelut">Palvelut</a>
        <a href="#galleria">Galleria</a>
        <a href="#hinnasto">Hinnasto</a>
        <a href="#arvostelut">Arvostelut</a>
        <a href="#yhteys">Yhteys</a>
      </nav>
      <div class="nav__actions">
        <a class="nav__phone" href="tel:${PHONE_TEL}">${PHONE}</a>
        <a class="btn btn--small" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Varaa aika</a>
        <button class="nav__toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Avaa valikko">
          <span></span><span></span>
        </button>
      </div>
    </header>

    <div class="mobile-menu" id="mobile-menu" data-mobile-menu hidden>
      <a href="#palvelut">Palvelut</a>
      <a href="#galleria">Galleria</a>
      <a href="#hinnasto">Hinnasto</a>
      <a href="#arvostelut">Arvostelut</a>
      <a href="#meista">Meistä</a>
      <a href="#yhteys">Yhteys</a>
      <a class="btn" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Varaa aika</a>
    </div>

    <main id="top">
      <section class="hero" data-hero>
        <div class="hero__media" aria-hidden="true">
          <picture>
            <source srcset="${HERO_IMAGE_WEBP}" type="image/webp" />
            <img
              class="hero__image"
              src="${HERO_IMAGE}"
              alt=""
              width="1024"
              height="1536"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
          <div class="hero__veil"></div>
        </div>
        <div class="hero__content">
          <p class="hero__brand reveal" data-reveal>H-timantti</p>
          <h1 class="hero__headline reveal" data-reveal>
            Käsinpesua,<br />joka näkyy.
          </h1>
          <p class="hero__lead reveal" data-reveal>
            Foam, käsi ja tarkkuus — auton käsinpesu Tampereen Hervannassa.
          </p>
          <div class="hero__cta reveal" data-reveal>
            <a class="btn" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Varaa aika</a>
            <a class="btn btn--ghost" href="tel:${PHONE_TEL}">Soita ${PHONE}</a>
          </div>
        </div>
        <a class="hero__scroll" href="#palvelut" aria-label="Siirry palveluihin">
          <span>Palvelut</span>
        </a>
      </section>

      <section class="section services" id="palvelut">
        <div class="section__intro reveal" data-reveal>
          <p class="eyebrow">Palvelut</p>
          <h2>Kaikki käsin.<br />Ei kompromisseja.</h2>
          <p class="section__text">
            Palvelemme ammattitaitoisesti, laadukkaasti ja nopeasti. Käsinpesu, sisäpuhdistus, penkkipesu, vahaukset, renkaiden vaihto, renkaiden säilytys ja öljynvaihto.
          </p>
        </div>
        <ul class="service-list">
          <li class="service-row reveal" data-reveal>
            <span class="service-row__index">01</span>
            <div class="service-row__body">
              <h3>Käsinpesu</h3>
              <p>Esipesu, hellävarainen käsinpesu, vanteiden käsittely ja kuivaus.</p>
            </div>
          </li>
          <li class="service-row reveal" data-reveal>
            <span class="service-row__index">02</span>
            <div class="service-row__body">
              <h3>Sisäpuhdistus</h3>
              <p>Imurointi, kumimatot, pölyt, ovikarmit ja ikkunat.</p>
            </div>
          </li>
          <li class="service-row reveal" data-reveal>
            <span class="service-row__index">03</span>
            <div class="service-row__body">
              <h3>Vahaus &amp; myllytys</h3>
              <p>Kova- ja kevytvahaus sekä koneellinen kiillotus maalipinnalle.</p>
            </div>
          </li>
          <li class="service-row reveal" data-reveal>
            <span class="service-row__index">04</span>
            <div class="service-row__body">
              <h3>Renkaat &amp; huolto</h3>
              <p>Renkaiden vaihto, säilytys ja öljynvaihto saman katon alla.</p>
            </div>
          </li>
        </ul>
      </section>

      <section class="section gallery" id="galleria">
        <div class="section__intro reveal" data-reveal>
          <p class="eyebrow">Galleria</p>
          <h2>Työnjälki puhuu.</h2>
          <p class="section__text">
            Henkilöautot, premium-säköautot, sisäpuhdistukset ja matkailuvaunut — sama huolellisuus jokaiseen.
          </p>
        </div>
        <div class="gallery__grid">
          ${galleryCards}
        </div>
      </section>

      <section class="section pricing" id="hinnasto">
        <div class="section__intro reveal" data-reveal>
          <p class="eyebrow">Hinnasto</p>
          <h2>Selkeät paketit.</h2>
          <p class="section__text">
            Hinnat henkilöautoille. Maasturit ja erikoiskohteet erikseen — kysy tarjous.
          </p>
        </div>
        <div class="price-table reveal" data-reveal role="list">
          <article class="price-row" role="listitem">
            <div>
              <h3>Käsinpesu</h3>
              <p>Kumimatot, oven välit, kuivaus</p>
            </div>
            <p class="price">15 €</p>
          </article>
          <article class="price-row" role="listitem">
            <div>
              <h3>Sisäpuhdistus</h3>
              <p>Imurointi, ikkunat, pölyt, ovikarmit</p>
            </div>
            <p class="price">20 €</p>
          </article>
          <article class="price-row price-row--featured" role="listitem">
            <div>
              <h3>Käsinpesu + imurointi</h3>
              <p>Ulkopesu ja jalkatilojen imurointi</p>
            </div>
            <p class="price">25 €</p>
          </article>
          <article class="price-row" role="listitem">
            <div>
              <h3>Kovavahaus käsin</h3>
              <p>Käsinpesu, muovit, käsinvahaus</p>
            </div>
            <p class="price">75 €</p>
          </article>
          <article class="price-row" role="listitem">
            <div>
              <h3>Kovavahaus koneella</h3>
              <p>Käsinpesu, muovit, konevahaus</p>
            </div>
            <p class="price">90 €</p>
          </article>
          <article class="price-row" role="listitem">
            <div>
              <h3>Vahaus — 3 v takuu</h3>
              <p>Pitkäkestoinen suoja maalipinnalle</p>
            </div>
            <p class="price">250 €</p>
          </article>
        </div>
        <p class="pricing__note reveal" data-reveal>
          <a href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Avaa ajanvaraus →</a>
        </p>
      </section>

      <section class="section reviews" id="arvostelut">
        <div class="reviews__head reveal" data-reveal>
          <div>
            <p class="eyebrow">Google-arvostelut</p>
            <h2>Asiakkaat puhuvat<br />puolestaan.</h2>
          </div>
          <div class="reviews__score">
            <p class="reviews__score-value">4,2</p>
            <div>
              <p class="reviews__score-stars" aria-hidden="true">★★★★☆</p>
              <p class="reviews__score-label">Google · Hervanta</p>
              <div class="reviews__actions">
                <a class="btn btn--review" href="${GOOGLE_WRITE_REVIEW_URL}" target="_blank" rel="noopener noreferrer">Jätä arvostelu</a>
                <a class="text-link" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener noreferrer">Lue kaikki →</a>
              </div>
            </div>
          </div>
        </div>
        <div class="reviews__grid">
          ${reviewCards}
        </div>
        <p class="reviews__facebook reveal" data-reveal>
          Facebookissa meitä suosittelee <strong>92 %</strong> vastaajista
          (<a href="${FACEBOOK_URL}/reviews" target="_blank" rel="noopener noreferrer">46 arvostelua</a>).
        </p>
      </section>

      <section class="section about" id="meista">
        <div class="about__grid">
          <div class="about__copy reveal" data-reveal>
            <p class="eyebrow">Meistä</p>
            <h2>Hervannan käsinpesu vuodesta 2017.</h2>
            <p class="section__text">
              Hyvin pesty auto on kunnia-asia. Käytämme hellävaraisia menetelmiä ja tutkittuja pesukemikaaleja — lopputulos on puhdas, kiiltävä ja suojattu. Löydät meidät Hepolamminkadulta Hervannasta.
            </p>
            <dl class="facts">
              <div>
                <dt>Perustettu</dt>
                <dd>2017</dd>
              </div>
              <div>
                <dt>Sijainti</dt>
                <dd>Hervanta</dd>
              </div>
              <div>
                <dt>Y-tunnus</dt>
                <dd>2806789-9</dd>
              </div>
            </dl>
          </div>
          <figure class="about__media reveal" data-reveal>
            <picture>
              <source srcset="${ABOUT_IMAGE_WEBP}" type="image/webp" />
              <img
                src="${ABOUT_IMAGE}"
                alt="H-timantti Autojen Käsinpesu Hepolamminkadulla"
                width="1024"
                height="768"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </figure>
        </div>
      </section>

      <section class="section contact" id="yhteys">
        <div class="section__intro reveal" data-reveal>
          <p class="eyebrow">Yhteys</p>
          <h2>Tule käymään<br />tai varaa aika.</h2>
        </div>
        <div class="contact__panel reveal" data-reveal>
          <div class="contact__block">
            <h3>Osoite</h3>
            <p>${ADDRESS}</p>
            <a class="text-link text-link--on-dark" href="${MAPS_URL}" target="_blank" rel="noopener noreferrer">Avaa kartalla →</a>
          </div>
          <div class="contact__block">
            <h3>Aukioloajat</h3>
            <ul class="hours">
              <li><span>Ma–Pe</span><span>9–19</span></li>
              <li><span>La</span><span>10–18</span></li>
              <li><span>Su</span><span>Suljettu</span></li>
            </ul>
          </div>
          <div class="contact__block">
            <h3>Yhteystiedot</h3>
            <p><a href="tel:${PHONE_TEL}">${PHONE}</a></p>
            <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
            <div class="contact__social">
              <a href="${FACEBOOK_URL}" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>
          <div class="contact__cta">
            <a class="btn" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Varaa aika</a>
            <a class="btn btn--ghost" href="tel:${PHONE_TEL}">Soita nyt</a>
          </div>
        </div>
        <div class="map reveal" data-reveal>
          <iframe
            title="H-timantti kartalla — Hepolamminkatu 24, Tampere"
            src="https://www.google.com/maps?q=H-timantti+Autojen+K%C3%A4sinpesu,+Hepolamminkatu+24,+33720+Tampere&hl=fi&z=16&output=embed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="footer__brand">
        <span class="nav__mark" aria-hidden="true"></span>
        <span>H-timantti</span>
      </div>
      <p>Autojen käsinpesu · Tampere</p>
      <p class="footer__copy">© ${new Date().getFullYear()} H-timantti Autojen Käsinpesu</p>
      <p class="footer__credit">
        Powered by
        <a href="https://www.sivux.fi/" target="_blank" rel="noopener noreferrer">Sivux</a>
      </p>
    </footer>

    <div class="lightbox" data-lightbox hidden>
      <button type="button" class="lightbox__close" data-lightbox-close aria-label="Sulje">×</button>
      <button type="button" class="lightbox__nav lightbox__nav--prev" data-lightbox-prev aria-label="Edellinen">‹</button>
      <figure class="lightbox__figure">
        <img class="lightbox__image" data-lightbox-image alt="" />
        <figcaption class="lightbox__caption" data-lightbox-caption></figcaption>
      </figure>
      <button type="button" class="lightbox__nav lightbox__nav--next" data-lightbox-next aria-label="Seuraava">›</button>
    </div>
  </div>
`

const nav = document.querySelector<HTMLElement>('[data-nav]')
const menu = document.querySelector<HTMLElement>('[data-mobile-menu]')
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]')

const setMenuOpen = (open: boolean) => {
  if (!menu || !toggle) return
  menu.hidden = !open
  toggle.setAttribute('aria-expanded', String(open))
  document.body.classList.toggle('menu-open', open)
}

toggle?.addEventListener('click', () => {
  setMenuOpen(Boolean(menu?.hidden))
})

menu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false))
})

window.addEventListener(
  'scroll',
  () => {
    nav?.classList.toggle('nav--scrolled', window.scrollY > 24)
  },
  { passive: true },
)

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
)

document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el, i) => {
  el.style.setProperty('--delay', `${Math.min(i % 6, 5) * 60}ms`)
  revealObserver.observe(el)
})

requestAnimationFrame(() => {
  document.querySelectorAll('.hero [data-reveal]').forEach((el) => {
    el.classList.add('is-visible')
  })
})

/* —— Gallery lightbox —— */
const lightbox = document.querySelector<HTMLElement>('[data-lightbox]')
const lightboxImage = document.querySelector<HTMLImageElement>('[data-lightbox-image]')
const lightboxCaption = document.querySelector<HTMLElement>('[data-lightbox-caption]')
let galleryIndex = 0

const openLightbox = (index: number) => {
  if (!lightbox || !lightboxImage || !lightboxCaption) return
  galleryIndex = (index + galleryItems.length) % galleryItems.length
  const item = galleryItems[galleryIndex]
  lightboxImage.src = `/images/gallery-${item.id}.jpg`
  lightboxImage.alt = item.alt
  lightboxCaption.textContent = `${item.label} — ${item.alt}`
  lightbox.hidden = false
  document.body.classList.add('lightbox-open')
}

const closeLightbox = () => {
  if (!lightbox) return
  lightbox.hidden = true
  document.body.classList.remove('lightbox-open')
}

document.querySelectorAll<HTMLButtonElement>('[data-gallery-index]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openLightbox(Number(btn.dataset.galleryIndex))
  })
})

document.querySelector('[data-lightbox-close]')?.addEventListener('click', closeLightbox)
document.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => openLightbox(galleryIndex - 1))
document.querySelector('[data-lightbox-next]')?.addEventListener('click', () => openLightbox(galleryIndex + 1))

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox()
})

window.addEventListener('keydown', (event) => {
  if (lightbox?.hidden) return
  if (event.key === 'Escape') closeLightbox()
  if (event.key === 'ArrowLeft') openLightbox(galleryIndex - 1)
  if (event.key === 'ArrowRight') openLightbox(galleryIndex + 1)
})
