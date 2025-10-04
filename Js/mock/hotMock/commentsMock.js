const Mock = require('mockjs');
const fs = require('fs');
const path = require('path');

const types = [
  'AICoding交流',
  '大模型生态圈',
  '服务端与架构',
  '前端开发圈',
  '今日新鲜事'
];

const generateData = () => {
  return Mock.mock({
    'list|50': [{
      'id|+1': 1,
      'username': () => Mock.Random.cname(),
      'career': () => Mock.Random.pick([
        '高等嵌入式开发工程师',
        '前端开发工程师',
        '后端架构师',
        '数据分析师',
        '产品经理',
        'UI设计师',
        '测试工程师'
      ]),
      'time': () => Mock.Random.integer(1, 60),
      'view': () => Mock.Random.csentence(5, 20),
      'likerClass': () => `liker_${Mock.Random.integer(1, 3)}`,
      'likeCount': () => Mock.Random.integer(1, 1000),
      'commentCount': () => Mock.Random.integer(1, 999),
      'type': () => Mock.Random.pick(types)
    }]
  }).list;
};

const mockData = generateData();
const savePath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'hotData', 'commentsData.js');
const content = `export const commentsData = ${JSON.stringify(mockData, null, 2)};`;

fs.writeFileSync(savePath, content, 'utf8');

console.log(`模拟数据已生成，共${mockData.length}条`);
console.log(`保存路径：${savePath}`);
