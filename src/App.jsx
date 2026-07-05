import { useRef, useState } from 'react'
import * as Lucide from 'lucide-react'
import './App.css'
import deepCleanBefore from './assets/deep-clean-before.jpg'
import deepCleanAfter from './assets/deep-clean-after.jpg'
import houseCleaningPhoto from './assets/house-cleaning.jpg'
import laundryPhoto from './assets/laundry-pickup.jpg'
import gardeningPhoto from './assets/gardening.jpg'
import interiorDesignPhoto from './assets/interior-design.jpg'
import renovationPhoto from './assets/renovation.jpg'
import houseMovingPhoto from './assets/house-moving.jpg'
import pestControlPhoto from './assets/pest-control.jpg'
import applianceRepairPhoto from './assets/appliance-repair.jpg'
import plumbingPhoto from './assets/plumbing.jpg'
import electricalPhoto from './assets/electrical.jpg'
import airconPhoto from './assets/aircon-cleaning.jpg'
import paintingPhoto from './assets/painting.jpg'
import furniturePhoto from './assets/furniture-assembly.jpg'
import homeSecurityPhoto from './assets/home-security.jpg'

const categories = [
  ['House Cleaning', 'clean'],
  ['Deep Cleaning', 'sparkle'],
  ['Laundry Pickup', 'laundry'],
  ['Gardening', 'leaf'],
  ['Interior Design', 'sofa'],
  ['Renovation', 'hammer'],
  ['House Moving', 'box'],
  ['Pest Control', 'shield'],
  ['Appliance Repair', 'wrench'],
  ['Plumbing', 'drop'],
  ['Electrical Services', 'bolt'],
  ['Aircon Cleaning', 'wind'],
  ['Painting Services', 'paint'],
  ['Furniture Assembly', 'chair'],
  ['Home Security Installation', 'lock'],
]

const navItems = [
  ['Home', 'home'],
  ['Services', 'grid'],
  ['Bookings', 'calendar'],
  ['Messages', 'chat'],
  ['Profile', 'user'],
]

const screenTabs = [
  'Home',
  'Services',
  'Service Details',
  'Booking Scheduler',
  'Live Tracking',
  'Messages',
  'Favorites',
  'Wallet',
  'Notifications',
  'Profile',
  'Subscription Plans',
  'Settings',
]

const providers = [
  ['Mara Clean Co.', '4.98', '12 min', 'House Cleaning'],
  ['Greenline Gardeners', '4.93', '25 min', 'Gardening'],
  ['FixMate Repairs', '4.91', '18 min', 'Emergency Repair'],
]

const messages = [
  ['Ava from HomeCare+', 'Your cleaner is preparing supplies.', 'Now'],
  ['FixMate Repairs', 'Technician can arrive 15 minutes early.', '4m'],
  ['Mara Clean Co.', 'Before photos have been uploaded.', '12m'],
]

const seasonalPackages = [
  ['Fresh Start', 'Kitchen reset, linen change, and bathroom detailing.', '2.5 hrs'],
  ['Calm Garden', 'Trim, sweep, water care, and balcony styling.', '90 min'],
  ['Move-in Glow', 'Deep clean, pest check, and furniture assembly.', '1 day'],
]

const serviceAddOns = [
  ['Eco supplies', 'Plant-safe, pet-friendly products included.'],
  ['Photo report', 'Before and after gallery saved to service history.'],
  ['Quality check', 'Care manager reviews every room checklist.'],
]

