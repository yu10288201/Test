import { booksData } from "../Data/courseData/booksData.js"

document.addEventListener('DOMContentLoaded', () => {
  const types = document.querySelectorAll('.label_course .types a')
  types.forEach((ele) => {
    ele.addEventListener('click', (e) => {
      e.preventDefault()
      document.querySelector('.label_course .types .active').classList.remove('active')
      ele.classList.add('active')
      RenderBooksList()
    })
  })

  const courses = document.querySelectorAll('.label_course .courses a')
  courses.forEach((ele) => {
    ele.addEventListener('click', (e) => {
      e.preventDefault()
      document.querySelector('.label_course .courses .active').classList.remove('active')
      ele.classList.add('active')
      RenderBooksList()
    })
  })

  const choices = document.querySelectorAll('.choices a')
  choices.forEach((ele) => {
    ele.addEventListener('click', (e) => {
      e.preventDefault()
      document.querySelector('.choices .active').classList.remove('active')
      ele.classList.add('active')
      RenderBooksList()
    })
  })

  const priceChoice = document.querySelector('.choices .price')
  let isUp = true
  priceChoice.addEventListener('click', () => {
    isUp = !isUp
  })

  const booksList = document.querySelector('.booksList ul')
  function FilterCourse() {
    const activeCourse = document.querySelector('.label_course .courses a.active')
    return [...booksData].filter(e => e.course === parseInt(activeCourse.dataset.course))
  }

  function FilterType() {
    const activeType = document.querySelector('.label_course .types a.active')
    if (activeType.id === 'all') {
      return FilterCourse()
    } else
      return [...FilterCourse()].filter((e) => e.type === activeType.id)
  }

  function FilterChoice() {
    const activeChoice = document.querySelector('.choicebox .choices a.active')
    if (activeChoice.classList.contains('all')) {
      return FilterType()
    } else if (activeChoice.classList.contains('new')) {
      return [...FilterType()].sort((a, b) => parseInt(a.time) - parseInt(b.time))
    } else if (activeChoice.classList.contains('hot')) {
      return [...FilterType()].sort((a, b) => parseInt(b.customerCount.replace(/\D/g, "")) - parseInt(a.customerCount.replace(/\D/g, "")))
    } else {
      return (
        isUp ? [...FilterType()].sort((a, b) => parseInt(b.price.priceNow) - parseInt(a.price.priceNow)) : [...FilterType()].sort((a, b) => parseInt(a.price.priceNow - parseInt(b.price.priceNow)))
      )
    }
  }

  const onlyVIP = document.querySelector('.onlyVIP input')
  let isVIP = onlyVIP.checked
  onlyVIP.addEventListener('click', () => {
    isVIP = onlyVIP.checked
    RenderBooksList()
  })
  function FilterVip() {
    return (
      isVIP ? [...FilterChoice()].filter((e) => e.vip === 1) : [...FilterChoice()].filter((e) => e.vip === 0)
    )
  }

  function RenderBooksList() {
    booksList.innerHTML = FilterVip().map((e) => {
      return `
      <li>
        <a href="">
          <div class="cover">1</div>
          <div class="information">
            <h3>${e.title}</h3>
              <div class="text">
                ${e.description}
              </div>
              <div class="author">
                <div class="avatar">
                  <a href=""></a>
                </div>
                <div class="name">
                  ${e.authorName}
                </div>
                <div class="level">${e.level}</div>
                <div class="career">
                  ${e.career}
                </div>
              </div>
              <div class="other">
                <div class="${e.price.isFree ? 'free' : 'price'}">
                  ${e.price.isFree ? '<span>免费</span>' : `<div class="price_now">$${e.price.priceNow}</div><div class="price_used">${e.price.priceUsed}</div>`}
                </div>
                <div class="progress">
                  <div class="state">已更新</div>
                  <div class="chapter">${e.chapterCount}</div>
                  <div class="interval">·</div>
                  <div class="customer">${e.customerCount}</div>
                </div>
              </div>
              <div class="discount">
                ${e.price.isFree ? '' : '首单券后价'}
              </div>
          </div>
        </a>
      </li>
    `
    }).join('')
  }

  const input = document.querySelector('.label_course .icon input')
  const magnifier = document.querySelector('.label_course .icon span')
  magnifier.addEventListener('click', () => {
    input.style.display = 'block'
    input.focus()
    if (document.activeElement === input && input.value.trim() !== '') {
      handleSearch()
    }
  })
  input.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  })

  function handleSearch() {
    const searchText = input.value.trim();
    if (searchText === '') {
      booksList.innerHTML = ''
      alert('请输入课程名称')
    } else {
      const FliterData_Search = [...booksData]
        .filter(e => e.title.includes(searchText))
      if (FliterData_Search.length === 0) {
        alert('搜索不到您想要的课程')
      } else {
        booksList.innerHTML = [...FliterData_Search]
          .filter(e => e.title.includes(searchText))
          .map(e => `
        <li>
          <a href="">
            <div class="cover">1</div>
            <div class="information">
              <h3>${e.title}</h3>
              <div class="text">${e.description}</div>
              <div class="author">
                <div class="avatar"><a href=""></a></div>
                <div class="name">${e.authorName}</div>
                <div class="level">${e.level}</div>
                <div class="career">${e.career}</div>
              </div>
              <div class="other">
                <div class="${e.price.isFree ? 'free' : 'price'}">
                  ${e.price.isFree ? '<span>免费</span>' : `<div class="price_now">$${e.price.priceNow}</div><div class="price_used">${e.price.priceUsed}</div>`}
                </div>
                <div class="progress">
                  <div class="state">已更新</div>
                  <div class="chapter">${e.chapterCount}</div>
                  <div class="interval">·</div>
                  <div class="customer">${e.customerCount}</div>
                </div>
              </div>
              <div class="discount">${e.price.isFree ? '' : '首单券后价'}</div>
            </div>
          </a>
        </li>
      `).join('');
      }
    }
  }

  RenderBooksList()
})