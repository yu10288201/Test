const Mock = require('mockjs')
const fs = require('fs')
const path = require('path')

const imageFiles = ['code.jpg', 'cooperation.png', 'dr.jpg', 'graywolf.png', 'image.png', 'lmz.jpg', 'lulu.png', 'lzs.jpg', 'ph.jpg', 'ps.jpg', 'ps2.jpg', 'sk.jpg', 'todo.webp', 'wz.jpg', 'xf.jpg', 'y.jpg', 'yc.jpg', 'yz.jpg', 'zp.jpg']
const careers = ['软件工程师', 'UI设计师', '数据分析师', '产品经理', '前端开发', '后端开发', '测试工程师', '运维工程师', '架构师', '全栈开发', '人工智能工程师', '机器学习专家', '算法工程师', '网络安全专家', '移动开发工程师']

const generateAuthorData = () => {
  return Mock.mock({
    'list|50': [{
      'id|+1': 1,
      'name': () => Mock.Random.cname(),
      'career': () => Mock.Random.pick(careers),
      'image': () => {
        const fileName = Mock.Random.pick(imageFiles)
        return `../Assests/picture/${fileName}`
      }
    }]
  }).list
}

const authorData = generateAuthorData()
const savePath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'indexData', 'authorData.js')
const content = `export const authorData = ${JSON.stringify(authorData, null, 2)};`

fs.writeFileSync(savePath, content, 'utf8')