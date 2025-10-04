const Mock = require('mockjs');
const fs = require('fs');
const path = require('path');

const generateRandomArticleData = () => {
  const data = Mock.mock({
    'list|30': [{
      'id|+1': 1,
      'title': () => Mock.Random.ctitle(5, 20)
    }]
  });
  return data.list;
};

const articleData = generateRandomArticleData();
const content = `export const articleData = ${JSON.stringify(articleData, null, 2)};`;
const filePath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'indexData', 'articleData.js');

fs.writeFileSync(filePath, content, 'utf8');
console.log('30条随机文章数据已成功生成到:', filePath);