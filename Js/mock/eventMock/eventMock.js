const Mock = require('mockjs');
const fs = require('fs');
const path = require('path');

const cities = ['长沙', '宁波', '东莞', '潮州', '汕头', '梅州', '哈尔滨', '齐齐哈尔', '北京', '洛阳', '温州', '清远', '福州', '厦门', '泉州', '桂林', '不限'];
const weeks = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const imageFiles = ['code.jpg', 'cooperation.jpg', 'dr.jpg', 'graywolf.png', 'image.png', 'lmz.jpg', 'lulu.png', 'lzs.jpg', 'ph.jpg', 'ps.jpg', 'ps2.jpg', 'sk.jpg', 'todo.webp', 'wz.jpg', 'xf.jpg', 'y.jpg', 'yc.jpg', 'yz.jpg', 'zp.jpg'];

const generateEventData = () => {
  return Mock.mock({
    'list|20': [{
      'id|+1': 1,
      'title': () => Mock.Random.ctitle(5, 30),
      'site': () => Mock.Random.pick(cities),
      'time': () => {
        const month = Mock.Random.integer(1, 12).toString().padStart(2, '0');
        const day = Mock.Random.integer(1, 28).toString().padStart(2, '0');
        const week = Mock.Random.pick(weeks);
        return `${month}-${day} ${week}`;
      },
      'image': () => {
        const fileName = Mock.Random.pick(imageFiles);
        return `../Assests/picture/${fileName}`;
      }
    }]
  }).list;
};

const eventData = generateEventData();
const savePath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'eventData', 'eventData.js');
const content = `export const eventData = ${JSON.stringify(eventData, null, 2)};`;

fs.writeFileSync(savePath, content, 'utf8');
console.log(`事件模拟数据已生成，共${eventData.length}条`);
console.log(`保存路径：${savePath}`);
    