const serviceDetails = {
  'House Cleaning': {
    kicker: 'Weekly favorite',
    rating: '4.96',
    headline: 'Regular upkeep for floors, surfaces, and every room.',
    meta: ['1.5-3 hours', 'Insured team', 'Supplies included'],
    photos: [[houseCleaningPhoto, 'Cleaner detailing window shutters', 'Recent work']],
    review: ['Spotless in two hours — my weekends are mine again.', 'Joanna P.'],
    provider: ['Mara Clean Co.', '98% on-time arrival · 4,200 completed homes'],
  },
  'Deep Cleaning': {
    kicker: 'Most booked today',
    rating: '4.98',
    headline: 'Premium reset for kitchens, baths, and high-touch surfaces.',
    meta: ['2-4 hours', 'Insured team', 'Photos included'],
    photos: [
      [deepCleanBefore, 'Cleaner detailing window shutters during deep cleaning', 'Before'],
      [deepCleanAfter, 'Spotless white kitchen after deep cleaning', 'After'],
    ],
    review: ['Quiet, fast, and the kitchen looked brand new.', 'Rina M.'],
    provider: ['Mara Clean Co.', '98% on-time arrival · 4,200 completed homes'],
  },
  'Laundry Pickup': {
    kicker: 'Next-day delivery',
    rating: '4.92',
    headline: 'Wash, dry, and fold with doorstep pickup and return.',
    meta: ['24-hr turnaround', 'Eco detergent', 'Folded + packed'],
    photos: [[laundryPhoto, 'Row of professional laundromat washing machines', 'Our facility']],
    review: ['Everything came back crisp and neatly packed.', 'Carlo D.'],
    provider: ['FreshFold Laundry', '2-hr pickup windows · 9,800 loads returned'],
  },
  Gardening: {
    kicker: 'Seasonal care',
    rating: '4.93',
    headline: 'Trimming, soil care, and seasonal planting for lush greens.',
    meta: ['1-2 hours', 'Tools included', 'Green waste hauled'],
    photos: [[gardeningPhoto, 'Potting soil and gardening trowel during planting', 'Recent work']],
    review: ['Our balcony garden has never looked healthier.', 'Mia S.'],
    provider: ['Greenline Gardeners', '4.93 average rating · 1,600 gardens tended'],
  },
  'Interior Design': {
    kicker: 'Style consult',
    rating: '4.89',
    headline: 'Room styling and layout plans that match how you live.',
    meta: ['60-min consult', '3D mood board', 'Budget friendly'],
    photos: [[interiorDesignPhoto, 'Styled modern living room with warm wood accents', 'Recent project']],
    review: ['The mood board nailed our style on the first try.', 'Rhea L.'],
    provider: ['Studio Hana', '320 rooms styled · featured in CasaBella'],
  },
  Renovation: {
    kicker: 'Managed end to end',
    rating: '4.87',
    headline: 'Kitchen, bath, and full-home remodels managed end to end.',
    meta: ['Scoped quote', 'Licensed crew', 'Site cleanup'],
    photos: [[renovationPhoto, 'Construction crew working on a structural renovation', 'On site']],
    review: ['On schedule, on budget, and the tiling is flawless.', 'Marco V.'],
    provider: ['BuildRight Works', 'Licensed + bonded · 240 remodels delivered'],
  },
  'House Moving': {
    kicker: 'Careful hands',
    rating: '4.9',
    headline: 'Packing, careful transport, and same-day setup.',
    meta: ['2 movers + van', 'Boxes included', 'Fragile care'],
    photos: [[houseMovingPhoto, 'Movers loading a moving truck outside a brownstone', 'Moving day']],
    review: ['Not a single scratch — fastest move we have had.', 'Dana R.'],
    provider: ['Metro Movers', '15-min arrival windows · 3,100 moves done'],
  },
  'Pest Control': {
    kicker: 'Safe + discreet',
    rating: '4.94',
    headline: 'Targeted treatment for ants, roaches, and termites.',
    meta: ['Pet-safe options', '30-day warranty', 'Discreet visit'],
    photos: [[pestControlPhoto, 'Exterminator in protective suit treating a home interior', 'Treatment visit']],
    review: ['One visit and the ants were gone for good.', 'Leo T.'],
    provider: ['ShieldPro Pest', '30-day re-treat guarantee · 2,700 homes protected'],
  },
  'Appliance Repair': {
    kicker: 'Same-day fix',
    rating: '4.91',
    headline: 'Diagnosis and repair for washers, fridges, and ovens.',
    meta: ['Same-day visit', 'Parts warranty', 'Upfront quote'],
    photos: [[applianceRepairPhoto, 'Technician in hard hat repairing home equipment', 'On the job']],
    review: ['Fridge fixed in under an hour, fair price.', 'Grace N.'],
    provider: ['FixMate Repairs', '91% first-visit fix rate · 5,400 repairs'],
  },
  Plumbing: {
    kicker: '24/7 emergency',
    rating: '4.95',
    headline: 'Leaks, clogs, and fixture installs done right the first time.',
    meta: ['24/7 emergency', 'Licensed plumbers', 'Clean finish'],
    photos: [[plumbingPhoto, 'Polished bathtub faucet and fixtures after service', 'Finished install']],
    review: ['Found the hidden leak fast and left zero mess.', 'Omar B.'],
    provider: ['FixMate Repairs', '45-min emergency response · 6,200 jobs'],
  },
  'Electrical Services': {
    kicker: 'Safety certified',
    rating: '4.93',
    headline: 'Wiring, outlets, and panel work by licensed electricians.',
    meta: ['Safety certified', 'Surge checks', 'Tidy install'],
    photos: [[electricalPhoto, 'Licensed electrician beside a home electrical panel', 'On the job']],
    review: ['Rewired our kitchen safely and explained everything.', 'Ivy C.'],
    provider: ['VoltSafe Electric', 'Zero-incident record · 3,900 installs'],
  },
  'Aircon Cleaning': {
    kicker: 'Breathe easier',
    rating: '4.94',
    headline: 'Filter deep-clean and coil service for colder, cleaner air.',
    meta: ['45-90 min', 'Mold treatment', 'Coolant check'],
    photos: [[airconPhoto, 'Technician removing a ceiling air vent filter for cleaning', 'Filter service']],
    review: ['Blows ice cold again and the musty smell is gone.', 'Ken A.'],
    provider: ['CoolBreeze Care', 'All major brands · 4,800 units serviced'],
  },
  'Painting Services': {
    kicker: 'Fresh coats',
    rating: '4.9',
    headline: 'Interior repaint with premium, low-odor paints.',
    meta: ['Color consult', '2 coats + primer', 'Furniture masked'],
    photos: [[paintingPhoto, 'Roller applying fresh blue paint to a wall', 'In progress']],
    review: ['Clean lines, zero drips, done in a weekend.', 'Faith E.'],
    provider: ['ColorCraft Painters', 'Low-odor certified · 1,900 rooms painted'],
  },
  'Furniture Assembly': {
    kicker: 'Built to last',
    rating: '4.88',
    headline: 'Flat-pack builds, wall mounting, and small repairs.',
    meta: ['Per-item pricing', 'Tools provided', 'Debris removed'],
    photos: [[furniturePhoto, 'Power drill ready for furniture assembly work', 'Tools ready']],
    review: ['Assembled the whole nursery in one afternoon.', 'Paolo G.'],
    provider: ['HandyBuild Co.', 'Any flat-pack brand · 7,300 items built'],
  },
  'Home Security Installation': {
    kicker: 'Privacy first',
    rating: '4.95',
    headline: 'Smart locks, cameras, and sensors installed and configured.',
    meta: ['App setup', 'No-drill options', 'Privacy first'],
    photos: [[homeSecurityPhoto, 'Smart lock on a door controlled from a phone app', 'Smart lock install']],
    review: ['Locks, cams, and app all working before lunch.', 'Sara W.'],
    provider: ['SafeNest Security', 'Certified installers · 2,100 homes secured'],
  },
}

