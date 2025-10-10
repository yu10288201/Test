import { mockData } from "../Data/indexData/mockData.js"
import { articleData } from "../Data/indexData/articleData.js"
import { topicsData } from "../Data/indexData/topicsData.js"
import { authorData } from "../Data/indexData/authorData.js"
import { typeData } from "../Data/indexData/typeData.js"

document.addEventListener('DOMContentLoaded', () => {
  const article = document.querySelector('.content .article')
  const navs = document.querySelectorAll('.side-navigator ul li')
  const Rank = document.querySelector('.content .side-navigator ul .Rank')
  const articleRandomList = document.querySelector('.articleRank .list ul')
  const authorRandomList = document.querySelector('.authorRank .list ul')
  const hotNewsRandomList = document.querySelector('.hotNews .list ul')
  const switch_article = document.querySelector('.articleRank .switch a')
  const switch_author = document.querySelector('.authorRank .switch a')
  const switch_hotNews = document.querySelector('.hotNews .switch a')

  let selectedText = null
  let currentActiveTab = 'Nice'
  

  function renderTabs(isSepcial, filterClass, currentActiveTab) {
    return `
        <div class="tab">
          <div class="tab-content">
            <div class="Nice ${currentActiveTab === 'Nice' ? 'active' : ''}">推荐</div>
            <div class="Newest ${currentActiveTab === 'Newest' ? 'active' : ''}">最新</div>
          </div>
          <div class="typesFliter"
          style="display: ${isSepcial ? 'block' : 'none'}">
            <select class="custom-select" name="article-category" id="article-category">
              <option value="all" class="default-option" selected>全部</option>
              ${[...typeData].filter((e) => e.mainType === filterClass).flatMap(e => e.subTypes).map((ele) => {
      return `<option>${ele}</option>`
    }).join('')}
            </select>
            </div>
        </div>
      `
  }

  function syncSelectOption() {
    const selectElement = document.getElementById('article-category');
    if (!selectElement) return;

    // 遍历选项，将与 selectedText 匹配的项设为选中
    Array.from(selectElement.options).forEach(option => {
      option.selected = option.textContent === selectedText;
    });
  }

  document.addEventListener('change', (e) => {
    if (e.target.id === 'article-category') {
      const selectedOption = e.target.selectedOptions[0];
      selectedText = selectedOption.textContent
      console.log(selectedText)
      renderArticleList()
      syncSelectOption()
    }
  })


  function bindTabEvents() {
    const tabs = document.querySelectorAll('.tab-content div')
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        currentActiveTab = tab.classList.contains('Nice') ? 'Nice' : 'Newest';
        tabs.forEach(ele => ele.classList.remove('active'))
        tab.classList.add('active')
        selectedText = null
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
            <div class="img"><img src="../Assests/picture/unlogin.png" alt=""></div>
            <span class="Follow">暂无关注人发的文章</span>
            <div class="btn"><button>立即登录</button></div>
          </div>
        `
      return
    }

    const isAll = activeNav.classList.contains('all')
    const filterClass = Array.from(activeNav.classList).find(cls => cls !== 'active' && cls !== 'special')
    let filteredData = isAll ? [...mockData] : mockData.filter(e => e.type === filterClass)

    const activeTab = document.querySelector('.tab-content div.active')
    if (activeTab) {
      if (activeTab.classList.contains('Nice')) {
        filteredData.sort((a, b) => parseInt(b.likeCount) - parseInt(a.likeCount))
      } else if (activeTab.classList.contains('Newest')) {
        filteredData.sort((a, b) => parseInt(a.time) - parseInt(b.time))
      }
    }

    if (selectedText !== null) {
      filteredData = filteredData.filter((e) => {
        return e.type_sec === selectedText
      })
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
                  <a href="">${e.type_sec}</a>
                  <a href="">${e.type}</a>
                </div>
              </div>
            </div>
            <img src="../Assests/picture/${e.image}" alt="">
          </a>
        </li>
      `).join('')
    syncSelectOption()
    const isSepcial = activeNav.classList.contains('special') ? true : false
    article.innerHTML = `
        ${renderTabs(isSepcial, filterClass, currentActiveTab)}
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

  function renderRandomAuthors() {
    const RandomAuthor = getRandomArray(authorData, 5)
    authorRandomList.innerHTML = RandomAuthor.map((e) => {
      return `
          <li>
            <a href="">
              <div class="left">
                <div class="img">
                  <img src="${e.image}" alt="">
                </div>
                <div class="author">
                  <div class="name">${e.name}</div>
                  <div class="information">${e.career}</div>
                </div>
              </div>
              <div class="right">
                + 关注
              </div>
            </a>
          </li>
        `
    }).join('')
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
      currentActiveTab = 'Nice'
      navs.forEach(e => e.classList.remove('active'))
      nav.classList.add('active')
      selectedText = null
      renderArticleList()
      if (nav.classList.contains('special')) {
        switch_author.style.display = 'block'
        renderRandomArticles()
        renderRandomAuthors()
      } else {
        switch_author.style.display = 'none'
      }
    })
  })

  Rank.addEventListener('click', (e) => {
    location.href = 'Rank.html'
  })

  switch_article.addEventListener('click', (e) => {
    e.preventDefault()
    renderRandomArticles()
  })

  switch_author.addEventListener('click', (e) => {
    e.preventDefault()
    renderRandomAuthors()
  })

  switch_hotNews.addEventListener('click', (e) => {
    e.preventDefault()
    renderRandomHotNews()
  })

  renderArticleList()
  renderRandomArticles()
  renderRandomAuthors()
  renderRandomHotNews()
})
