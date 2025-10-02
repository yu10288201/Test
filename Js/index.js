const tabs = document.querySelectorAll('.tab-content div')
tabs.forEach((tab) => {
  tab.addEventListener('click',() => {
   tabs.forEach((ele) => {
    ele.classList.remove('active')
   })
   tab.classList.add('active')
  })
})