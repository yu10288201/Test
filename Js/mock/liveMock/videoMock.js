const Mock = require('mockjs');
const fs = require('fs');
const path = require('path');

const generateDateTime = () => {
  const year = 2025;
  const month = Mock.Random.integer(1, 12);
  const day = Mock.Random.integer(1, month === 2 ? 28 : [4,6,9,11].includes(month) ? 30 : 31);
  const hour = Mock.Random.integer(0, 23);
  const minute = Mock.Random.integer(0, 59);
  const pad = (num) => num.toString().padStart(2, '0');
  return `${year}-${pad(month)}-${pad(day)} ${pad(hour)}:${pad(minute)}`;
};

const generateVideoData = () => {
  return Mock.mock({
    'list|100': [{ 
      'id|+1': 1,
      'title': () => Mock.Random.ctitle(5, 30), 
      'time': () => generateDateTime(), 
      'type': () => Mock.Random.integer(1, 5),  
      'state': () => Mock.Random.integer(6, 9)  
    }]
  }).list;
};

const videoData = generateVideoData();
const savePath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'liveData', 'videoData.js');
const content = `export const videoData = ${JSON.stringify(videoData, null, 2)};`;
fs.writeFileSync(savePath, content, 'utf8');

console.log(`视频模拟数据已生成，共${videoData.length}条`);
console.log(`保存路径：${savePath}`);
    