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
more.addEventListener('click', (e) => {
  e.preventDefault()
})

const searchInput = document.querySelector('.header input');
searchInput.addEventListener('focus', () => {
  header.classList.add('input-focused');
});
searchInput.addEventListener('blur', () => {
  header.classList.remove('input-focused');
});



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
app.addEventListener('mouseenter', () => {
  appcode.style.display = 'block'
})
app.addEventListener('mouseleave', () => {
  appcode.style.display = 'none'
})

const wechat = document.querySelector('.morelist .wechat')
const wechatcode = document.querySelector('.more .wechatcode')
wechat.addEventListener('mouseenter', () => {
  wechatcode.style.display = 'block'
})
wechat.addEventListener('mouseleave', () => {
  wechatcode.style.display = 'none'
})

const log_register = document.querySelector('.log_register')
const modalMask = document.querySelector('.modal-mask')
const modalContainer = document.querySelector('.modal-container');
const closeBtn = document.querySelector('.modal-close')
const page_modal = document.querySelector('.page-modal')
const iframe = document.getElementById('page-iframe')
const wx = document.querySelector('.otherway .pic .wx img')
const wb = document.querySelector('.otherway .pic .wb img')
const github = document.querySelector('.otherway .pic .github img')
const closePage_btn = document.querySelector('.modal-header .close-btn')
const inputs = document.querySelectorAll('.left .info input')

function showModal() {
  modalMask.classList.add('modal-show');
  modalContainer.classList.add('modal-show');
  document.body.style.overflow = 'hidden';
}
function hideModal() {
  modalMask.classList.remove('modal-show');
  modalContainer.classList.remove('modal-show');
  document.body.style.overflow = 'auto';
}

inputs.forEach((e) => {
  e.addEventListener('click', () => {
    document.querySelector('.left .info input.active').classList.remove('active')
    e.classList.add('active')
  })
})

function openWeibo() {
  page_modal.classList.add('show');
  iframe.src = 'https://api.weibo.com/oauth2/authorize?client_id=2380925997&response_type=code&display=mobile&state=3d4f19fd3gAToVCgoVPZIGQzNGYwZWQ3NWJhM2U4ZDgxMWU2NDA5M2QxNzk1ZWE1oU6-aHR0cHM6Ly9qdWVqaW4uY24vb2F1dGgtcmVzdWx0oVYBoUkAoUQAoUHRCjChTdEKMKFIqWp1ZWppbi5jbqFSBKJQTNEE_KZBQ1RJT06goUyyaHR0cHM6Ly9qdWVqaW4uY24voVTZIDM0OTkxZmNmNmNmNDIzZjU2NmE1NTdmYzU3YmMwNDdloVcAoUYAolNBAKFVw6JNTMI%3D&redirect_uri=https%3A%2F%2Fjuejin.cn%2Fpassport%2Fauth%2Flogin_success'; // 设置iframe的 src 加载新页面
  document.body.style.overflow = 'hidden';
}
wb.addEventListener('click', openWeibo)

function openWeixin() {
  page_modal.classList.add('show');
  iframe.src = 'https://open.weixin.qq.com/connect/qrconnect?appid=wx5059f665cac93f16&redirect_uri=https%3A%2F%2Fjuejin.cn%2Fpassport%2Fauth%2Flogin_success&response_type=code&scope=snsapi_login&state=07c155863gAToVCgoVPZIDJjYTExOWU5ZjI4YmI5OTFjYzljNjgxODc5M2Y2ZjA1oU6-aHR0cHM6Ly9qdWVqaW4uY24vb2F1dGgtcmVzdWx0oVYBoUkAoUQAoUHRCjChTdEKMKFIqWp1ZWppbi5jbqFSBKJQTNEE_aZBQ1RJT06goUyyaHR0cHM6Ly9qdWVqaW4uY24voVTZIDEzZTg4ZGY2OGJhNGViN2ZmOGFmMGUyYzA5NmU5MWJloVcAoUYAolNBAKFVw6JNTMI%253D#wechat_redirect'
  document.body.style.overflow = 'hidden';
}
wx.addEventListener('click', openWeixin)

function openGithub() {
  page_modal.classList.add('show');
  iframe.src = 'https://github.com/login/oauth/authorize?client_id=60483ab971aa5416e000&redirect_uri=https://juejin.cn/passport/auth/login_success&state=516f12d83gAToVCgoVPZIDJjODQ0ZTYwNTQ1YWEzMjUyMzQ0MmFlMDY5MjI5MzNjoU6-aHR0cHM6Ly9qdWVqaW4uY24vb2F1dGgtcmVzdWx0oVYBoUkAoUQAoUHRCjChTdEKMKFIqWp1ZWppbi5jbqFSBKJQTNEEFaZBQ1RJT06goUyyaHR0cHM6Ly9qdWVqaW4uY24voVTZIGFiZWM2NTRlMmZmMTdkZTZkM2M4NTViNTAxOGI0NmRloVcAoUYAolNBAKFVw6JNTMI%3D&allow_signup=true&scope=user:email'
  document.body.style.overflow = 'hidden';
}
github.addEventListener('click', openGithub)


function closeModal() {
  page_modal.classList.remove('show');
  iframe.src = ''; // 清空iframe
  document.body.style.overflow = 'auto';
}

closePage_btn.addEventListener('click', closeModal)

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('show')) {
    closeModal();
  }
})



log_register.addEventListener('click', (e) => {
  e.preventDefault()
  showModal()
})
closeBtn.addEventListener('click', hideModal);