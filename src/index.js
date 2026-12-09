import DOMPurify from 'dompurify'
import { marked } from 'marked'
import './index.css'

const status = document.querySelector('#status')
const content = document.querySelector('#content')
const endpoint = `${__API_BASE_URL__}/api/v1/miniapp/articles`

function element(tag, text) {
  const node = document.createElement(tag)
  if (text !== undefined) node.textContent = text
  return node
}

function httpUrl(value) {
  if (!value?.trim()) return null
  try {
    const url = new URL(value, `${__MEDIA_ORIGIN__}/`)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

function appendCover(container, coverUrl, lazy = false) {
  const url = httpUrl(coverUrl)
  if (!url) return

  const cover = element('img')
  cover.className = 'cover'
  cover.alt = ''
  cover.referrerPolicy = 'no-referrer'
  if (lazy) cover.loading = 'lazy'
  cover.src = url
  container.append(cover)
}

function renderList(articles) {
  if (!articles.length) {
    status.textContent = 'Пока нет опубликованных статей.'
    return
  }

  const list = element('ul')
  list.className = 'cards'
  for (const article of articles) {
    const item = element('li')
    const link = element('a')
    link.className = 'card'
    link.href = `./article.html?id=${encodeURIComponent(article.id)}`
    appendCover(link, article.cover_url, true)

    const copy = element('div')
    copy.className = 'card-copy'
    copy.append(element('h2', article.title))
    if (article.excerpt) copy.append(element('p', article.excerpt))
    link.append(copy)
    item.append(link)
    list.append(item)
  }
  content.replaceChildren(list)
  status.hidden = true
}

function renderArticle(article) {
  document.title = `${article.title} — Вектор`
  const page = element('article')
  page.append(element('h1', article.title))
  appendCover(page, article.cover_url)

  const body = element('div')
  body.className = 'article-body'
  const html = article.body_format === 'markdown' ? marked.parse(article.body) : article.body
  const fragment = DOMPurify.sanitize(html, {
    RETURN_DOM_FRAGMENT: true,
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['form', 'button', 'input', 'select', 'textarea', 'style'],
    FORBID_ATTR: ['style', 'contenteditable', 'srcset']
  })
  for (const image of fragment.querySelectorAll('img')) {
    const url = httpUrl(image.getAttribute('src'))
    if (url) {
      image.src = url
      image.referrerPolicy = 'no-referrer'
      image.loading = 'lazy'
    } else {
      image.remove()
    }
  }
  body.append(fragment)
  page.append(body)
  content.replaceChildren(page)
  status.hidden = true
}

async function load() {
  const isArticle = document.body.dataset.page === 'article'
  const id = new URLSearchParams(location.search).get('id')
  if (isArticle && !/^\d+$/.test(id ?? '')) {
    status.textContent = 'Статья недоступна.'
    return
  }

  try {
    const response = await fetch(isArticle ? `${endpoint}/${id}` : endpoint, {
      credentials: 'omit',
      headers: { Accept: 'application/json' }
    })
    if (response.status === 404 && isArticle) {
      status.textContent = 'Статья недоступна.'
      return
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const data = await response.json()
    if (isArticle) renderArticle(data)
    else renderList(data)
  } catch {
    status.textContent = isArticle ? 'Не удалось загрузить статью.' : 'Не удалось загрузить список статей.'
  }
}

window.addEventListener('pageshow', event => {
  if (event.persisted) location.reload()
})

load()
