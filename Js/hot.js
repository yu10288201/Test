const navs = document.querySelectorAll('.nav li')
navs.forEach((nav) => {
  nav.addEventListener('click', () => {
    document.querySelector('.nav .active').classList.remove('active')
    nav.classList.add('active')
  })
})



const recommended = document.querySelector('#recommended')
const recommended_navs = document.querySelectorAll('.side-navigator .recommended li')
recommended_navs.forEach((nav) => {
  nav.addEventListener('click', () => {
    if (!recommended.classList.contains('active')) {
      recommended.classList.add('active_sec')
      console.log('w')
    }else{
      nav.classList.add('active')
      recommended.classList.add('active')
    }
  })
})

const commons = document.querySelectorAll('.common')
commons.forEach((nav) => {
  nav.addEventListener('click',() => {
    if(recommended.classList.contains('active_sec')){
      recommended.classList.remove('active_sec')
    }
  })
})