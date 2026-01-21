const express = require('express');
const cors = require('cors'); // 新增
const fs = require('fs');
const path = require('path');
const app = express();
const DATA_FILE = path.join(__dirname, 'data', 'contribution.json');
const VULN_FILE = path.join(__dirname, 'data', 'security_vuln_stats.json');

app.use(cors()); // 新增
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 读取贡献度数据
app.get('/api/contribution', (req, res) => {
  fs.readFile(DATA_FILE, 'utf-8', (err, data) => {
    if (err) return res.status(500).json({ code: 500, message: '读取数据失败' });
    res.json({ code: 200, data: JSON.parse(data) });
  });
});

// 更新某地市贡献度
app.post('/api/contribution', (req, res) => {
  const { name, value } = req.body;
  if (!name || typeof value !== 'number') {
    return res.status(400).json({ code: 400, message: '参数错误' });
  }
  fs.readFile(DATA_FILE, 'utf-8', (err, data) => {
    if (err) return res.status(500).json({ code: 500, message: '读取数据失败' });
    let arr = [];
    try { arr = JSON.parse(data); } catch { arr = []; }
    const idx = arr.findIndex(item => item.name === name);
    if (idx >= 0) {
      arr[idx].value = value;
    } else {
      arr.push({ name, value });
    }
    fs.writeFile(DATA_FILE, JSON.stringify(arr, null, 2), err2 => {
      if (err2) return res.status(500).json({ code: 500, message: '写入数据失败' });
      res.json({ code: 200, message: '更新成功', data: arr });
    });
  });
});

// 读取安全漏洞统计数据
app.get('/api/security-vulnerabilities', (req, res) => {
  fs.readFile(VULN_FILE, 'utf-8', (err, data) => {
    if (err) return res.json({ code: 500, msg: '读取漏洞统计失败', data: null });
    res.json({ code: 200, data: JSON.parse(data) });
  });
});

// 启动服务
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`贡献度管理后台已启动：http://localhost:${PORT}`);
}); 