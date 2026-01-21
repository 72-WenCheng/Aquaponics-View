import request from '../utils/request';

// 获取广西各地市贡献度数据
export function getContributionData() {
    return request({
        url: '/api/contribution/guangxi',
        method: 'get'
    });
}

// 从腾讯文档获取贡献度数据（需要配置代理）
export function getContributionFromTencentDocs() {
    return request({
        url: '/api/tencent-docs/contribution',
        method: 'get'
    });
}

// 模拟API响应数据
export function getMockContributionData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                code: 200,
                data: [
                    { name: '南宁', value: Math.floor(Math.random() * 50) + 100 },
                    { name: '柳州', value: Math.floor(Math.random() * 40) + 60 },
                    { name: '桂林', value: Math.floor(Math.random() * 50) + 80 },
                    { name: '钦州', value: Math.floor(Math.random() * 30) + 40 },
                    { name: '梧州', value: Math.floor(Math.random() * 25) + 30 },
                    { name: '北海', value: Math.floor(Math.random() * 20) + 25 },
                    { name: '防城港', value: Math.floor(Math.random() * 15) + 20 },
                    { name: '贵港', value: Math.floor(Math.random() * 35) + 45 },
                    { name: '玉林', value: Math.floor(Math.random() * 30) + 35 },
                    { name: '百色', value: Math.floor(Math.random() * 25) + 30 },
                    { name: '河池', value: Math.floor(Math.random() * 20) + 25 },
                    { name: '来宾', value: Math.floor(Math.random() * 15) + 20 },
                    { name: '崇左', value: Math.floor(Math.random() * 10) + 15 },
                ],
                message: '获取成功'
            });
        }, 500); // 模拟网络延迟
    });
}

// WebSocket连接（实时数据推送）
export class ContributionWebSocket {
    constructor(url, onMessage) {
        this.url = url;
        this.onMessage = onMessage;
        this.ws = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
    }

    connect() {
        try {
            this.ws = new WebSocket(this.url);
            
            this.ws.onopen = () => {
                console.log('WebSocket连接成功');
                this.reconnectAttempts = 0;
            };

            this.ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    this.onMessage(data);
                } catch (error) {
                    console.error('解析WebSocket数据失败:', error);
                }
            };

            this.ws.onclose = () => {
                console.log('WebSocket连接关闭');
                this.reconnect();
            };

            this.ws.onerror = (error) => {
                console.error('WebSocket连接错误:', error);
            };
        } catch (error) {
            console.error('创建WebSocket连接失败:', error);
        }
    }

    reconnect() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`尝试重新连接WebSocket (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
            setTimeout(() => {
                this.connect();
            }, 3000);
        }
    }

    disconnect() {
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }

    send(data) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data));
        }
    }
} 