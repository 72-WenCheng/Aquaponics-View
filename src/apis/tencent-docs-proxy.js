import request from '../utils/request';

// 方法二：通过代理服务器获取腾讯文档数据
// 这种方式更简单，不需要复杂的认证

// 腾讯文档分享链接（公开访问）
const TENCENT_DOCS_SHARE_URL = 'https://docs.qq.com/sheet/DWm10SW1zek5pZXFv?tab=BB08J2';

// 通过代理服务器获取腾讯文档数据
export async function getTencentDocsViaProxy() {
    try {
        // 使用你的代理服务器
        const response = await request({
            url: '/api/proxy/tencent-docs',
            method: 'get',
            params: {
                url: TENCENT_DOCS_SHARE_URL
            }
        });
        
        return {
            code: 200,
            data: parseProxyData(response.data),
            message: '通过代理获取成功'
        };
    } catch (error) {
        console.error('代理获取腾讯文档失败:', error);
        return {
            code: 500,
            data: [],
            message: '代理获取失败'
        };
    }
}

// 解析代理返回的数据
function parseProxyData(htmlContent) {
    try {
        // 这里需要根据实际的腾讯文档HTML结构来解析
        // 通常腾讯文档会包含表格数据
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlContent, 'text/html');
        
        // 查找表格数据
        const tableRows = doc.querySelectorAll('table tr');
        const contributionData = [];
        
        // 跳过表头
        for (let i = 1; i < tableRows.length; i++) {
            const cells = tableRows[i].querySelectorAll('td');
            if (cells.length >= 2) {
                const cityName = cells[0]?.textContent?.trim();
                const value = parseInt(cells[1]?.textContent?.trim()) || 0;
                
                if (cityName) {
                    contributionData.push({
                        name: cityName,
                        value: value
                    });
                }
            }
        }
        
        return contributionData;
    } catch (error) {
        console.error('解析代理数据失败:', error);
        return [];
    }
}

// 方法三：直接使用CSV导出链接
export async function getTencentDocsCSV() {
    try {
        // 腾讯文档CSV导出链接
        const csvUrl = `${TENCENT_DOCS_SHARE_URL}/csv`;
        
        const response = await request({
            url: '/api/proxy/csv',
            method: 'get',
            params: { url: csvUrl }
        });
        
        return {
            code: 200,
            data: parseCSVData(response.data),
            message: 'CSV数据获取成功'
        };
    } catch (error) {
        console.error('获取CSV数据失败:', error);
        return {
            code: 500,
            data: [],
            message: 'CSV获取失败'
        };
    }
}

// 解析CSV数据
function parseCSVData(csvContent) {
    try {
        const lines = csvContent.split('\n');
        const contributionData = [];
        
        // 跳过表头
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line) {
                const [cityName, value] = line.split(',').map(item => item.trim());
                if (cityName && !isNaN(value)) {
                    contributionData.push({
                        name: cityName,
                        value: parseInt(value)
                    });
                }
            }
        }
        
        return contributionData;
    } catch (error) {
        console.error('解析CSV数据失败:', error);
        return [];
    }
} 