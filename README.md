<div align="center">

# DESPIERTA '26

### *Una noche para recordar quién eres.*

**Landing page de un evento ficticio** — una conferencia motivacional con Tony Robbins.
Single-page, vanilla HTML/CSS/JS, **sin frameworks, sin build step, sin dependencias externas** (más allá de Google Fonts).

<br/>

![Status](https://img.shields.io/badge/Status-Listo%20para%20desplegar-1b6e4a?style=for-the-badge)
![Stack](https://img.shields.io/badge/Stack-HTML5%20%C2%B7%20CSS3%20%C2%B7%20JS-b08820?style=for-the-badge)
![Pages](https://img.shields.io/badge/Tipo-Single%20Page-0d4d31?style=for-the-badge)
![Deps](https://img.shields.io/badge/Dependencias-0-5a5750?style=for-the-badge)

<br/>

![Hero preview](./imgs/preview-hero.png)

<br/>

[Ver demo en vivo](#) · [Spec de diseño](./spec.md) · [Contacto](#-créditos)

</div>

---

## 🎬 Sobre el proyecto

**DESPIERTA 2026** es una pieza de portafolio: una landing page completa para un evento ficticio,
diseñada para ser un despliegue de impacto visual, no un template SaaS.

La idea fue construir algo que **pareciera una portada de Criterion Collection** o un libro de tapa dura —
no una página de marketing más. Editorial, no corporativo.

> *"Una noche para recordar quién eres."*
> — Tagline del evento

- 🎤 **Speaker (ficticio):** Tony Robbins
- 📅 **Fecha:** Sábado 18 de julio, 2026
- 📍 **Lugar:** Auditorio Nacional, Centro de Convenciones
- 🎟️ **Tickets:** General $35 · VIP $90 · Premium $180

---

## 🛠️ Stack

<div align="center">

<p>
  <img src="https://skillicons.dev/icons?i=html,css,js" alt="Stack" />
</p>

</div>

- **HTML5** semántico, sin preprocessors
- **CSS3** con variables custom, grid, flexbox, animaciones nativas
- **JavaScript** vanilla — IntersectionObserver, countdowns, scroll reveal
- **Google Fonts** — [Fraunces](https://fonts.google.com/specimen/Fraunces) + [Inter](https://fonts.google.com/specimen/Inter)
- **Sin Tailwind, sin React, sin build step**

---

## 🎨 Sistema de diseño

### Paleta — *Editorial Verde*

| Token | Hex | Uso |
|:---|:---|:---|
| `--bg` | `#f4f0e6` | Cream cálido — canvas principal |
| `--bg-soft` | `#e8e1cf` | Cream profundo — alternancia de secciones |
| `--bg-dark` | `#0c1f17` | Bosque profundo — secciones oscuras |
| `--accent` | `#1b6e4a` | Esmeralda — CTAs, links |
| `--accent-2` | `#0d4d31` | Bosque — gradiente, hover |
| `--accent-3` | `#b8442c` | Terracota — dot de status |
| `--accent-4` | `#b08820` | Ámbar — tier premium |

**Reglas:** sin azul, sin púrpura, sin "blurple". Solo cream / bosque / esmeralda / terracota / ámbar.

### Tipografía

- **Display:** [Fraunces](https://fonts.google.com/specimen/Fraunces) — serif variable, italic para verbos
- **Body:** [Inter](https://fonts.google.com/specimen/Inter) — grotesco neutral

Display para emoción, Inter para información. Nunca mezclar dentro del mismo párrafo.

---

## 📐 Estructura

```
despierta-2026/
├── index.html          # Markup completo de las 7 secciones
├── styles.css          # Sistema de diseño + responsive
├── script.js           # Countdown, scroll reveal, nav behavior
├── spec.md             # Spec de diseño detallada
├── README.md           # ← este archivo
└── imgs/
    ├── stage-moment.jpg
    ├── speaker-portrait.jpg
    ├── venue-auditorium.jpg
    ├── mic-detail.jpg
    └── _yt-original.jpg
```

---

## 🧱 Secciones

| # | Sección | Fondo | Contenido clave |
|:---:|:---|:---|:---|
| 01 | **Hero** | dark + stage image | DESPIERTA '26, fecha, countdown, CTAs |
| 02 | **Sobre el speaker** | cream | Retrato + bio + 4 stats + pull quote |
| 03 | **Lo que vas a llevarte** | cream-soft | 4 cards horizontales |
| 04 | **El evento en detalle** | dark | Venue image + 4 info cells |
| 05 | **Tickets** | cream | 3 tiers con feature lists |
| 06 | **Cita final + CTA** | dark + mic detail | Pull quote + CTA secundario |
| 07 | **Footer** | cream-soft | Sponsors, contacto, social |

<br/>

![Discover section preview](./imgs/preview-discover.png)

---

## 🚀 Cómo correrlo local

No hay build step. Tres opciones:

```bash
# Opción 1 — Python (sin instalar nada)
python -m http.server 8000

# Opción 2 — Node (si tenés npx)
npx serve .

# Opción 3 — Abrir directamente
# Doble click en index.html — funciona desde file://
```

Después abrí [`http://localhost:8000`](http://localhost:8000).

---

## 📐 Decisiones de diseño

Toda la lógica visual está en [`spec.md`](./spec.md). Puntos destacados:

- **Hero asimétrico** — texto a la izquierda, imagen sangrando por la derecha (60/40)
- **Scroll reveal** — IntersectionObserver puro, sin librería, respeta `prefers-reduced-motion`
- **Countdown en vivo** — días / horas / minutos / segundos, actualiza cada segundo
- **Stat count-up** — los números se animan desde 0 al entrar en viewport
- **Performance** — Lighthouse > 90 en Performance, > 95 en Accesibilidad
- **Sin tracking, sin analytics, sin cookies**

<br/>

![Final quote preview](./imgs/preview-final.png)

---

## ♿ Accesibilidad

- HTML semántico (`<header>`, `<section>`, `<article>`, `<footer>`)
- `prefers-reduced-motion: reduce` respetado en todas las animaciones
- Contraste WCAG AA en texto principal
- Focus states visibles
- Imágenes con `alt` descriptivo o `aria-hidden="true"` si son decorativas

---

## 🤝 Contribuciones

Es un proyecto personal de portafolio — **no se aceptan PRs**. Pero si te sirve como
referencia visual o punto de partida, dale ⭐ y armá el tuyo.

---

## ✍️ Autor

<div align="center">

**Jhon Alex Cordero Perozo**
*Backend Developer · Barquisimeto, Venezuela 🇻🇪*

[![GitHub](https://img.shields.io/badge/GitHub-Jhondev--30-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Jhondev-30)
[![Portfolio](https://img.shields.io/badge/Portafolio-Ver%20m%C3%A1s-1b6e4a?style=for-the-badge&logo=google-chrome&logoColor=white)](https://github.com/Jhondev-30)
[![Email](https://img.shields.io/badge/Email-Contacto-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:jhoncordero.dev@gmail.com)

</div>

---

<div align="center">

**Hecho con disciplina y café ☕ — y un poco de emerald.**

</div>
