import { eventData } from "../Data/eventData/eventData.js"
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
  })
})  