function App() {
  const [activeScreen, setActiveScreen] = useState('Home')
  const [darkMode, setDarkMode] = useState(false)
  const [promoIndex, setPromoIndex] = useState(0)
  const [selectedService, setSelectedService] = useState('Deep Cleaning')
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const showToast = (message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }

  const openService = (name) => {
    setSelectedService(name)
    setActiveScreen('Service Details')
  }

  return (
    <main className={`app-shell min-h-svh ${darkMode ? 'theme-dark' : ''}`}>
      <section className="phone-frame" aria-label="HomeCare+ mobile app">
        <div className="status-bar">
          <span>9:41</span>
          <div className="status-dots" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <div className="screen-tabs" aria-label="Screens">
          {screenTabs.map((screen) => (
            <button
              className={activeScreen === screen ? 'active' : ''}
              key={screen}
              onClick={() => setActiveScreen(screen)}
              type="button"
            >
              {screen}
            </button>
          ))}
        </div>

        <div className="screen-content" key={activeScreen}>
          {activeScreen === 'Home' && (
            <HomeScreen
              promoIndex={promoIndex}
              setPromoIndex={setPromoIndex}
              setActiveScreen={setActiveScreen}
              openService={openService}
            />
          )}
          {activeScreen === 'Services' && (
            <ServicesScreen setActiveScreen={setActiveScreen} openService={openService} />
          )}
          {activeScreen === 'Service Details' && (
            <ServiceDetailsScreen service={selectedService} setActiveScreen={setActiveScreen} />
          )}
          {activeScreen === 'Booking Scheduler' && (
            <BookingScreen setActiveScreen={setActiveScreen} showToast={showToast} />
          )}
          {activeScreen === 'Live Tracking' && (
            <TrackingScreen setActiveScreen={setActiveScreen} showToast={showToast} />
          )}
          {activeScreen === 'Messages' && <MessagesScreen showToast={showToast} />}
          {activeScreen === 'Favorites' && <FavoritesScreen showToast={showToast} />}
          {activeScreen === 'Wallet' && <WalletScreen />}
          {activeScreen === 'Notifications' && <NotificationsScreen />}
          {activeScreen === 'Profile' && (
            <ProfileScreen setActiveScreen={setActiveScreen} />
          )}
          {activeScreen === 'Subscription Plans' && <PlansScreen showToast={showToast} />}
          {activeScreen === 'Settings' && (
            <SettingsScreen darkMode={darkMode} setDarkMode={setDarkMode} showToast={showToast} />
          )}
        </div>

        {toast && (
          <div className="toast glass-lift" role="status">
            <Glyph name="check" />
            {toast}
          </div>
        )}

        <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
      </section>
    </main>
  )
}

