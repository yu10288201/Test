const Mock = require('mockjs');
const fs = require('fs');

const generateData = () => {
  const images = [
    "code.jpg", "cooperation.png", "dr.jpg", "graywolf.png",
    "image.png", "lulu.png", "ps.jpg", "ps2.jpg",
    "sk.jpg","yz.jpg", "todo.webp", "wz.jpg", "y.jpg", "yc.jpg","ph.jpg","zp.jpg","lmz.jpg","lzs.jpg","xf.jpg"
  ];

  const data = Mock.mock({
    'list|100': [{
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
      'type': () => Mock.Random.pick(['DevTools', 'Android', 'iOS', 'Frontend', 'Backend', 'Code', 'Read','AI']),
      'image': () => images[Mock.Random.integer(0, images.length - 1)]
    }]
  });
  return data.list;
};

const mockData = generateData();

const content = `export const mockData = ${JSON.stringify(mockData, null, 2)};`;
fs.writeFileSync('C:\Users\liu\Desktop\Test\Data\indexData\mockData.js', content, 'utf8');

console.log('模拟数据已生成到 mockData.js 文件');
