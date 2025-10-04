const Mock = require('mockjs');
const fs = require('fs');
const path = require('path');

const generateData = () => {
  return Mock.mock({
    'list|30': [{
      'id|+1': 1,
      'title': () => Mock.Random.csentence(4, 8),
      'hotdata': () => Mock.Random.integer(1, 1000),
    }]
  }).list;
};

const mockData = generateData();
const savePath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'hotData', 'hotnewsData.js');
const content = `export const hotnewsData = ${JSON.stringify(mockData, null, 2)};`;

fs.writeFileSync(savePath, content, 'utf8');

console.log(`模拟数据已生成，共${mockData.length}条`);
console.log(`保存路径：${savePath}`);
