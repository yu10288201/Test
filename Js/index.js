import { mockData } from "../Data/indexData/mockData.js"
import { articleData } from "../Data/indexData/articleData.js"
import { topicsData } from "../Data/indexData/topicsData.js"

document.addEventListener('DOMContentLoaded', () => {
  const article = document.querySelector('.content .article')
  const navs = document.querySelectorAll('.side-navigator ul li')
  const Rank = document.querySelector('.content .side-navigator ul .Rank')
  const articleRandomList = document.querySelector('.articleRank .list ul')
  const hotNewsRandomList = document.querySelector('.hotNews .list ul')
  const switch_article = document.querySelector('.articleRank .switch a')
  const switch_hotNews = document.querySelector('.hotNews .switch a')

  function renderTabs() {
    return `
      <div class="tab">
        <div class="tab-content">
          <div class="Nice active">推荐</div>
          <div class="Newest">最新</div>
        </div>
      </div>
    `
  }

  function bindTabEvents() {
    const tabs = document.querySelectorAll('.tab-content div')
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(ele => ele.classList.remove('active'))
        tab.classList.add('active')
        renderArticleList()
      })
    })
  }

  function renderArticleList() {
    const activeNav = document.querySelector('.side-navigator li.active')
    if (!activeNav) return

    if (activeNav.classList.contains('Follow')) {
      article.innerHTML = `
        <div class="articlelist">
          <span class="Follow">您还没有关注任何人~</span>
        </div>
      `
      return
    }

    const isAll = activeNav.classList.contains('all')
    const filterClass = Array.from(activeNav.classList).find(cls => cls !== 'active')
    let filteredData = isAll ? [...mockData] : mockData.filter(e => e.type === filterClass)

    const activeTab = document.querySelector('.tab-content div.active')
    if (activeTab) {
      if (activeTab.classList.contains('Nice')) {
        filteredData.sort((a, b) => parseInt(b.likeCount) - parseInt(a.likeCount))
      } else if (activeTab.classList.contains('Newest')) {
        filteredData.sort((a, b) => parseInt(a.time) - parseInt(b.time))
      }
    }

    const articlelistHTML = filteredData.map(e => `
      <li>
        <a href="">
          <div class="textcontent">
            <div class="title">${e.title}</div>
            <div class="abstract">${e.abstract}</div>
            <div class="entryfooter">
              <div class="about">
                <span>${e.author}</span>
                <span class="time">${e.time}</span>
                <div class="data">
                  <span class="iconfont icon-yuedu"></span><span>${e.readCount}</span>
                  <span class="iconfont icon-icon"></span><span>${e.likeCount}</span>
                </div>
              </div>
              <div class="type">
                <a href="">${e.type}</a>
              </div>
            </div>
          </div>
          <img src="../Assests/picture/${e.image}" alt="">
        </a>
      </li>
    `).join('')

    article.innerHTML = `
      ${renderTabs()}
      <div class="articlelist">
        <ul>${articlelistHTML}</ul>
      </div>
    `
    bindTabEvents()
  }

  function getRandomArray(arr, count) {
    return [...arr].sort(() => 0.5 - Math.random()).slice(0, count)
  }

  function renderRandomArticles() {
    const RandomArticles = getRandomArray(articleData, 5)
    articleRandomList.innerHTML = RandomArticles.map((e, index) => `
      <li><a href=""><span>${index + 1}</span>${e.title}</a></li>
    `).join('')
  }

  function renderRandomHotNews() {
    const RandomHotNews = getRandomArray(topicsData, 5)
    hotNewsRandomList.innerHTML = RandomHotNews.map(e => `
      <li>
        <div class="left">
          <span class="iconfont icon-icon"></span>
          <a href="">#${e.title}#</a>
        </div>
        <div class="right hotdata">${e.hotdata}</div>
      </li>
    `).join('')
  }

  navs.forEach(nav => {
    nav.addEventListener('click', () => {
      navs.forEach(n => n.classList.remove('active'))
      nav.classList.add('active')
      renderArticleList()
    })
  })

  Rank.addEventListener('click', () => {
    location.href = 'Rank.html'
  })

  switch_article.addEventListener('click', (e) => {
    e.preventDefault()
    renderRandomArticles()
  })

  switch_hotNews.addEventListener('click', (e) => {
    e.preventDefault()
    renderRandomHotNews()
  })

  renderArticleList()
  renderRandomArticles()
  renderRandomHotNews()
})
