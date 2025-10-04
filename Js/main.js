const header = document.querySelector('.header')
const HideHight = 400
const toTop = document.querySelector('.toTop')

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset
  if (scrollTop > HideHight) {
    header.style.transform = 'translateY(-100%)'
    toTop.style.display = 'block'

  } else {
    header.style.transform = 'translateY(0)'
    toTop.style.display = 'none'
  }
})

const more = document.querySelector('.float .more a')
more.addEventListener('click',(e) => {
  e.preventDefault()
})



const side_types = document.querySelectorAll('.side-navigator li')
side_types.forEach((type) => {
  type.addEventListener('click', () => {
    side_types.forEach((ele) => {
      ele.classList.remove('active')
    })
    type.classList.add('active')
  })
})

const app = document.querySelector('.morelist .app')
const appcode = document.querySelector('.more .appcode')
app.addEventListener('mouseenter',() => {
  appcode.style.display = 'block'
})
app.addEventListener('mouseleave',() => {
  appcode.style.display = 'none'
})

const wechat = document.querySelector('.morelist .wechat')
const wechatcode = document.querySelector('.more .wechatcode')
wechat.addEventListener('mouseenter',() => {
  wechatcode.style.display = 'block'
})
wechat.addEventListener('mouseleave',() => {
  wechatcode.style.display = 'none'
})