# 小平工作室前端招新考核 —— 稀土掘金仿站项目
## 1. 项目介绍
  （1）整体架构与数据管理
	
  在按模块化html、css、js、assets、data的基础上，进一步实现了样式和脚本的模块化拆分，通过JavaScript数组方法将本地模拟数据动态转化为DOM结构，实现数据与视图的联动，完整模拟了筛选、搜索、分页等功能，无结果时能给出提示，无接口依赖，独立支撑前端功能。
	
  （2）利用CSS进行美化
	
  运用fixed定位实现多种固定元素及模态框遮罩层与容器的全屏覆盖效果，结合relative和absolute实现复杂层叠效果，包含多种过渡动画，如元素hover时的缩放、位移和阴影变化，导航栏滚动时的显隐过渡，还有遮罩层半透明设计、元素圆角、阴影及文本截断等细节处理。
	
  （3）JavaScript 交互与数据处理逻辑
	
  主要通过数组的map函数将本地静态数据转化为HTML结构（如课程列表、文章卡片），完成视图动态生成；并且完成导航切换、模态框控、导航显隐控制、回车搜索等事件处理，监听操作并触发对应交互（如点击筛选按钮重新渲染数据）；实现多层筛选（课程按类型/类别/VIP 筛选、多维度排序（按时间/热度/价格）和搜索分页（关键词搜索 + AI刷题分页）；按业务规则过滤排序数据，支持搜索匹配与分页控制，无结果时提示用户；搜索框有焦点变化的动态样式调整，列表也能实现展开收起的交互效果，同时通过Data与Mock目录分离管理模拟数据，模拟后端接口逻辑。
## 2. 目录结构
```
├── Page/
│   ├── index.html      
│   ├── hot.html            
│   ├── course.html           
│   ├── live.html           
│   ├── events.html          
│   ├── Rank.html            
│   ├── practice.html    
│   ├── advice.html  
├── Css/
│   ├── main.css      
│   ├── index.css       
│   ├── hot.css
│   ├── course.css
│   ├── live.css
│   ├── events.css    
├── Js/
│   ├── main.js  
│   ├── index.js
│   ├── hot.js
│   ├── course.js
│   ├── live.js
│   ├── events.js
│   ├── mock/
│   │   ├── courseMock/
│   │   ├── booksMock.js
│   │   ├── eventMock/
│   │   │   ├── eventMock.js
│   │   ├── hotMock/
│   │   │   ├── commentsMock.js
│   │   │   ├── hotnewsMock.js
│   │   ├── indexMock/
│   │   │   ├── atticleMock.js
│   │   │   ├── authorMock.js
│   │   │   ├── mockGenerator.js
│   │   │   ├── topicsMock.js
│   │   ├── liveMock/
│   │   │   ├── videoMock.js
│   │   ├── practiceMock/
│   │   │   ├── questionMock.js
│   │   ├── RankMock/
│   │   │   ├── RankArticleMock.js
│   │   │   ├── RankAuthorData.js
├── Data/
│   ├── courseData/
│   │   ├── booksData.js
│   ├── eventData/
│   │   ├── eventData.js
│   ├── hotData/
│   │   ├── commentsData.js
│   │   ├── hotnewsData.js
│   ├── indexData/
│   │   ├── articleData.js
│   │   ├── authorData.js
│   │   ├── mockData.js
│   │   ├── topicsData.js
│   │   ├── typeData.js
│   ├── liveData/
│   │   ├── videoData.js
│   ├── practiceData/
│   │   ├── practiceData.js
│   ├── RankData/
│   │   ├── RankArticleData.js
│   │   ├── RankAuthorData.js
├── Assests/
│   ├── picture/       
│   ├── video/           
│   └── iconfont/       
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```
## 3. 本地运行方式
	 - 其中活动页面的日历插件需要先执行npm install命令安装依赖。
   - 使用 VSCode 的 Live Server 插件，右键 `Page.index.html` 选择 “Open with Live Server”。
## 仓库地址
> https://github.com/yu10288201/Test.git

---
