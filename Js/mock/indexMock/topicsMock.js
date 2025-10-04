const Mock = require('mockjs');
const fs = require('fs');
const path = require('path');

const generateRandomtopicsData = () => {
  const data = Mock.mock({
    'list|30': [{
      'id|+1': 1,
      'title': () => Mock.Random.ctitle(3, 8),
      'hotdata': () => `${Mock.Random.integer(10, 999)}m`,
    }]
  });
  return data.list;
};

const topicsData = generateRandomtopicsData();
const content = `export const topicsData = ${JSON.stringify(topicsData, null, 2)};`;
const filePath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'indexData', 'topicsData.js');

fs.writeFileSync(filePath, content, 'utf8');
console.log('30条随机话题数据已成功生成到:', filePath);