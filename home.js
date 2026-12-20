'use strict'
const playerKey = 'play-to-learn.player.v1'
const $ = selector => document.querySelector(selector)
const gameLinks = []
// Pages hosts the games beside /play-to-learn/, while local files live inside the workspace.
const projectRoot = location.hostname.endsWith('.github.io') ? '/' : './'
const entry = path => path + (location.protocol === 'file:' ? 'index.html' : '')

function read(key) {
  try { return JSON.parse(localStorage.getItem(key)) } catch { return null }
}

for (const project of projects) {
  const section = $('#collection').content.firstElementChild.cloneNode(true)
  section.dataset.project = project.folder
  const base = projectRoot + project.folder + '/'
  section.querySelector('h2').textContent = project.title
  section.querySelector('.english').textContent = project.english
  section.querySelector('.hall').href = entry(base)
  for (const game of project.games) {
    const card = $('#game').content.firstElementChild.cloneNode(true)
    const dir = base + game.folder + '/'
    card.href = entry(dir)
    card.style.setProperty('--accent', game.color)
    card.querySelector('h3').textContent = game.title
    card.querySelector('p').textContent = game.story
    card.querySelector('.cover').src = dir + 'cover.' + (game.art || 'webp')
    card.querySelector('.guide').src = dir + 'guide.' + (game.art || 'webp')
    card.querySelector('.subject').textContent = game.subject
    card.querySelector('.grade').textContent = game.grades + ' · ' + game.levels + ' 关'
    section.querySelector('.games').append(card)
    gameLinks.push({game,card})
  }
  $('#projects').append(section)
}

// Read only. The game owns its save and handles player registration.
function refresh() {
  const name = read(playerKey)?.name
  $('#nickname').textContent = typeof name === 'string' ? name.slice(0,20) : ''
  $('.passport').hidden = !$('#nickname').textContent
  for (const {game,card} of gameLinks) {
    const stars = read(game.key)?.stars
    let count = 0
    for (let i=0; i<game.levels; i++) if ([1,2,3].includes(stars?.[i])) count += stars[i]
    card.querySelector('.score').textContent = count ? '★ ' + count + ' / ' + game.levels*3 : '开始冒险'
  }
}
refresh()
window.addEventListener('pageshow', refresh)
window.addEventListener('storage', refresh)
