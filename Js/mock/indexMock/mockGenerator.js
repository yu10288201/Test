const Mock = require('mockjs')
const fs = require('fs')
const path = require('path')

const categoryMap = {
  'DevTools': ['VS Code', 'WebStorm', 'Git', 'Docker', 'Postman'],
  'Android': ['Kotlin', 'Jetpack Compose', 'Android Studio', 'NDK', 'Material Design'],
  'iOS': ['Swift', 'SwiftUI', 'Xcode', 'Objective-C', 'UIKit'],
  'Frontend': ['React', 'Vue', 'TypeScript', 'CSS3', 'HTML5'],
  'Backend': ['Node.js', 'Spring Boot', 'Django', 'Express', 'GraphQL'],
  'Code': ['Clean Code', 'Design Patterns', 'Refactoring', 'Unit Testing', 'Debugging'],
  'Read': ['Tech Books', 'Blogs', 'Documentation', 'Tutorials', 'Case Studies'],
  'AI': ['Machine Learning', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision']
}

const generateTypeData = () => {
  return Object.entries(categoryMap).map(([mainType, subTypes]) => ({
    mainType,
    subTypes
  }))
}

const generateContentData = () => {
  const images = [
    "code.jpg", "cooperation.png", "dr.jpg", "graywolf.png",
    "image.png", "lulu.png", "ps.jpg", "ps2.jpg",
    "sk.jpg","yz.jpg", "todo.webp", "wz.jpg", "y.jpg", "yc.jpg","ph.jpg","zp.jpg","lmz.jpg","lzs.jpg","xf.jpg"
  ]

  return Mock.mock({
    'list|200': [{
      'id|+1': 1,
      'title': () => Mock.Random.pick([
        '保研成功上岸', '前端项目实战总结', '算法刷题秘籍',
        'Python数据分析入门', '职场沟通技巧', '高效时间管理方法',
        '日常经验交流'
      ]),
      'abstract': () => Mock.Random.csentence(15, 50),
      'author': () => Mock.Random.cname(),
      'time': () => `${Mock.Random.integer(1, 30)}天前`,
      'readCount': () => `${Mock.Random.integer(10, 999)}w+`,
      'likeCount': () => `${Mock.Random.integer(5, 500)}w+`,
      'type': () => {
        const mainTypes = Object.keys(categoryMap)
        return Mock.Random.pick(mainTypes)
      },
      'type_sec': function() {
        const subTypes = categoryMap[this.type]
        return Mock.Random.pick(subTypes)
      },
      'image': () => images[Mock.Random.integer(0, images.length - 1)]
    }]
  }).list
}

const typeData = generateTypeData()
const contentData = generateContentData()

const typeDataPath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'indexData', 'typeData.js')
const mockDataPath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'indexData', 'mockData.js')

fs.writeFileSync(
  typeDataPath,
  `export const typeData = ${JSON.stringify(typeData, null, 2)}`,
  'utf8'
)

fs.writeFileSync(
  mockDataPath,
  `export const mockData = ${JSON.stringify(contentData, null, 2)}`,
  'utf8'
)
