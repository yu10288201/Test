const header = document.querySelector('.header')
const HideHight = 400
window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset
  if (scrollTop > HideHight) {
    header.style.transform = 'translateY(-100%)'
  } else {
    header.style.transform = 'translateY(0)'
  }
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