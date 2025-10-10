import { RankArticleData } from "../Data/RankData/RankArtcicleData.js";
import { RankAuthorData } from "../Data/RankData/RankAuthorData.js";
document.addEventListener('DOMContentLoaded', function () {
  const navHeads = document.querySelectorAll('.left .nav_head')
  navHeads.forEach(head => {
    head.addEventListener('click', () => {
      navHeads.forEach(h => h.classList.remove('active'))
      head.classList.add('active')
      Render()
    });
  })

  const dropdownHeaders = document.querySelectorAll('.dropdown-header')
  function toggleDropdown(header) {
    const content = header.nextElementSibling
    const isOpen = content.style.display === 'block'
    document.querySelectorAll('.dropdown-content').forEach(item => {
      item.style.display = 'none'
    })
    content.style.display = isOpen ? 'none' : 'block'
  }


  dropdownHeaders.forEach(header => {
    header.addEventListener('click', function () {
      toggleDropdown(this)
    })
  })


  const allLiItems = document.querySelectorAll('.dropdown-content li')

  allLiItems.forEach(item => {
    item.addEventListener('click', function () {
      allLiItems.forEach(li => li.classList.remove('active'))
      this.classList.add('active')
      Render()
    })
  })

  const list = document.querySelector('.right .list ul')
  let tempData = []
  function RenderArticle() {
    const active_li = document.querySelector('.dropdown-content li.active')
    if (active_li.classList.contains('all')) {
      tempData = [...RankArticleData].sort((a, b) => {
        return Number(b.hot) - Number(a.hot);
      }).slice(0, 50)
    } else {
      tempData = [...RankArticleData].filter((e) => {
        return e.category === Array.from(active_li.classList).filter(c => c !== 'active')[0]
      }).sort((a, b) => {
        return Number(b.hot) - Number(a.hot);
      }).slice(0, 50)
    }
    list.innerHTML = tempData.map((ele, index) => {
      return `
        <li>
          <div class="left">
            <div class="info">
              <div class="num">
                ${index + 1}
              </div>
              <div class="item">
                <div class="item_head">
                  ${ele.title}
                </div>
                <div class="author">
                  <img src="${ele.authorAvatar}" alt="">
                  <span class="authorName">${ele.author}</span>
                  <span class="watch">${ele.views}浏览</span>
                  <span class="interact">${ele.interactions}互动</span>
                  <span class="collect">${ele.collections}收藏</span>
                </div>
              </div>
            </div>
            <div class="hot">
              ${ele.hot}热度
            </div>
          </div>
          <div class="right_btn">
            <button>收藏</button>
          </div>  
        </li>
      `
    }).join('')
  }

  function RenderAuthor() {
    console.log('Author')
    const active_li = document.querySelector('.dropdown-content li.active')
    if (active_li.classList.contains('all')) {
      tempData = [...RankAuthorData].sort((a, b) => {
        return Number(b.hot) - Number(a.hot);
      }).slice(0, 50)
    } else {
      tempData = [...RankAuthorData].filter((e) => {
        return e.category === Array.from(active_li.classList).filter(c => c !== 'active')[0]
      }).sort((a, b) => {
        return Number(b.hot) - Number(a.hot);
      }).slice(0, 50)
    }
    list.innerHTML = tempData.map((ele, index) => {
      return `
        <li>
          <div class="left">
            <div class="info">
              <div class="num">
                ${index + 1}
              </div>
              <div class="item">
                <div class="item_head">
                  ${ele.name}
                </div>
                <div class="author">
                  <img src="${ele.avatar}" alt="">
                  <span class="article">${ele.articles}优质文章</span>
                  <span class="watch">${ele.likes}获赞</span>
                  <span class="interact">${ele.collections}获收藏</span>
                  <span class="collect">${ele.fans}粉丝</span>
                </div>
              </div>
            </div>
            <div class="hot">
              ${ele.hot}热度
            </div>
          </div>
          <div class="right_btn">
            <button>收藏</button>
          </div>  
        </li>
      `
    }).join('')
  }
  function Render() {
    const active_nav_head = document.querySelector('.nav_head.active')
    if (active_nav_head.classList.contains('article')) {
      RenderArticle()
    } else {
      RenderAuthor()
    }
  }
  Render()
})