function HomeScreen({ promoIndex, setPromoIndex, setActiveScreen, openService }) {
  const [query, setQuery] = useState('')
  const visibleCategories = categories.filter(([label]) =>
    label.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const promos = [
    ['Summer Refresh', 'Save 25% on deep cleaning this weekend.', 'Book today'],
    ['Care+ AI', 'Ask for a smart schedule based on your home habits.', 'Ask AI'],
    ['Emergency Ready', 'Priority repair help with live technician tracking.', 'Get help'],
  ]

  return (
    <>
      <header className="home-header">
        <div>
          <p className="eyebrow">Good morning, Ace</p>
          <h1>HomeCare+</h1>
        </div>
        <div className="header-actions">
          <button
            className="icon-button glass"
            onClick={() => setActiveScreen('Notifications')}
            type="button"
            aria-label="Notifications"
          >
            <Glyph name="bell" />
            <span className="ping"></span>
          </button>
          <button
            className="avatar"
            onClick={() => setActiveScreen('Profile')}
            type="button"
            aria-label="Profile"
          >
            AM
          </button>
        </div>
      </header>

      <div className="search-row glass">
        <Glyph name="search" />
        <input
          aria-label="Search services"
          placeholder="Search home services"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button
          className="filter-button"
          onClick={() => setActiveScreen('Services')}
          type="button"
          aria-label="Filter services"
        >
          <Glyph name="sliders" />
        </button>
      </div>

      <section className="promo-card glass-lift">
        <div>
          <p className="eyebrow">{promos[promoIndex][0]}</p>
          <h2>{promos[promoIndex][1]}</h2>
          <button type="button" onClick={() => setActiveScreen('Booking Scheduler')}>
            {promos[promoIndex][2]}
          </button>
        </div>
        <div className="promo-mark">
          <Glyph name="sparkle" />
        </div>
        <div className="carousel-dots">
          {promos.map((promo, index) => (
            <button
              aria-label={promo[0]}
              className={promoIndex === index ? 'active' : ''}
              key={promo[0]}
              onClick={() => setPromoIndex(index)}
              type="button"
            ></button>
          ))}
        </div>
      </section>

      <div className="assistant-card glass">
        <div className="assistant-icon">
          <Glyph name="bot" />
        </div>
        <div>
          <p className="strong">AI Home Assistant</p>
          <span>Maintenance reminders, cleaning schedules, and quick answers.</span>
        </div>
        <button type="button" onClick={() => setActiveScreen('Messages')}>
          Chat
        </button>
      </div>

      <section className="home-insights">
        <button className="care-score glass-lift" onClick={() => setActiveScreen('Profile')} type="button">
          <span>Home Care Score</span>
          <strong>92</strong>
          <small>Excellent · 3 tasks due soon</small>
        </button>
        <button className="mini-emergency glass" onClick={() => setActiveScreen('Live Tracking')} type="button">
          <Glyph name="shield" />
          <strong>Emergency repair</strong>
          <small>24/7 plumbing, electrical, and lock help</small>
        </button>
      </section>

      <section className="upcoming-card glass-lift">
        <div>
          <p className="eyebrow">Upcoming</p>
          <h2>Deep cleaning starts at 2:30 PM</h2>
          <span>Mara Clean Co. · 2 cleaners · supplies included</span>
        </div>
        <button onClick={() => setActiveScreen('Live Tracking')} type="button">
          Track
        </button>
      </section>

      <section className="section-heading">
        <div>
          <p className="eyebrow">Categories</p>
          <h2>Find the right help</h2>
        </div>
        <button type="button" onClick={() => setActiveScreen('Services')}>
          View all
        </button>
      </section>

      <div className="category-grid">
        {visibleCategories.map(([label, icon]) => (
          <button
            className="category-card glass"
            key={label}
            onClick={() => openService(label)}
            type="button"
          >
            <span>
              <Glyph name={icon} />
            </span>
            <strong>{label}</strong>
          </button>
        ))}
        {visibleCategories.length === 0 && (
          <p className="no-results">No services match "{query.trim()}".</p>
        )}
      </div>

      <section className="section-heading">
        <div>
          <p className="eyebrow">Curated packages</p>
          <h2>Made for this week</h2>
        </div>
        <button type="button" onClick={() => setActiveScreen('Subscription Plans')}>
          Plans
        </button>
      </section>

      <div className="package-strip">
        {seasonalPackages.map(([name, body, duration]) => (
          <button className="season-card glass" key={name} onClick={() => setActiveScreen('Booking Scheduler')} type="button">
            <span>{duration}</span>
            <strong>{name}</strong>
            <small>{body}</small>
          </button>
        ))}
      </div>

      <FeatureRail setActiveScreen={setActiveScreen} />
    </>
  )
}

function ServicesScreen({ setActiveScreen, openService }) {
  return (
    <Panel title="Services" kicker="15 premium categories">
      <section className="service-hero glass-lift">
        <div>
          <p className="eyebrow">Today only</p>
          <h2>Bundle cleaning plus aircon care and save $38.</h2>
        </div>
        <button onClick={() => setActiveScreen('Booking Scheduler')} type="button">
          Bundle
        </button>
      </section>
      <div className="service-list">
        {categories.slice(0, 9).map(([label, icon], index) => (
          <button
            className="service-row glass"
            key={label}
            onClick={() => openService(label)}
            type="button"
          >
            <span className="service-icon">
              <Glyph name={icon} />
            </span>
            <span>
              <strong>{label}</strong>
              <small>
                From ${index % 3 === 0 ? '29' : index % 3 === 1 ? '49' : '79'} ·
                vetted pros
              </small>
            </span>
            <Glyph name="chevron" />
          </button>
        ))}
      </div>
    </Panel>
  )
}

function ServiceDetailsScreen({ service, setActiveScreen }) {
  const detail = serviceDetails[service] ?? serviceDetails['Deep Cleaning']
  const [reviewText, reviewer] = detail.review
  const [providerName, providerStats] = detail.provider
  const providerInitials = providerName
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')

  return (
    <Panel title={service} kicker={detail.kicker}>
      <section className="detail-hero glass-lift">
        <div className="rating-pill">
          <Glyph name="star" /> {detail.rating}
        </div>
        <h2>{detail.headline}</h2>
        <div className="detail-meta">
          {detail.meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
      <div className="ba-gallery">
        {detail.photos.map(([src, alt, caption]) => (
          <figure className="photo" key={caption}>
            <img alt={alt} src={src} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="review-card glass">
        <div className="stars">★★★★★</div>
        <p>"{reviewText}"</p>
        <span>{reviewer} · verified review</span>
      </div>
      <div className="included-list">
        {serviceAddOns.map(([title, body]) => (
          <div className="included-item glass" key={title}>
            <Glyph name="check" />
            <div>
              <strong>{title}</strong>
              <span>{body}</span>
            </div>
          </div>
        ))}
      </div>
      <article className="provider-feature glass-lift">
        <div className="provider-photo">{providerInitials}</div>
        <div>
          <p className="eyebrow">Top provider</p>
          <strong>{providerName}</strong>
          <span>{providerStats}</span>
        </div>
      </article>
      <button
        className="primary-action"
        onClick={() => setActiveScreen('Booking Scheduler')}
        type="button"
      >
        Schedule service
      </button>
    </Panel>
  )
}

function BookingScreen({ setActiveScreen, showToast }) {
  const slots = ['Today 2:30', 'Tomorrow 9:00', 'Fri 11:30', 'Sat 4:00']
  const [selectedDay, setSelectedDay] = useState(20)
  const [selectedSlot, setSelectedSlot] = useState(slots[0])

  const confirmBooking = () => {
    showToast(`Booking confirmed · June ${selectedDay} · ${selectedSlot}`)
    setActiveScreen('Live Tracking')
  }

  return (
    <Panel title="Booking Scheduler" kicker="Smart cleaning schedule">
      <div className="calendar-card glass-lift">
        <div className="calendar-top">
          <span>June</span>
          <strong>{selectedDay}</strong>
          <small>Priority slot available</small>
        </div>
        <div className="date-grid">
          {[18, 19, 20, 21, 22, 23, 24].map((day) => (
            <button
              className={day === selectedDay ? 'selected' : ''}
              key={day}
              onClick={() => setSelectedDay(day)}
              type="button"
            >
              {day}
            </button>
          ))}
        </div>
      </div>
      <div className="slot-grid">
        {slots.map((slot) => (
          <button
            className={slot === selectedSlot ? 'selected glass' : 'glass'}
            key={slot}
            onClick={() => setSelectedSlot(slot)}
            type="button"
          >
            {slot}
          </button>
        ))}
      </div>
      <div className="package-card glass">
        <Glyph name="repeat" />
        <div>
          <strong>Monthly maintenance package</strong>
          <span>Cleaning, aircon care, plumbing checks, and reminders.</span>
        </div>
      </div>
      <div className="booking-summary glass">
        <div>
          <span>Home address</span>
          <strong>Greenbelt Residences, Makati</strong>
        </div>
        <div>
          <span>Estimated total</span>
          <strong>$74.00</strong>
        </div>
      </div>
      <button className="primary-action" onClick={confirmBooking} type="button">
        Confirm booking
      </button>
    </Panel>
  )
}

function TrackingScreen({ setActiveScreen, showToast }) {
  return (
    <Panel title="Live Tracking" kicker="Real-time service updates">
      <div className="map-card glass-lift">
        <div className="route-line"></div>
        <div className="pin home-pin">
          <Glyph name="home" />
        </div>
        <div className="pin tech-pin">
          <Glyph name="wrench" />
        </div>
      </div>
      <div className="tracking-steps">
        {['Provider assigned', 'On the way', 'Arrives in 12 min', 'Service starts'].map(
          (step, index) => (
            <div className={`step glass ${index < 2 ? 'done' : ''}`} key={step}>
              <span></span>
              <strong>{step}</strong>
            </div>
          ),
        )}
      </div>
      <article className="technician-card glass-lift">
        <div className="provider-photo">RF</div>
        <div>
          <strong>Ramon Flores</strong>
          <span>Licensed repair specialist · Plate HCP 214</span>
          <small>Carrying pipe sealant, breaker kit, and diagnostic scanner.</small>
        </div>
      </article>
      <div className="call-row">
        <button className="glass" onClick={() => setActiveScreen('Messages')} type="button">
          <Glyph name="chat" /> Chat
        </button>
        <button
          className="glass"
          onClick={() => showToast('Calling Ramon Flores…')}
          type="button"
        >
          <Glyph name="phone" /> Voice call
        </button>
      </div>
    </Panel>
  )
}

function MessagesScreen({ showToast }) {
  const [draft, setDraft] = useState('')
  const [thread, setThread] = useState([])

  const sendMessage = () => {
    const message = draft.trim()
    if (!message) return
    setThread((current) => [...current, message])
    setDraft('')
    showToast('Sent to AI Home Assistant')
  }

  return (
    <Panel title="Messages" kicker="In-app chat and voice call">
      <div className="message-list">
        {messages.map(([name, body, time]) => (
          <button
            className="message-row glass"
            key={name}
            onClick={() => showToast(`Opening chat with ${name}`)}
            type="button"
          >
            <span className="message-avatar">{name.slice(0, 1)}</span>
            <span>
              <strong>{name}</strong>
              <small>{body}</small>
            </span>
            <em>{time}</em>
          </button>
        ))}
      </div>
      <div className="chat-card glass-lift">
        <p className="strong">AI Home Assistant</p>
        <p>Try: "Create a weekly cleaning plan around my laundry pickup."</p>
        {thread.length > 0 && (
          <div className="chat-thread">
            {thread.map((message, index) => (
              <p className="chat-bubble" key={`${message}-${index}`}>
                {message}
              </p>
            ))}
          </div>
        )}
        <div className="chat-input">
          <input
            aria-label="Ask anything"
            placeholder="Ask anything"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
          />
          <button aria-label="Send message" onClick={sendMessage} type="button">
            <Glyph name="send" />
          </button>
        </div>
      </div>
      <div className="quick-prompts">
        {['Reschedule', 'Send photos', 'Ask for ETA'].map((prompt) => (
          <button
            className="glass"
            key={prompt}
            onClick={() => setDraft(prompt)}
            type="button"
          >
            {prompt}
          </button>
        ))}
      </div>
    </Panel>
  )
}

function FavoritesScreen({ showToast }) {
  const [favorites, setFavorites] = useState(() => providers.map(([name]) => name))

  const toggleFavorite = (name) => {
    const isFavorite = favorites.includes(name)
    setFavorites((current) =>
      isFavorite ? current.filter((entry) => entry !== name) : [...current, name],
    )
    showToast(isFavorite ? `${name} removed from favorites` : `${name} added to favorites`)
  }

  return (
    <Panel title="Favorites" kicker="Favorite providers">
      {providers.map(([name, rating, eta, specialty]) => (
        <article className="provider-card glass" key={name}>
          <div className="provider-photo">{name.slice(0, 2)}</div>
          <div>
            <strong>{name}</strong>
            <span>{specialty}</span>
            <small>
              <Glyph name="star" /> {rating} · {eta}
            </small>
          </div>
          <button
            className={favorites.includes(name) ? 'heart' : 'heart off'}
            onClick={() => toggleFavorite(name)}
            type="button"
            aria-label={`Favorite ${name}`}
            aria-pressed={favorites.includes(name)}
          >
            <Glyph name="heart" />
          </button>
        </article>
      ))}
    </Panel>
  )
}

function WalletScreen() {
  return (
    <Panel title="Wallet" kicker="Payments, rewards, and promos">
      <section className="wallet-card glass-lift">
        <p>HomeCare+ Wallet</p>
        <h2>$248.40</h2>
        <span>Visa · Apple Pay · Pay later</span>
      </section>
      <div className="wallet-grid">
        <div className="mini-stat glass">
          <Glyph name="gift" />
          <strong>1,840</strong>
          <span>Loyalty points</span>
        </div>
        <div className="mini-stat glass">
          <Glyph name="ticket" />
          <strong>6</strong>
          <span>Coupons</span>
        </div>
      </div>
      <div className="coupon glass">
        <strong>CLEAN25</strong>
        <span>25% off deep cleaning until Sunday</span>
      </div>
      <div className="payment-stack">
        {['Apple Pay preferred', 'Visa ending 4242', 'HomeCare+ Pay Later'].map((method) => (
          <div className="payment-row glass" key={method}>
            <Glyph name="wallet" />
            <strong>{method}</strong>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function NotificationsScreen() {
  return (
    <Panel title="Notifications" kicker="Push notifications">
      {[
        ['Reminder', 'Aircon cleaning is due this week.'],
        ['Reward unlocked', 'You earned 120 loyalty points.'],
        ['Booking update', 'Mara Clean Co. uploaded before photos.'],
        ['Safety alert', 'Emergency plumbing coverage is active.'],
      ].map(([label, body]) => (
        <div className="notice glass" key={label}>
          <Glyph name="bell" />
          <div>
            <strong>{label}</strong>
            <span>{body}</span>
          </div>
        </div>
      ))}
    </Panel>
  )
}

function ProfileScreen({ setActiveScreen }) {
  return (
    <Panel title="Profile" kicker="Service history and care plan">
      <section className="profile-card glass-lift">
        <div className="avatar large">AM</div>
        <h2>Ace Markalbao</h2>
        <span>Care+ Premium · 42 completed services</span>
      </section>
      <div className="profile-actions">
        {[
          ['Service history', 'clock'],
          ['Subscription Plans', 'crown'],
          ['Wallet', 'wallet'],
          ['Settings', 'settings'],
        ].map(([label, icon]) => (
          <button
            className="glass"
            key={label}
            onClick={() => setActiveScreen(label === 'Service history' ? 'Services' : label)}
            type="button"
          >
            <Glyph name={icon} />
            {label}
          </button>
        ))}
      </div>
      <section className="history-card glass">
        <p className="eyebrow">Service history</p>
        {['Deep cleaning completed', 'Aircon filter replaced', 'Garden refreshed'].map((item) => (
          <div className="history-row" key={item}>
            <span></span>
            <strong>{item}</strong>
          </div>
        ))}
      </section>
    </Panel>
  )
}

function PlansScreen({ showToast }) {
  const [selectedPlan, setSelectedPlan] = useState('Care+ Plus')

  const choosePlan = (name) => {
    if (name === selectedPlan) return
    setSelectedPlan(name)
    showToast(`Switched to the ${name} plan`)
  }

  return (
    <Panel title="Subscription Plans" kicker="Monthly maintenance packages">
      {[
        ['Essential', '$19/mo', 'Reminders, priority chat, and monthly coupons.'],
        ['Care+ Plus', '$49/mo', 'Two cleanings, aircon check, and emergency fee waiver.'],
        ['Estate', '$119/mo', 'Full home management with dedicated concierge.'],
      ].map(([name, price, body]) => (
        <article
          className={`plan-card glass ${name === selectedPlan ? 'featured' : ''}`}
          key={name}
        >
          <span>{name}</span>
          <h2>{price}</h2>
          <p>{body}</p>
          <button onClick={() => choosePlan(name)} type="button">
            {name === selectedPlan ? 'Current plan' : 'Choose plan'}
          </button>
        </article>
      ))}
    </Panel>
  )
}

function SettingsScreen({ darkMode, setDarkMode, showToast }) {
  const [preferences, setPreferences] = useState({
    'Push notifications': true,
    'Smart cleaning schedules': true,
    'Emergency repair services': true,
  })

  const togglePreference = (label) => {
    const nextValue = !preferences[label]
    setPreferences((current) => ({ ...current, [label]: nextValue }))
    showToast(`${label} ${nextValue ? 'enabled' : 'disabled'}`)
  }

  return (
    <Panel title="Settings" kicker="Preferences and privacy">
      {[
        ['Dark mode', 'moon'],
        ['Push notifications', 'bell'],
        ['Smart cleaning schedules', 'repeat'],
        ['Emergency repair services', 'shield'],
      ].map(([label, icon]) => {
        const isOn = label === 'Dark mode' ? darkMode : preferences[label]

        return (
          <div className="setting-row glass" key={label}>
            <span>
              <Glyph name={icon} /> {label}
            </span>
            <button
              className={`switch ${isOn ? 'on' : ''}`}
              onClick={() =>
                label === 'Dark mode'
                  ? setDarkMode((value) => !value)
                  : togglePreference(label)
              }
              type="button"
              role="switch"
              aria-checked={isOn}
              aria-label={label}
            >
              <i></i>
            </button>
          </div>
        )
      })}
    </Panel>
  )
}

function FeatureRail({ setActiveScreen }) {
  const features = [
    ['Emergency', 'shield', 'Live Tracking'],
    ['Reminders', 'bell', 'Notifications'],
    ['Tracking', 'route', 'Live Tracking'],
    ['Reviews', 'star', 'Service Details'],
    ['Wallet', 'wallet', 'Wallet'],
    ['Plans', 'crown', 'Subscription Plans'],
  ]

  return (
    <section className="feature-rail">
      {features.map(([label, icon, target]) => (
        <button className="glass" key={label} onClick={() => setActiveScreen(target)} type="button">
          <Glyph name={icon} />
          {label}
        </button>
      ))}
    </section>
  )
}

function Panel({ children, kicker, title }) {
  return (
    <section className="panel" aria-label={title}>
      <header className="panel-header">
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
      </header>
      <div className="panel-container">{children}</div>
    </section>
  )
}

function BottomNav({ activeScreen, setActiveScreen }) {
  return (
    <nav className="bottom-nav glass-lift" aria-label="Primary">
      {navItems.map(([label, icon]) => {
        const isActive =
          activeScreen === label ||
          (label === 'Bookings' && activeScreen === 'Booking Scheduler')

        return (
          <button
            className={isActive ? 'active' : ''}
            key={label}
            onClick={() =>
              setActiveScreen(label === 'Bookings' ? 'Booking Scheduler' : label)
            }
            type="button"
          >
            <Glyph name={icon} />
            <small>{label}</small>
          </button>
        )
      })}
    </nav>
  )
}

function Glyph({ name }) {
  const iconMap = {
    air: Lucide.Wind,
    bell: Lucide.Bell,
    bolt: Lucide.Zap,
    bot: Lucide.Bot,
    box: Lucide.Package,
    calendar: Lucide.CalendarDays,
    chair: Lucide.Armchair,
    chat: Lucide.MessageCircle,
    check: Lucide.Check,
    chevron: Lucide.ChevronRight,
    clean: Lucide.BrushCleaning,
    clock: Lucide.Clock3,
    crown: Lucide.Crown,
    drop: Lucide.Droplets,
    gift: Lucide.Gift,
    grid: Lucide.LayoutGrid,
    hammer: Lucide.Hammer,
    heart: Lucide.Heart,
    home: Lucide.House,
    laundry: Lucide.WashingMachine,
    leaf: Lucide.Leaf,
    lock: Lucide.LockKeyhole,
    moon: Lucide.Moon,
    paint: Lucide.Paintbrush,
    phone: Lucide.Phone,
    plus: Lucide.Plus,
    repeat: Lucide.RefreshCw,
    route: Lucide.Route,
    search: Lucide.Search,
    send: Lucide.Send,
    settings: Lucide.Settings,
    shield: Lucide.ShieldCheck,
    sliders: Lucide.SlidersHorizontal,
    sofa: Lucide.Sofa,
    sparkle: Lucide.Sparkles,
    star: Lucide.Star,
    ticket: Lucide.TicketPercent,
    user: Lucide.UserRound,
    wallet: Lucide.WalletCards,
    wind: Lucide.Wind,
    wrench: Lucide.Wrench,
  }

  const Icon = iconMap[name] || Lucide.House

  return <Icon aria-hidden="true" focusable="false" />
}

export default App
