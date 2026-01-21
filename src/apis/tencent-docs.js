import request from '../utils/request';

// 腾讯文档API配置
const TENCENT_DOCS_CONFIG = {
    // 你的腾讯文档ID（从URL中获取）
    DOC_ID: 'your-doc-id-here',
    // 访问令牌（需要在腾讯文档中获取）
    ACCESS_TOKEN: 'your-access-token-here',
    // API基础URL
    BASE_URL: 'https://docs.qq.com/openapi'
};

// 获取腾讯文档访问令牌
export async function getTencentDocsToken() {
    // 方法1：通过OAuth2.0获取（需要应用注册）
    // 方法2：手动获取（开发阶段）
    return TENCENT_DOCS_CONFIG.ACCESS_TOKEN;
}

// 获取腾讯文档内容
export async function getTencentDocsContent(docId = TENCENT_DOCS_CONFIG.DOC_ID) {
    try {
        const token = await getTencentDocsToken();
        const response = await request({
            url: `${TENCENT_DOCS_CONFIG.BASE_URL}/doc/${docId}/content`,
            method: 'get',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        return response;
    } catch (error) {
        console.error('获取腾讯文档失败:', error);
        throw error;
    }
}

// 解析腾讯文档表格数据
export function parseTencentDocsTable(docContent) {
    try {
        // 假设文档是表格格式，包含城市和贡献度列
        const tableData = docContent.tables?.[0]?.rows || [];
        const contributionData = [];
        
        // 跳过表头，从第二行开始
        for (let i = 1; i < tableData.length; i++) {
            const row = tableData[i];
            if (row.cells && row.cells.length >= 2) {
                contributionData.push({
                    name: row.cells[0]?.text || '',
                    value: parseInt(row.cells[1]?.text) || 0
                });
            }
        }
        
        return contributionData;
    } catch (error) {
        console.error('解析腾讯文档数据失败:', error);
        return [];
    }
}

// 获取广西贡献度数据（从腾讯文档）
export async function getGuangxiContributionFromDocs() {
    try {
        const docContent = await getTencentDocsContent();
        const contributionData = parseTencentDocsTable(docContent);
        
        return {
            code: 200,
            data: contributionData,
            message: '从腾讯文档获取成功'
        };
    } catch (error) {
        return {
            code: 500,
            data: [],
            message: '获取腾讯文档失败'
        };
    }
}

// 更新腾讯文档数据
export async function updateTencentDocsData(docId, data) {
    try {
        const token = await getTencentDocsToken();
        const response = await request({
            url: `${TENCENT_DOCS_CONFIG.BASE_URL}/doc/${docId}/update`,
            method: 'post',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            data: {
                tables: [{
                    rows: data.map(item => ({
                        cells: [
                            { text: item.name },
                            { text: item.value.toString() }
                        ]
                    }))
                }]
            }
        });
        return response;
    } catch (error) {
        console.error('更新腾讯文档失败:', error);
        throw error;
    }
} 