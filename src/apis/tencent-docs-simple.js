// 方法三：最简单的腾讯文档对接（推荐新手）
// 这种方式不需要复杂的API，只需要手动配置数据映射

// 腾讯文档数据映射配置
const TENCENT_DOCS_MAPPING = {
    // 你的腾讯文档分享链接
    shareUrl: 'https://docs.qq.com/sheet/DWm10SW1zek5pZXFv?tab=BB08J2',
    
    // 数据映射规则（根据你的腾讯文档表格结构配置）
    dataMapping: {
        // 表格行号映射（从0开始）
        cityColumn: 0,    // 城市名称列
        valueColumn: 1,   // 贡献度数值列
        startRow: 1,      // 数据开始行（跳过表头）
        
        // 城市名称映射（确保与地图数据一致）
        cityNameMap: {
            '南宁': '南宁',
            '柳州': '柳州', 
            '桂林': '桂林',
            '钦州': '钦州',
            '梧州': '梧州',
            '北海': '北海',
            '防城港': '防城港',
            '贵港': '贵港',
            '玉林': '玉林',
            '百色': '百色',
            '河池': '河池',
            '来宾': '来宾',
            '崇左': '崇左'
        }
    }
};

// 模拟从腾讯文档获取数据（实际使用时替换为真实API调用）
export async function getTencentDocsDataSimple() {
    try {
        // 这里模拟从腾讯文档获取的数据
        // 实际使用时，你需要：
        // 1. 创建一个腾讯文档表格
        // 2. 配置表格结构（城市名称、贡献度）
        // 3. 获取文档ID和分享链接
        // 4. 使用真实的API调用替换下面的模拟数据
        
        const mockData = [
            { name: '南宁', value: 120 },
            { name: '柳州', value: 80 },
            { name: '桂林', value: 100 },
            { name: '钦州', value: 60 },
            { name: '梧州', value: 40 },
            { name: '北海', value: 35 },
            { name: '防城港', value: 25 },
            { name: '贵港', value: 45 },
            { name: '玉林', value: 38 },
            { name: '百色', value: 32 },
            { name: '河池', value: 28 },
            { name: '来宾', value: 22 },
            { name: '崇左', value: 18 }
        ];
        
        return {
            code: 200,
            data: mockData,
            message: '从腾讯文档获取成功（模拟）'
        };
    } catch (error) {
        console.error('获取腾讯文档数据失败:', error);
        return {
            code: 500,
            data: [],
            message: '获取失败'
        };
    }
}

// 数据转换函数（将腾讯文档数据转换为地图所需格式）
export function transformTencentDocsData(rawData) {
    try {
        const transformedData = [];
        
        for (const row of rawData) {
            const cityName = row[TENCENT_DOCS_MAPPING.dataMapping.cityColumn];
            const value = parseInt(row[TENCENT_DOCS_MAPPING.dataMapping.valueColumn]) || 0;
            
            // 使用城市名称映射
            const mappedName = TENCENT_DOCS_MAPPING.dataMapping.cityNameMap[cityName] || cityName;
            
            if (mappedName) {
                transformedData.push({
                    name: mappedName,
                    value: value
                });
            }
        }
        
        return transformedData;
    } catch (error) {
        console.error('数据转换失败:', error);
        return [];
    }
}

// 配置说明
export const CONFIG_GUIDE = {
    steps: [
        {
            title: '1. 创建腾讯文档表格',
            content: `
                1. 打开腾讯文档 (docs.qq.com)
                2. 创建新的表格文档
                3. 设置表头：第一列"城市名称"，第二列"贡献度"
                4. 填入广西各地市数据
            `
        },
        {
            title: '2. 获取文档信息',
            content: `
                1. 点击"分享"按钮
                2. 复制分享链接
                3. 从链接中提取文档ID
                4. 设置访问权限为"任何人可查看"
            `
        },
        {
            title: '3. 配置代码',
            content: `
                1. 修改 shareUrl 为你的文档链接
                2. 根据表格结构调整 dataMapping
                3. 确保城市名称与地图数据一致
            `
        },
        {
            title: '4. 测试连接',
            content: `
                1. 运行项目
                2. 选择"腾讯文档"数据源
                3. 点击"开启实时"测试
                4. 检查控制台日志
            `
        }
    ],
    
    exampleTable: `
    | 城市名称 | 贡献度 |
    |---------|--------|
    | 南宁    | 120    |
    | 柳州    | 80     |
    | 桂林    | 100    |
    | 钦州    | 60     |
    | 梧州    | 40     |
    `,
    
    troubleshooting: [
        '如果获取失败，检查文档分享权限',
        '确保城市名称与代码中的映射一致',
        '检查网络连接和跨域设置',
        '查看浏览器控制台错误信息'
    ]
}; 