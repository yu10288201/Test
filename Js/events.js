import { eventData } from "../Data/eventData/eventData.js"
document.addEventListener('DOMContentLoaded', () => {
  const src_header = document.querySelector('.sec_header')
  const evnnt_content = document.querySelector('.evnnt_content')
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset
    if (scrollTop > HideHight) {
      header.style.transform = 'translateY(-100%)'
      src_header.style.paddingTop = '0'
      evnnt_content.style.paddingTop = '80px'
    } else {
      src_header.style.paddingTop = '65px'
      src_header.style.position = 'fixed'
      evnnt_content.style.paddingTop = '120px'
      header.style.transform = 'translateY(0)'
    }
  })

  const city = document.querySelectorAll('.sec_header .nav .city a')
  city.forEach((ele) => {
    ele.addEventListener('click', (e) => {
      e.preventDefault()
      document.querySelector('.sec_header .nav .city .active').classList.remove('active')
      ele.classList.add('active')
      RenderEvent(e.target.textContent)
    })
  })



  const eventList = document.querySelector('.evnnt_content .body ul')
  function FilterCity(txt) {
    const activeCity = document.querySelector('.nav .city a.active')
    if (activeCity.classList.contains('all')) {
      return [...eventData]
    } else {
      return [...eventData].filter((e) => {
        return e.site === txt
      })
    }
  }

  function RenderEvent(txt) {
    eventList.innerHTML = FilterCity(txt).map((e) => {
      return `
        <li>
          <a href="">
            <div class="imgcontainer">
              <img src="${e.image}" alt="">
            </div>
            <div class="text">
              <div class="title">
                ${e.title}
              </div>
              <div class="footer">
                <div class="time">
                  <span class="iconfont icon-rili"></span>
                  ${e.time}
                </div>
                <div class="bottom">
                  <div>
                    <span class="iconfont icon-weizhi"></span>
                    <div class="site">${e.site}</div>
                  </div>
                  <div class="details">活动详情</div>
                </div>
              </div>
            </div>
          </a>
        </li>
      `
    }).join('')
  }

  RenderEvent()
})