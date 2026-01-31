const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);

// 建立 WebSocket 伺服器
const wss = new WebSocket.Server({ server });

// 設定錄影儲存路徑
// const videoFile = path.join(__dirname, 'socket_record.webm');
const videoFile = path.join("../videoSave",'socket_record.mp4');

// 啟動時清理舊檔
if (fs.existsSync(videoFile)) {
    fs.unlinkSync(videoFile);
    console.log('已清理舊錄影檔');
}

wss.on('connection', (ws) => {
    console.log('✅ 前端已透過 WebSocket 連入');

    ws.on('message', (data) => {
        // data 在這裡是二進位的 Buffer 片段
        fs.appendFileSync(videoFile, data);
        console.log(`[接收] 收到片段: ${data.length} bytes`);
    });

    ws.on('close', () => {
        console.log('❌ 連線已中斷');
    });

    ws.on('error', (err) => {
        console.error('WebSocket 錯誤:', err);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`====================================`);
    console.log(`WebSocket 伺服器已啟動: ws://localhost:${PORT}`);
    console.log(`正在等待網頁連線...`);
    console.log(`====================================`);
});