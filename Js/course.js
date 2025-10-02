const courses = document.querySelectorAll('.label_course .courses a')
courses.forEach((ele) => {
  ele.addEventListener('click', (e) => {
    e.preventDefault()
    document.querySelector('.label_course .courses .active').classList.remove('active')
    ele.classList.add('active')
  })
})

const types = document.querySelectorAll('.label_course .types a')
types.forEach((ele) => {
  ele.addEventListener('click', (e) => {
    e.preventDefault()
    document.querySelector('.label_course .types .active').classList.remove('active')
    ele.classList.add('active')
  })
})

const choices = document.querySelectorAll('.choices a')
choices.forEach((ele) => {
  ele.addEventListener('click',(e) => {
    e.preventDefault()
    document.querySelector('.choices .active').classList.remove('active')
    ele.classList.add('active')
  })
})