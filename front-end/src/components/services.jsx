import { useState, useEffect, useRef } from 'react'

import "../App.css"
import "../styles/services.css"

const imgPath = 'images/servicesImages/'

const categories = [
  {
    img: "telechargement-5.jpg",
    title: "Création de Site Web",
    desc: "Nous concevons des sites modernes, rapides et adaptés à vos objectifs. Chaque pixel est pensé pour convertir vos visiteurs en clients fidèles.",
    tags: ["UI/UX", "React", "E-commerce"],
  },
  {
    img: "Social-Media-Templates.jpg",
    title: "Stratégie Digitale",
    desc: "Audit complet, positionnement marché, feuille de route — nous transformons votre présence en ligne en levier de croissance mesurable.",
    tags: ["SEO", "Analytics", "Growth"],
  },
  {
    img: "social.avif",
    title: "Community Management",
    desc: "Contenu engageant, animation de communauté, cohérence de ton — chaque jour, sur chaque plateforme, nous parlons à votre audience.",
    tags: ["Instagram", "LinkedIn", "Contenu"],
  },
  {
    img: "shess.png",
    title: "Branding & Identité",
    desc: "Du logo à la charte graphique complète, nous forgeons une identité visuelle mémorable qui vous distingue durablement de la concurrence.",
    tags: ["Logo", "Charte", "Brand book"],
  },
]

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const itemsRef = useRef([])

  // scroll spy — detect which item is in view
  useEffect(() => {
    const onScroll = () => {
      itemsRef.current.forEach((el, i) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.55 && rect.bottom > window.innerHeight * 0.2) {
          setActiveIndex(i)
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // reveal on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.style.cssText += 'opacity:1;transform:translateY(0)'
      }),
      { threshold: 0.15 }
    )
    itemsRef.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])


  return (
    <section className='services-section'>


      {/* section title */}
      <div className="section-header">
        <h2 className="section-title">
          Des solutions <em className="section-highlight">sur mesure</em><br />
          pour chaque besoin.
        </h2>
      </div>

      {/* main row */}
      <div className="main-row">

        {/* LEFT — fixed image */}
        <div className="left-panel">

          {/* image wrapper */}
          <div className="image-wrapper">
            {categories.map((cat, i) => (
              <div
                key={i}
                className={`image-slide ${i === activeIndex ? "active" : ""}`}
              >
                <img
                  src={imgPath+cat.img}
                  alt={cat.title}
                  onError={() => setImgBroken(prev => [...prev, i])}
                  className="main-image"
                />

                {/* image overlay label */}
                <div className="image-overlay">
                  <div className="image-number">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="image-title">
                    {cat.title}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* dot indicators */}
          <div className="dots-container">
            {categories.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`dot ${i === activeIndex ? "active" : ""}`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — scrollable list */}
        <div className="right-panel">
          {categories.map((cat, i) => (
            <div
              key={i}
              className={`list-item ${i === activeIndex ? "active" : ""}`}
              ref={el => itemsRef.current[i] = el}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <img src={imgPath+cat.img} alt={cat.title} className="mobile-image" />

              {/* number */}
              <div className="item-number">
                .0{i + 1}
              </div>

              {/* title */}
              <div className="item-title">
                {cat.title}
              </div>

              {/* description */}
              <div className="item-desc">
                {cat.desc}
              </div>

              {/* tags */}
              <div className="tags-container">
                {cat.tags.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              {/* bottom line */}
              <div className="bottom-line" />
            </div>
          ))}

          <div className="bottom-border" />
        </div>

      </div>
    </section>
  )
}