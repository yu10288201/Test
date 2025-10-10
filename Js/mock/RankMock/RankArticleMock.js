const categories = ['Backend', 'Frontend', 'Android', 'iOS', 'AI', 'DevTools', 'Code', 'Read']

const avatarImages = [
  "code.jpg", "cooperation.png", "dr.jpg", "graywolf.png",
  "image.png", "lulu.png", "ps.jpg", "ps2.jpg",
  "sk.jpg", "yz.jpg", "todo.webp", "wz.jpg", "y.jpg", "yc.jpg", "ph.jpg", "zp.jpg", "lmz.jpg", "lzs.jpg", "xf.jpg"
]

const titlePrefixes = {
  'Backend': [
    'Spring Boot 实战', 'MySQL 优化', '分布式系统设计', '微服务架构', 'Java 性能调优',
    'Go 并发编程', 'Redis 缓存策略', 'Kafka 消息队列', 'Elasticsearch 检索', 'Docker 容器化'
  ],
  'Frontend': [
    'React 组件设计', 'Vue 状态管理', 'TypeScript 进阶', 'CSS 布局技巧', '前端性能优化',
    'Webpack 配置', 'Vite 工程化', '小程序开发', 'PWA 实践', '前端安全'
  ],
  'Android': [
    'Jetpack Compose', 'Kotlin 协程', 'Android 性能优化', '组件化架构', '自定义 View',
    '权限管理', '网络框架', '数据存储', '推送服务', '应用加固'
  ],
  'iOS': [
    'SwiftUI 开发', 'Objective-C 混编', 'iOS 性能优化', '组件化方案', 'Swift 并发',
    '推送通知', '数据持久化', '动画效果', '上架审核', '隐私权限'
  ],
  'AI': [
    '大模型微调', 'LangChain 应用', '机器学习算法', '深度学习框架', '计算机视觉',
    '自然语言处理', 'AI 绘画', 'AIGC 开发', '模型部署', 'Prompt 工程'
  ],
  'DevTools': [
    'VS Code 插件', 'Git 进阶', 'Docker 实战', 'K8s 部署', 'CI/CD 流程',
    '性能监控', '日志分析', '调试技巧', '代码审查', '自动化测试'
  ],
  'Code': [
    '程序员成长', '技术副业', '职场规划', '高效工作', '代码规范',
    '团队协作', '技术选型', '职业转型', '远程工作', '开源贡献'
  ],
  'Read': [
    '技术书单推荐', '编程思想', '架构设计', '计算机基础', '算法图解',
    '设计模式', '技术文档', '阅读方法', '知识管理', '学习资源'
  ]
}

const titleSuffixes = [
  '入门到精通', '实战指南', '原理与实践', '最佳实践', '深度解析',
  '技巧总结', '避坑指南', '从0到1', '进阶之路', '核心原理'
]

function generateTitle(category) {
  const prefix = titlePrefixes[category][Math.floor(Math.random() * titlePrefixes[category].length)]
  const suffix = titleSuffixes[Math.floor(Math.random() * titleSuffixes.length)]
  return `${prefix}${suffix}`
}

function generateAuthorName() {
  const familyNames = ['张', '李', '王', '赵', '陈', '刘', '杨', '黄', '吴', '周']
  const givenNames = ['技术', '编程', '开发', '架构', '程序', '代码', '算法', '数据', '智能', '前端']
  return familyNames[Math.floor(Math.random() * familyNames.length)] + givenNames[Math.floor(Math.random() * givenNames.length)]
}

function generateNumber() {
  return Math.floor(Math.random() * 9999) + 1
}

function generateArticle(id, category) {
  const views = generateNumber()
  const interactions = generateNumber()
  const collections = generateNumber()
  const hot = generateNumber()

  return {
    id,
    title: generateTitle(category),
    author: generateAuthorName(),
    authorAvatar: `../Assests/picture/${avatarImages[Math.floor(Math.random() * avatarImages.length)]}`,
    views,
    interactions,
    collections,
    hot,
    category
  }
}

const totalArticles = 160
const RankArticleData = []

for (let i = 1; i <= totalArticles; i++) {
  const randomCategory = categories[Math.floor(Math.random() * categories.length)]
  RankArticleData.push(generateArticle(i, randomCategory))
}

const fs = require('fs')
const path = 'C:\\Users\\liu\\Desktop\\Test\\Data\\RankData\\RankArtcicleData.js'

const dir = require('path').dirname(path)
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true })
}

fs.writeFileSync(
  path,
  `export const RankArticleData = ${JSON.stringify(RankArticleData, null, 2)}`
)