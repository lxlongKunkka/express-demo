const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// 静态资源目录（存放 HTML/CSS）
app.use(express.static('public'));

// API 接口：/api/info
app.get('/api/info', (req, res) => {
  res.json({
    project: 'express-demo',
    updateTime: new Date().toLocaleString(),
    message: '自动部署成功！'
  });
});

// 启动服务
app.listen(port, () => {
  console.log(`服务运行在 http://localhost:${port}`);
});