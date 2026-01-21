<template>
  <div class="panel map-panel">
    <h2 class="panel-title">广西区域贡献度</h2>
    <div ref="chartRef" class="echart-map"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as echarts from 'echarts';
import guangxiGeoJSON from '@/assets/json/guangXiMap.json.json';

const chartRef = ref(null);
let chartInstance = null;
const contributionData = ref([]);
let timer = null;

const fetchData = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/contribution');
    const json = await res.json();
    contributionData.value = json.data;
  } catch (e) {
    contributionData.value = [];
  }
};

// 广西区县到地市映射表（全量，含所有区县和地级市）
const countyToCity = {
  // 南宁
  '兴宁区': '南宁','青秀区': '南宁','江南区': '南宁','西乡塘区': '南宁','良庆区': '南宁','邕宁区': '南宁','武鸣区': '南宁','隆安县': '南宁','马山县': '南宁','上林县': '南宁','宾阳县': '南宁','横州市': '南宁',
  // 柳州
  '城中区': '柳州','鱼峰区': '柳州','柳南区': '柳州','柳北区': '柳州','柳江区': '柳州','柳城县': '柳州','鹿寨县': '柳州','融安县': '柳州','融水苗族自治县': '柳州','三江侗族自治县': '柳州',
  // 桂林
  '秀峰区': '桂林','叠彩区': '桂林','象山区': '桂林','七星区': '桂林','雁山区': '桂林','临桂区': '桂林','阳朔县': '桂林','灵川县': '桂林','全州县': '桂林','兴安县': '桂林','永福县': '桂林','灌阳县': '桂林','龙胜各族自治县': '桂林','资源县': '桂林','平乐县': '桂林','荔浦市': '桂林','恭城瑶族自治县': '桂林',
  // 梧州
  '万秀区': '梧州','长洲区': '梧州','龙圩区': '梧州','苍梧县': '梧州','藤县': '梧州','蒙山县': '梧州',
  // 北海
  '海城区': '北海','银海区': '北海','铁山港区': '北海','合浦县': '北海',
  // 防城港
  '港口区': '防城港','防城区': '防城港','上思县': '防城港','东兴市': '防城港',
  // 钦州
  '钦南区': '钦州','钦北区': '钦州','灵山县': '钦州','浦北县': '钦州',
  // 贵港
  '港北区': '贵港','港南区': '贵港','覃塘区': '贵港','平南县': '贵港','桂平市': '贵港',
  // 玉林
  '玉州区': '玉林','福绵区': '玉林','容县': '玉林','陆川县': '玉林','博白县': '玉林','兴业县': '玉林','北流市': '玉林',
  // 百色
  '右江区': '百色','田阳区': '百色','田东县': '百色','平果市': '百色','德保县': '百色','靖西市': '百色','那坡县': '百色','凌云县': '百色','乐业县': '百色','田林县': '百色','西林县': '百色','隆林各族自治县': '百色',
  // 贺州
  '八步区': '贺州','平桂区': '贺州','昭平县': '贺州','钟山县': '贺州','富川瑶族自治县': '贺州',
  // 河池
  '金城江区': '河池','宜州区': '河池','南丹县': '河池','天峨县': '河池','凤山县': '河池','东兰县': '河池','罗城仫佬族自治县': '河池','环江毛南族自治县': '河池','巴马瑶族自治县': '河池','都安瑶族自治县': '河池','大化瑶族自治县': '河池',
  // 来宾
  '兴宾区': '来宾','忻城县': '来宾','象州县': '来宾','武宣县': '来宾','金秀瑶族自治县': '来宾','合山市': '来宾',
  // 崇左
  '江州区': '崇左','扶绥县': '崇左','宁明县': '崇左','龙州县': '崇左','大新县': '崇左','天等县': '崇左','凭祥市': '崇左',
};

const geoOption = {
  map: 'guangxi',
  roam: true,
  label: {
    show: true,
    color: '#8fd3ff',
    fontSize: 12,
    fontWeight: 'bold',
    formatter: name => {
      const cities = ['南宁','柳州','桂林','钦州','梧州','北海','防城港','贵港','玉林','百色','河池','来宾','崇左'];
      return cities.includes(name) ? name : '';
    }
  },
  itemStyle: {
    borderColor: '#39c5bb',
    borderWidth: 1,
    areaColor: '#0a2740',
    shadowColor: '#39c5bb',
    shadowBlur: 10
  },
  emphasis: {
    label: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
    itemStyle: { areaColor: '#39c5bb' }
  }
};

const getOption = () => ({
  geo: geoOption,
  series: [
    {
      type: 'map',
      map: 'guangxi',
      geoIndex: 0,
      data: contributionData.value,
      label: geoOption.label,
      itemStyle: geoOption.itemStyle,
      emphasis: geoOption.emphasis
    }
  ],
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(10,40,80,0.95)',
    borderColor: '#39c5bb',
    borderWidth: 1,
    textStyle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    formatter: function(params) {
      const cities = ['南宁','柳州','桂林','梧州','北海','防城港','钦州','贵港','玉林','百色','贺州','河池','来宾','崇左'];
      let cityName = params.name;
      if (!cities.includes(cityName) && countyToCity[cityName]) {
        cityName = countyToCity[cityName];
      }
      // 兼容地市名带"市"或不带"市"
      const normalize = name => name.replace(/市$/, '');
      if (cities.includes(normalize(cityName))) {
        const cityData = contributionData.value.find(item => normalize(item.name) === normalize(cityName));
        if (cityData) {
          return `${normalize(cityName)}<br/>贡献度：<span style='color:#39c5bb;font-size:20px;font-weight:bold;'>${cityData.value}</span>`;
        } else {
          return `${normalize(cityName)}<br/>贡献度：<span style='color:#aaa'>无数据</span>`;
        }
      }
      return '';
    }
  }
});

const renderChart = (option) => {
  if (!chartInstance && chartRef.value) {
    chartInstance = echarts.init(chartRef.value);
    echarts.registerMap('guangxi', guangxiGeoJSON);
  }
  if (chartInstance) {
    chartInstance.setOption(option, true);
  }
};

onMounted(() => {
  fetchData();
  timer = setInterval(fetchData, 10000);
  renderChart(getOption());
});
onUnmounted(() => {
  clearInterval(timer);
  if (chartInstance) {
    chartInstance.dispose();
    chartInstance = null;
  }
});

watch(contributionData, () => {
  renderChart(getOption());
});
</script>

<style scoped>
.map-panel {
  min-height: 320px;
  height: 100%;
  display: flex;
  flex-direction: column;
}
.echart-map {
  width: 100%;
  height: 100%;
  min-height: 300px;
}
</style> 