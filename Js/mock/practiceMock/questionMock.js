const Mock = require('mockjs')
const fs = require('fs')
const path = require('path')

const algorithmTypes = [
  "DynamicProgramming",
  "Queue",
  "BitManipulation",
  "Stack",
  "Mathematics",
  "GreedyAlgorithm",
  "TwoPointers",
  "GraphTheory",
  "ChuanzhiCup",
  "Simulation",
  "HashTable",
  "Binary Search",
  "Other"
]

const difficulties = [
  "Easy",
  "Medium",
  "Hard"
]

const problemTitles = [
  "寻找数组中唯一的数",
  "徒步旅行中的补给站优化问题",
  "数字字符串的格式化处理",
  "数组分块求偶数和",
  "寻找最大葫芦形子数组",
  "小E的怪物挑战（I）",
  "创意标题模糊匹配问题",
  "找出数组中出现次数过半的数",
  "超市货架货物调整策略",
  "小F的代币回血计划",
  "观光景点组合得分最大化",
  "最大UCC子串长度计算",
  "构造特定数组的逆序拼接",
  "数组元素和的最小化",
  "最少前缀操作次数",
  "最大矩形面积计算",
  "小M的数组变换",
  "小U的连续移动次数统计",
  "字典序最小的01字符串构造",
  "比赛选手配对问题",
  "环形数组的最大贡献值",
  "最少字符串操作次数",
  "石子移动最优路径",
  "小R的随机播放顺序生成",
  "DNA序列编辑距离",
  "小U的数字插入问题",
  "游戏英雄升级潜力评估",
  "逃脱路径计算",
  "小D的`abc`变换问题",
  "字符串`ku`的最大出现次数",
  "不同整数的计数",
  "二分数字组合问题"
]

const generatePracticeData = () => {
  const list = []
  for (let i = 1; i <= 1000; i++) {
    const title = problemTitles[(i - 1) % problemTitles.length]
    const type = Mock.Random.pick(algorithmTypes)
    const difficulty = Mock.Random.pick(difficulties)
    
    list.push({
      id: i,
      title: title,
      type: type,
      difficulty: difficulty
    })
  }
  return list
}

const practiceData = generatePracticeData()

const savePath = path.join('C:', 'Users', 'liu', 'Desktop', 'Test', 'Data', 'practiceData', 'practiceData.js')

const content = `export const practiceData = ${JSON.stringify(practiceData, null, 2)}`

fs.writeFileSync(savePath, content, 'utf8')
