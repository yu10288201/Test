import { commentsData } from "../Data/hotData/commentsData.js"
import { hotnewsData } from "../Data/hotData/hotnewsData.js"

document.addEventListener('DOMContentLoaded', () => {
  let iscommon = true
  let txt = null
  const circle = document.querySelector('.share .mycomment .circle .txt')
  const navs = document.querySelectorAll('.nav li')
  navs.forEach(nav => {
    nav.addEventListener('click', () => {
      document.querySelector('.nav .active')?.classList.remove('active')
      nav.classList.add('active')
      RenderCommentsTwice()
    })
  })

  const recommended = document.querySelector('#recommended');
  const recommended_navs = document.querySelectorAll('.side-navigator .recommended li');

  recommended_navs.forEach(nav => {
    nav.addEventListener('click', () => {
      iscommon = false
      txt = nav.textContent
      document.querySelector('.side-navigator .recommended li.active')?.classList.remove('active')
      nav.classList.add('active')
      if (!recommended.classList.contains('active')) {
        recommended.classList.add('active_sec')
      } else {
        recommended.classList.remove('active')
      }
      circle.textContent = iscommon ? '请选择圈子>' : txt
    })
  })

  recommended.addEventListener('click', () => {
    recommended_navs[0].click()
  });

  const mycomment = document.querySelector('.share .mycomment')
  mycomment.addEventListener('click', (e) => {
    e.preventDefault()
    showModal()
  })


  const commons = document.querySelectorAll('.common')
  commons.forEach(nav => {
    nav.addEventListener('click', () => {
      iscommon = true
      recommended.classList.remove('active_sec')
      document.querySelectorAll('.side-navigator li').forEach(li => li.classList.remove('active'))
      nav.classList.add('active')
      Render()
    })
  })

  const recommendedZone = document.querySelector('.side-navigator li.recommended')
  recommendedZone.addEventListener('click', () => {
    document.querySelectorAll('.side-navigator li').forEach(li => li.classList.remove('active'))
    recommendedZone.classList.add('active')
    Render()
  })

  const recommendedList = document.querySelector('.side-navigator ul ul.recommended')
  const comments = document.querySelector('.share .comments ul')
  const nav = document.querySelector('.share .nav')

  function HideNav() {
    nav.style.display = 'none'
  }

  function ShowNav() {
    nav.style.display = 'block'
  }

  function getActiveNav() {
    return document.querySelector('.side-navigator li.active')
  }

  function Render() {
    const active_nav = getActiveNav()
    if (!active_nav) return
    if (!active_nav.classList.contains('Zone')) {
      HideNav()
      if (active_nav.classList.contains('Newest') || active_nav.classList.contains('Hotest')) {
        RenderComments()
      } else if (active_nav.classList.contains('Follow')) {
        RenderFollow()
      }
    } else {
      ShowNav()
      if (active_nav.classList.contains('Myzone')) {
        RenderFollow()
      } else if (active_nav.classList.contains('recommended')) {
        recommendedList.querySelectorAll('li').forEach(ele => {
          ele.addEventListener('click', RenderCommentsTwice)
        })
      }
    }
    circle.textContent = iscommon ? '请选择圈子>' : txt
  }

  function sortComments() {
    const active_nav = getActiveNav()
    if (!active_nav) return []

    const sortedData = [...commentsData]
    if (active_nav.classList.contains('Newest')) {
      return sortedData.sort((a, b) => parseInt(a.time) - parseInt(b.time))
    } else if (active_nav.classList.contains('Hotest')) {
      return sortedData.sort((a, b) => parseInt(b.likeCount) - parseInt(a.likeCount))
    }
    return sortedData
  }

  function RenderFollow() {
    comments.innerHTML = `<li>您还没有登录</li>`
  }

  function RenderComments() {
    const active_nav = getActiveNav()
    if (!active_nav) return

    const sortedComments = sortComments()
    comments.innerHTML = sortedComments.map(e => `
      <li>
        <div class="user-header">
          <div class="avatar"><a href=""></a></div>
          <div class="information">
            <div class="username">${e.username}</div>
            <div class="detail">
              <div class="career">${e.career}</div>
              <div class="interval">·</div>
              <div class="time">${e.time}分钟前</div>
            </div>
          </div>
          <div class="more">...</div>
        </div>
        <div class="view">${e.view}</div>
        <div class="like">
          <div class="type" style="opacity: ${active_nav.classList.contains('Zone') ? 1 : 0}">
            <span class="iconfont icon-biaoqing"></span>${e.type}
          </div>
          <div class="liker">
            <div class="list"><div class="${e.likerClass}" style="z-index: auto;"></div></div>
            <div class="lable">赞过</div>
          </div>
        </div>
        <div class="footer">
          <div class="share_footer"><span class="iconfont icon-share-s"></span><span>分享</span></div>
          <div class="comment"><span class="iconfont icon-pinglun"></span><span>${e.commentCount}</span></div>
          <div class="like"><span class="iconfont icon-icon"></span><span>${e.likeCount}</span></div>
        </div>
      </li>
    `).join('')
  }

  function RenderCommentsTwice() {
    const active_nav = getActiveNav()
    if (!active_nav) return

    const TempComments = commentsData.filter(e => active_nav.textContent.trim() === e.type)
    const active_tab = document.querySelector('.content .share .nav ul li.active')
    let SpecialComments = [...TempComments]

    if (active_tab?.classList.contains('hot')) {
      SpecialComments.sort((a, b) => parseInt(b.likeCount) - parseInt(a.likeCount))
    } else if (active_tab?.classList.contains('new')) {
      SpecialComments.sort((a, b) => parseInt(a.time) - parseInt(b.time))
    }

    comments.innerHTML = SpecialComments.map(e => `
      <li>
        <div class="user-header">
          <div class="avatar"><a href=""></a></div>
          <div class="information">
            <div class="username">${e.username}</div>
            <div class="detail">
              <div class="career">${e.career}</div>
              <div class="interval">·</div>
              <div class="time">${e.time}分钟前</div>
            </div>
          </div>
          <div class="more">...</div>
        </div>
        <div class="view">${e.view}</div>
        <div class="like">
          <div class="type" style="opacity: ${active_nav.classList.contains('Zone') ? 1 : 0}">
            <span class="iconfont icon-biaoqing"></span>${e.type}
          </div>
          <div class="liker">
            <div class="list"><div class="${e.likerClass}" style="z-index: auto;"></div></div>
            <div class="lable">赞过</div>
          </div>
        </div>
        <div class="footer">
          <div class="share_footer"><span class="iconfont icon-share-s"></span><span>分享</span></div>
          <div class="comment"><span class="iconfont icon-pinglun"></span><span>${e.commentCount}</span></div>
          <div class="like"><span class="iconfont icon-icon"></span><span>${e.likeCount}</span></div>
        </div>
      </li>
    `).join('')
  }

  const newsList = document.querySelector('.hotNews .list ul')
  const switch_hotNews = document.querySelector('.hotNews .head .switch a')

  function getRandomArray(arr, count) {
    return [...arr].sort(() => 0.5 - Math.random()).slice(0, count)
  }

  function RandomNewsList() {
    const RandomNews = getRandomArray(hotnewsData, 5)
    newsList.innerHTML = RandomNews.map((e) => {
      return `
       <li>
           <div class="left">
              <span class="iconfont icon-tuijianwei"></span>
              <a href="">#${e.title}#</a>
            </div>
            <div class="right hotdata">${e.hotdata}m</div>
        </li> 
      `
    }).join('')
  }
  switch_hotNews.addEventListener('click', () => {
    RandomNewsList()
  })

  HideNav()
  RenderComments()
  RandomNewsList()
})
