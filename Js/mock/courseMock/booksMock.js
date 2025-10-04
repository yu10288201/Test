const Mock = require('mockjs');
const fs = require('fs');
const path = require('path');

const careers = [
  '作家', '编辑', '教师', '工程师', '设计师',
  '医生', '律师', '程序员', '摄影师', '音乐家',
  'writer', 'editor', 'teacher', 'engineer', 'designer',
  'doctor', 'lawyer', 'programmer', 'photographer', 'musician'
];

const types = ['frontend', 'backend', 'Android', 'iOS', 'AI', 'devTools', 'codeLife', 'read'];

const generateBookData = () => {
  const baseData = Mock.mock({
    'list|100': [{
      'id|+1': 1,
      'title': () => Mock.Random.ctitle(4, 8),
      'coverNumber': () => Mock.Random.integer(1, 100),
      'time': () => Mock.Random.integer(1, 999),
      'description': () => Mock.Random.cparagraph(3, 5),
      'authorName': () => Mock.Random.pick([
        Mock.Random.cname(),
        Mock.Random.name()
      ]),
      'level': () => `Lv${Mock.Random.integer(1, 10)}`,
      'career': () => Mock.Random.pick(careers),
      'chapterCount': () => `${Mock.Random.integer(10, 500)}节`,
      'customerCount': () => `${Mock.Random.integer(10, 10000)}人已购买`,
      'course|1': [0, 1],
      'type': () => Mock.Random.pick(types)
    }]
  }).list;

  return baseData.map(item => {
    if (Math.random() > 0.5) {
      const priceNow = Mock.Random.integer(10, 500);
      return {
        ...item,
        vip: Mock.Random.pick([0, 1]),
        price: {
          isFree: false,
          priceNow,
          priceUsed: priceNow + Mock.Random.integer(5, 200)
        }
      };
    } else {
      return {
        ...item,
        vip: 0,
        price: {
          isFree: true,
          priceNow: 0
        }
      };
    }
  });
};

const bookData = generateBookData();
const savePath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'courseData', 'booksData.js');
const content = `export const booksData = ${JSON.stringify(bookData, null, 2)};`;

fs.writeFileSync(savePath, content, 'utf8');
console.log(`书籍模拟数据已生成，共${bookData.length}条`);
console.log(`保存路径：${savePath}`);