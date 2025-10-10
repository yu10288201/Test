const categories = ['Backend', 'Frontend', 'Android', 'iOS', 'AI', 'DevTools', 'Code', 'Read']

const avatarImages = [
  "code.jpg", "cooperation.png", "dr.jpg", "graywolf.png",
  "image.png", "lulu.png", "ps.jpg", "ps2.jpg",
  "sk.jpg", "yz.jpg", "todo.webp", "wz.jpg", "y.jpg", "yc.jpg", "ph.jpg", "zp.jpg", "lmz.jpg", "lzs.jpg", "xf.jpg"
]

const authorTitles = [
  '天天摸鱼的', '沉迷技术的', '热爱编程的', '疯狂赶工的', '专注架构的',
  '痴迷算法的', '钻研源码的', '热衷开源的', '深耕领域的', '玩转技术的'
]

const techNames = {
  'Backend': ['Java', 'Go', 'Python', 'PHP', 'C++'],
  'Frontend': ['React', 'Vue', 'Angular', '小程序', 'Web'],
  'Android': ['Android', 'Kotlin', 'Jetpack'],
  'iOS': ['iOS', 'Swift', 'Flutter'],
  'AI': ['AI', '大模型', '机器学习', '深度学习'],
  'DevTools': ['工具', '运维', '测试', 'CI/CD'],
  'Code': ['代码', '职场', '成长', '管理'],
  'Read': ['阅读', '写作', '分享', '学习']
}

function generateAuthorName(category) {
  const title = authorTitles[Math.floor(Math.random() * authorTitles.length)]
  const tech = techNames[category][Math.floor(Math.random() * techNames[category].length)]
  return `${title}${tech}${Math.floor(Math.random() * 100)}`
}

function generateLevel() {
  return `LV.${Math.floor(Math.random() * 8) + 1}`
}

function generateNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generateFormattedNumber(num) {
  if (num >= 10000) {
    return `${(num / 10000).toFixed(1)}w`
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}k`
  }
  return num.toString()
}

function generateAuthor(id, category) {
  const articles = generateNumber(50, 500)
  const likes = generateNumber(1000, 50000)
  const collections = generateNumber(1000, 50000)
  const fans = generateNumber(100, 10000)
  const hot = generateNumber(100, 1000)

  return {
    id,
    name: generateAuthorName(category),
    avatar: `../Assests/picture/${avatarImages[Math.floor(Math.random() * avatarImages.length)]}`,
    level: generateLevel(),
    articles,
    likes: generateFormattedNumber(likes),
    collections: generateFormattedNumber(collections),
    fans,
    hot,
    category
  }
}

const totalAuthors = 160
const RankAuthorData = []

for (let i = 1; i <= totalAuthors; i++) {
  const randomCategory = categories[Math.floor(Math.random() * categories.length)]
  RankAuthorData.push(generateAuthor(i, randomCategory))
}

const fs = require('fs')
const path = 'C:\\Users\\liu\\Desktop\\Test\\Data\\RankData\\RankAuthorData.js'

const dir = require('path').dirname(path)
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true })
}

fs.writeFileSync(
  path,
  `export const RankAuthorData = ${JSON.stringify(RankAuthorData, null, 2)}`
)