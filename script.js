{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww28260\viewh16940\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // Apple-style scroll reveal using Intersection Observer\
const reveals = document.querySelectorAll('.reveal');\
\
const observer = new IntersectionObserver(\
  entries => \{\
    entries.forEach(entry => \{\
      if (entry.isIntersecting) \{\
        entry.target.classList.add('active');\
        observer.unobserve(entry.target);\
      \}\
    \});\
  \},\
  \{\
    threshold: 0.15\
  \}\
);\
\
reveals.forEach(section => observer.observe(section));\
\
// Subtle parallax effect for hero background\
const hero = document.querySelector('.hero');\
\
window.addEventListener('scroll', () => \{\
  const scroll = window.scrollY;\
  hero.style.backgroundPositionY = `$\{scroll * 0.3\}px`;\
\});\
\
// Optional: smooth anchor scroll for navigation links\
document.querySelectorAll('.nav a').forEach(link => \{\
  link.addEventListener('click', e => \{\
    e.preventDefault();\
    const targetID = link.getAttribute('href').substring(1);\
    const targetElement = document.getElementById(targetID);\
    if (targetElement) \{\
      window.scrollTo(\{\
        top: targetElement.offsetTop - 70, // offset for sticky nav\
        behavior: 'smooth'\
      \});\
    \}\
  \});\
\});\
\
// Ensure reveal elements are visible if navigated directly via URL hash\
window.addEventListener('load', () => \{\
  const hash = window.location.hash.substring(1);\
  if (hash) \{\
    const target = document.getElementById(hash);\
    if (target && target.classList.contains('reveal')) \{\
      target.classList.add('active');\
    \}\
  \}\
\});\
}