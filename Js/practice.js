import { practiceData } from "../Data/practiceData/practiceData.js"

document.addEventListener('DOMContentLoaded', () => {
  const typesList = document.querySelector('.typesList ul')
  const leftBtn = document.querySelector('.control .left')
  const rightBtn = document.querySelector('.control .right')
  const scrollStep = 480
  leftBtn.addEventListener('click', () => {
    typesList.scrollBy({ left: -scrollStep, behavior: 'smooth' })
  })
  rightBtn.addEventListener('click', () => {
    typesList.scrollBy({ left: scrollStep, behavior: 'smooth' })
  })

  const questionList = document.getElementById('questionList')
  const pagination = document.getElementById('pagination')
  const PAGE_SIZE = 50
  let currentPage = 1
  let currentType = '全部'
  let currentDifficulty = ''

  const typeMap = {
    '全部': '',
    '动态规划': 'DynamicProgramming',
    '队列': 'Queue',
    '位运算': 'BitManipulation',
    '栈': 'Stack',
    '贪心': 'GreedyAlgorithm',
    '双指针': 'TwoPointers',
    '图论': 'GraphTheory',
    '传智杯': 'ChuanzhiCup',
    '模拟': 'Simulation',
    '哈希表': 'HashTable',
    '二分查找': 'BinarySearch',
    '其他': 'Other'
  }

  function filterData() {
    let filtered = practiceData
    if (currentType !== '全部') {
      filtered = filtered.filter(q => q.type === typeMap[currentType])
    }
    if (currentDifficulty) {
      filtered = filtered.filter(q => q.difficulty === currentDifficulty)
    }
    return filtered
  }

  function getTotalPages() {
    const filtered = filterData()
    return Math.ceil(filtered.length / PAGE_SIZE) || 1
  }

  function renderQuestions() {
    const filtered = filterData()
    const start = (currentPage - 1) * PAGE_SIZE
    const end = start + PAGE_SIZE
    const pageQuestions = filtered.slice(start, end)
    questionList.innerHTML = ''
    pageQuestions.forEach(question => {
      const item = document.createElement('div')
      item.className = 'question-item'
      item.innerHTML = `
        ${question.id}. ${question.title}
        <span class="difficulty ${question.difficulty}" style="background-color: #${question.difficulty === 'Easy' ? '86e8a6' :
          question.difficulty === 'Medium' ? '69b1ff' : 'ff7d7d'
        }"></span>
      `
      questionList.appendChild(item)
    })
  }

  function renderPagination() {
    const totalPages = getTotalPages()
    pagination.innerHTML = ''
    const prevBtn = document.createElement('span')
    prevBtn.className = 'prev'
    prevBtn.innerHTML = '&lt;'
    prevBtn.disabled = currentPage === 1
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--
        renderQuestions()
        renderPagination()
      }
    })
    pagination.appendChild(prevBtn)

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) < 2) {
        const pageBtn = document.createElement('span')
        pageBtn.className = `page${i === currentPage ? ' active' : ''}`
        pageBtn.dataset.page = i
        pageBtn.textContent = i
        pageBtn.addEventListener('click', () => {
          currentPage = i
          renderQuestions()
          renderPagination()
        })
        pagination.appendChild(pageBtn)
      } else if (i === currentPage - 2 || i === currentPage + 2) {
        const ellipsis = document.createElement('span')
        ellipsis.className = 'ellipsis'
        ellipsis.textContent = '...'
        pagination.appendChild(ellipsis)
      }
    }

    const nextBtn = document.createElement('span')
    nextBtn.className = 'next'
    nextBtn.innerHTML = '&gt;'
    nextBtn.disabled = currentPage === totalPages
    nextBtn.addEventListener('click', () => {
      if (currentPage < totalPages) {
        currentPage++
        renderQuestions()
        renderPagination()
      }
    })
    pagination.appendChild(nextBtn)
  }

  const typeItems = document.querySelectorAll('.typesList .list-item')
  typeItems.forEach(item => {
    item.addEventListener('click', () => {
      document.querySelector('.typesList li.active').classList.remove('active')
      item.classList.add('active')
      currentType = item.textContent.trim()
      currentPage = 1
      renderQuestions()
      renderPagination()
    })
  })

  const difficultySelect = document.getElementById('nandu')
  difficultySelect.addEventListener('change', () => {
    currentDifficulty = difficultySelect.value
    currentPage = 1
    renderQuestions()
    renderPagination()
  })

  const searchSpecific = document.querySelector('.search input')
  searchSpecific.addEventListener('keydown', (e) => {
    if (e.keyCode === 13) {
      const keyword = searchSpecific.value.trim()
      handleSearch(keyword)
    }
  })

  function handleSearch(keyword) {
    currentPage = 1
    let filtered = filterData()
    if (!keyword) {
      renderQuestions()
      renderPagination()
      return
    }
    const isNumber = /^\d+$/.test(keyword)
    if (isNumber) {
      filtered = filtered.filter(question =>
        question.id.toString().includes(keyword)
      )
    } else {
      filtered = filtered.filter(question =>
        question.title.toLowerCase().includes(keyword.toLowerCase())
      )
    }
    const start = (currentPage - 1) * PAGE_SIZE
    const end = start + PAGE_SIZE
    const pageQuestions = filtered.slice(start, end)
    questionList.innerHTML = ''
    if (filtered.length === 0) {
      questionList.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 20px; color: #999;">
          暂无符合条件的过滤结果
        </div>
      `
      pagination.innerHTML = ''
      return
    }
    pageQuestions.forEach(question => {
      const item = document.createElement('div')
      item.className = 'question-item'
      item.innerHTML = `
        ${question.id}. ${question.title}
        <span class="difficulty ${question.difficulty}" style="background-color: #${question.difficulty === 'Easy' ? '86e8a6' :
          question.difficulty === 'Medium' ? '69b1ff' : 'ff7d7d'
        }"></span>
      `
      questionList.appendChild(item)
    })

    const searchTotalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1
    const originalGetTotalPages = getTotalPages
    getTotalPages = () => searchTotalPages
    renderPagination()
    getTotalPages = originalGetTotalPages
  }
  const searchIcon = document.querySelector('.search .iconfont')
  searchIcon.addEventListener('click', () => {
    const keyword = searchSpecific.value.trim()
    handleSearch(keyword)
  })


  renderQuestions()
  renderPagination()
})