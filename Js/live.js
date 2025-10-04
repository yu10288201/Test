import { videoData } from "../Data/liveData/videoData.js"

document.addEventListener('DOMContentLoaded', () => {
  const coverlist = document.querySelectorAll('.right .videolist .item a')
  const video = document.querySelector('video')
  coverlist.forEach((ele) => {
    ele.addEventListener('click', () => {
      video.src = `../Assests/video/${ele.id}.mp4`
    })
  })

  const states = document.querySelectorAll('.label_course .states a')
  states.forEach((ele) => {
    ele.addEventListener('click', (e) => {
      e.preventDefault()
      document.querySelector('.label_course .states .active').classList.remove('active')
      ele.classList.add('active')
      RenderVideoList()
    })
  })

  const types = document.querySelectorAll('.label_course .types a')
  types.forEach((ele) => {
    ele.addEventListener('click', (e) => {
      e.preventDefault()
      document.querySelector('.label_course .types .active').classList.remove('active')
      ele.classList.add('active')
      RenderVideoList()
    })
  })

  const lists = document.querySelectorAll('.right .videolist .item')
  lists.forEach((video) => {
    video.addEventListener('click', (e) => {
      e.preventDefault()
      document.querySelector('.right .videolist .active').classList.remove('active')
      video.classList.add('active')
    })
  })

  const videolist = document.querySelector('.livelist .videolist ul')
  function FilterType() {
    const activeType = document.querySelector('.label_course .types a.active')
    if (+activeType.id === 0) {
      return videoData
    } else {
      return [...videoData].filter((e) => {
        return e.type === +activeType.id
      })
    }
  }

  function FilterState() {
    const activeState = document.querySelector('.label_course .states a.active')
    if (+activeState.id === 0) {
      return [...FilterType()]
    } else {
      return [...FilterType()].filter((e) => {
        return e.state === +activeState.id
      })
    }
  }

  function RenderVideoList() {
    videolist.innerHTML = [...FilterState()].map((e) => {
      return `
      <li>
          <a href="">
            <div class="re">▶回放</div>
            <div class="liveitem">
              <div class="imgcontainer">
              </div>
              <div class="titlecontainer">
                ${e.title}
              </div>
              <div class="timecontainer">
                ${e.time}
              </div>
            </div>
          </a>
        </li>
    `
    }).join('')
  }
  RenderVideoList()
})
