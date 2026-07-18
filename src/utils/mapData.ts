export interface CityData {
  name: string
  value: number
  lng: number
  lat: number
  level: string
}

export interface ProvinceData {
  name: string
  value: number
  cities: CityData[]
}

export const provinceCoords: Record<string, [number, number]> = {
  '北京市': [116.46, 39.92],
  '天津市': [117.2, 39.13],
  '河北省': [114.51, 38.04],
  '山西省': [112.53, 37.87],
  '内蒙古自治区': [111.65, 40.82],
  '辽宁省': [123.43, 41.8],
  '吉林省': [125.35, 43.82],
  '黑龙江省': [126.63, 45.8],
  '上海市': [121.48, 31.22],
  '江苏省': [118.78, 32.04],
  '浙江省': [120.19, 30.26],
  '安徽省': [117.27, 31.86],
  '福建省': [119.29, 26.07],
  '江西省': [115.89, 28.68],
  '山东省': [117, 36.65],
  '河南省': [113.65, 34.76],
  '湖北省': [114.31, 30.52],
  '湖南省': [112.94, 28.23],
  '广东省': [113.23, 23.16],
  '广西壮族自治区': [108.33, 22.84],
  '海南省': [110.35, 20.02],
  '重庆市': [106.54, 29.59],
  '四川省': [104.06, 30.57],
  '贵州省': [106.63, 26.65],
  '云南省': [102.73, 24.84],
  '西藏自治区': [91.11, 29.97],
  '陕西省': [108.95, 34.27],
  '甘肃省': [103.82, 36.07],
  '青海省': [101.74, 36.56],
  '宁夏回族自治区': [106.27, 38.47],
  '新疆维吾尔自治区': [87.68, 43.77],
  '香港特别行政区': [114.17, 22.32],
  '澳门特别行政区': [113.54, 22.19],
  '台湾省': [121.5, 25.05],
}

export const cityCoords: Record<string, [number, number]> = {
  '北京市': [116.46, 39.92],
  '天津市': [117.2, 39.13],
  '石家庄市': [114.48, 38.03],
  '唐山市': [118.19, 39.63],
  '秦皇岛市': [119.57, 39.95],
  '邯郸市': [114.47, 36.6],
  '太原市': [112.53, 37.87],
  '大同市': [113.3, 40.12],
  '呼和浩特市': [111.65, 40.82],
  '包头市': [109.83, 40.65],
  '沈阳市': [123.43, 41.8],
  '大连市': [121.62, 38.92],
  '长春市': [125.35, 43.82],
  '吉林市': [126.57, 43.87],
  '哈尔滨市': [126.63, 45.8],
  '齐齐哈尔市': [123.97, 47.33],
  '上海市': [121.48, 31.22],
  '南京市': [118.78, 32.04],
  '苏州市': [120.62, 31.32],
  '杭州市': [120.19, 30.26],
  '宁波市': [121.55, 29.87],
  '合肥市': [117.27, 31.86],
  '福州市': [119.29, 26.07],
  '厦门市': [118.1, 24.47],
  '南昌市': [115.89, 28.68],
  '济南市': [117, 36.65],
  '青岛市': [120.33, 36.07],
  '郑州市': [113.65, 34.76],
  '洛阳市': [112.45, 34.62],
  '武汉市': [114.31, 30.52],
  '长沙市': [112.94, 28.23],
  '广州市': [113.23, 23.16],
  '深圳市': [114.07, 22.62],
  '南宁市': [108.33, 22.84],
  '海口市': [110.35, 20.02],
  '重庆市': [106.54, 29.59],
  '成都市': [104.06, 30.57],
  '贵阳市': [106.63, 26.65],
  '昆明市': [102.73, 24.84],
  '拉萨市': [91.11, 29.97],
  '西安市': [108.95, 34.27],
  '兰州市': [103.82, 36.07],
  '西宁市': [101.74, 36.56],
  '银川市': [106.27, 38.47],
  '乌鲁木齐市': [87.68, 43.77],
}

export const provinceDataList: ProvinceData[] = [
  {
    name: '北京市',
    value: 2856,
    cities: [
      { name: '北京市', value: 2856, lng: 116.46, lat: 39.92, level: 'city' },
    ],
  },
  {
    name: '天津市',
    value: 1856,
    cities: [
      { name: '天津市', value: 1856, lng: 117.2, lat: 39.13, level: 'city' },
    ],
  },
  {
    name: '河北省',
    value: 5623,
    cities: [
      { name: '石家庄市', value: 1256, lng: 114.48, lat: 38.03, level: 'city' },
      { name: '唐山市', value: 986, lng: 118.19, lat: 39.63, level: 'city' },
      { name: '秦皇岛市', value: 456, lng: 119.57, lat: 39.95, level: 'city' },
      { name: '邯郸市', value: 876, lng: 114.47, lat: 36.6, level: 'city' },
      { name: '保定市', value: 768, lng: 115.48, lat: 38.85, level: 'city' },
      { name: '张家口市', value: 326, lng: 114.88, lat: 40.82, level: 'city' },
    ],
  },
  {
    name: '山西省',
    value: 3256,
    cities: [
      { name: '太原市', value: 956, lng: 112.53, lat: 37.87, level: 'city' },
      { name: '大同市', value: 456, lng: 113.3, lat: 40.12, level: 'city' },
      { name: '长治市', value: 386, lng: 113.08, lat: 36.18, level: 'city' },
      { name: '运城市', value: 546, lng: 110.97, lat: 35.03, level: 'city' },
    ],
  },
  {
    name: '内蒙古自治区',
    value: 1856,
    cities: [
      { name: '呼和浩特市', value: 656, lng: 111.65, lat: 40.82, level: 'city' },
      { name: '包头市', value: 436, lng: 109.83, lat: 40.65, level: 'city' },
      { name: '鄂尔多斯市', value: 326, lng: 109.78, lat: 39.82, level: 'city' },
      { name: '赤峰市', value: 256, lng: 118.87, lat: 42.28, level: 'city' },
    ],
  },
  {
    name: '辽宁省',
    value: 4523,
    cities: [
      { name: '沈阳市', value: 1256, lng: 123.43, lat: 41.8, level: 'city' },
      { name: '大连市', value: 986, lng: 121.62, lat: 38.92, level: 'city' },
      { name: '鞍山市', value: 456, lng: 122.85, lat: 41.12, level: 'city' },
      { name: '抚顺市', value: 326, lng: 123.97, lat: 41.88, level: 'city' },
      { name: '本溪市', value: 286, lng: 123.75, lat: 41.32, level: 'city' },
    ],
  },
  {
    name: '吉林省',
    value: 2856,
    cities: [
      { name: '长春市', value: 956, lng: 125.35, lat: 43.82, level: 'city' },
      { name: '吉林市', value: 586, lng: 126.57, lat: 43.87, level: 'city' },
      { name: '四平市', value: 326, lng: 124.37, lat: 43.16, level: 'city' },
      { name: '延边州', value: 256, lng: 129.51, lat: 42.88, level: 'city' },
    ],
  },
  {
    name: '黑龙江省',
    value: 3568,
    cities: [
      { name: '哈尔滨市', value: 1256, lng: 126.63, lat: 45.8, level: 'city' },
      { name: '齐齐哈尔市', value: 456, lng: 123.97, lat: 47.33, level: 'city' },
      { name: '大庆市', value: 386, lng: 124.90, lat: 46.58, level: 'city' },
      { name: '佳木斯市', value: 256, lng: 130.35, lat: 46.83, level: 'city' },
    ],
  },
  {
    name: '上海市',
    value: 5689,
    cities: [
      { name: '上海市', value: 5689, lng: 121.48, lat: 31.22, level: 'city' },
    ],
  },
  {
    name: '江苏省',
    value: 8956,
    cities: [
      { name: '南京市', value: 1856, lng: 118.78, lat: 32.04, level: 'city' },
      { name: '苏州市', value: 2256, lng: 120.62, lat: 31.32, level: 'city' },
      { name: '无锡市', value: 1256, lng: 120.31, lat: 31.49, level: 'city' },
      { name: '常州市', value: 896, lng: 119.97, lat: 31.78, level: 'city' },
      { name: '徐州市', value: 686, lng: 117.20, lat: 34.22, level: 'city' },
    ],
  },
  {
    name: '浙江省',
    value: 7856,
    cities: [
      { name: '杭州市', value: 2256, lng: 120.19, lat: 30.26, level: 'city' },
      { name: '宁波市', value: 1556, lng: 121.55, lat: 29.87, level: 'city' },
      { name: '温州市', value: 986, lng: 120.65, lat: 28.01, level: 'city' },
      { name: '嘉兴市', value: 756, lng: 120.75, lat: 30.77, level: 'city' },
    ],
  },
  {
    name: '安徽省',
    value: 4856,
    cities: [
      { name: '合肥市', value: 1256, lng: 117.27, lat: 31.86, level: 'city' },
      { name: '芜湖市', value: 586, lng: 118.44, lat: 31.35, level: 'city' },
      { name: '蚌埠市', value: 426, lng: 117.34, lat: 32.93, level: 'city' },
      { name: '安庆市', value: 386, lng: 117.05, lat: 30.52, level: 'city' },
    ],
  },
  {
    name: '福建省',
    value: 5236,
    cities: [
      { name: '福州市', value: 1356, lng: 119.29, lat: 26.07, level: 'city' },
      { name: '厦门市', value: 856, lng: 118.1, lat: 24.47, level: 'city' },
      { name: '泉州市', value: 786, lng: 118.58, lat: 24.93, level: 'city' },
      { name: '漳州市', value: 526, lng: 117.61, lat: 24.61, level: 'city' },
    ],
  },
  {
    name: '江西省',
    value: 3656,
    cities: [
      { name: '南昌市', value: 956, lng: 115.89, lat: 28.68, level: 'city' },
      { name: '赣州市', value: 586, lng: 114.94, lat: 25.85, level: 'city' },
      { name: '九江市', value: 456, lng: 115.97, lat: 29.71, level: 'city' },
    ],
  },
  {
    name: '山东省',
    value: 8568,
    cities: [
      { name: '济南市', value: 1556, lng: 117, lat: 36.65, level: 'city' },
      { name: '青岛市', value: 1656, lng: 120.33, lat: 36.07, level: 'city' },
      { name: '烟台市', value: 786, lng: 121.42, lat: 37.46, level: 'city' },
      { name: '潍坊市', value: 826, lng: 119.10, lat: 36.70, level: 'city' },
      { name: '临沂市', value: 656, lng: 118.34, lat: 35.05, level: 'city' },
    ],
  },
  {
    name: '河南省',
    value: 7236,
    cities: [
      { name: '郑州市', value: 1856, lng: 113.65, lat: 34.76, level: 'city' },
      { name: '洛阳市', value: 756, lng: 112.45, lat: 34.62, level: 'city' },
      { name: '开封市', value: 426, lng: 114.35, lat: 34.80, level: 'city' },
      { name: '南阳市', value: 586, lng: 112.53, lat: 33.02, level: 'city' },
    ],
  },
  {
    name: '湖北省',
    value: 5689,
    cities: [
      { name: '武汉市', value: 2256, lng: 114.31, lat: 30.52, level: 'city' },
      { name: '宜昌市', value: 686, lng: 111.28, lat: 30.70, level: 'city' },
      { name: '襄阳市', value: 586, lng: 112.15, lat: 32.08, level: 'city' },
      { name: '荆州市', value: 426, lng: 112.24, lat: 30.33, level: 'city' },
    ],
  },
  {
    name: '湖南省',
    value: 5236,
    cities: [
      { name: '长沙市', value: 1656, lng: 112.94, lat: 28.23, level: 'city' },
      { name: '株洲市', value: 526, lng: 113.16, lat: 27.83, level: 'city' },
      { name: '湘潭市', value: 386, lng: 112.91, lat: 27.82, level: 'city' },
      { name: '衡阳市', value: 556, lng: 112.61, lat: 26.90, level: 'city' },
    ],
  },
  {
    name: '广东省',
    value: 12568,
    cities: [
      { name: '广州市', value: 3256, lng: 113.23, lat: 23.16, level: 'city' },
      { name: '深圳市', value: 2856, lng: 114.07, lat: 22.62, level: 'city' },
      { name: '东莞市', value: 1256, lng: 113.75, lat: 23.02, level: 'city' },
      { name: '佛山市', value: 986, lng: 113.10, lat: 23.02, level: 'city' },
      { name: '惠州市', value: 656, lng: 114.41, lat: 23.11, level: 'city' },
    ],
  },
  {
    name: '广西壮族自治区',
    value: 3256,
    cities: [
      { name: '南宁市', value: 956, lng: 108.33, lat: 22.84, level: 'city' },
      { name: '柳州市', value: 526, lng: 109.41, lat: 24.32, level: 'city' },
      { name: '桂林市', value: 486, lng: 110.28, lat: 25.29, level: 'city' },
    ],
  },
  {
    name: '海南省',
    value: 856,
    cities: [
      { name: '海口市', value: 456, lng: 110.35, lat: 20.02, level: 'city' },
      { name: '三亚市', value: 286, lng: 109.51, lat: 18.25, level: 'city' },
    ],
  },
  {
    name: '重庆市',
    value: 4256,
    cities: [
      { name: '重庆市', value: 4256, lng: 106.54, lat: 29.59, level: 'city' },
    ],
  },
  {
    name: '四川省',
    value: 6568,
    cities: [
      { name: '成都市', value: 2856, lng: 104.06, lat: 30.57, level: 'city' },
      { name: '绵阳市', value: 586, lng: 104.73, lat: 31.47, level: 'city' },
      { name: '德阳市', value: 386, lng: 104.38, lat: 31.13, level: 'city' },
      { name: '宜宾市', value: 456, lng: 104.62, lat: 28.76, level: 'city' },
    ],
  },
  {
    name: '贵州省',
    value: 2568,
    cities: [
      { name: '贵阳市', value: 756, lng: 106.63, lat: 26.65, level: 'city' },
      { name: '遵义市', value: 486, lng: 106.91, lat: 27.71, level: 'city' },
      { name: '六盘水市', value: 286, lng: 104.82, lat: 26.58, level: 'city' },
    ],
  },
  {
    name: '云南省',
    value: 2856,
    cities: [
      { name: '昆明市', value: 956, lng: 102.73, lat: 24.84, level: 'city' },
      { name: '大理市', value: 326, lng: 100.22, lat: 25.60, level: 'city' },
      { name: '丽江市', value: 256, lng: 100.25, lat: 26.86, level: 'city' },
    ],
  },
  {
    name: '西藏自治区',
    value: 256,
    cities: [
      { name: '拉萨市', value: 156, lng: 91.11, lat: 29.97, level: 'city' },
    ],
  },
  {
    name: '陕西省',
    value: 4256,
    cities: [
      { name: '西安市', value: 1856, lng: 108.95, lat: 34.27, level: 'city' },
      { name: '宝鸡市', value: 456, lng: 107.15, lat: 34.36, level: 'city' },
      { name: '咸阳市', value: 426, lng: 108.70, lat: 34.33, level: 'city' },
    ],
  },
  {
    name: '甘肃省',
    value: 1856,
    cities: [
      { name: '兰州市', value: 756, lng: 103.82, lat: 36.07, level: 'city' },
      { name: '天水市', value: 326, lng: 105.72, lat: 34.58, level: 'city' },
      { name: '酒泉市', value: 256, lng: 98.50, lat: 39.74, level: 'city' },
    ],
  },
  {
    name: '青海省',
    value: 456,
    cities: [
      { name: '西宁市', value: 256, lng: 101.74, lat: 36.56, level: 'city' },
    ],
  },
  {
    name: '宁夏回族自治区',
    value: 756,
    cities: [
      { name: '银川市', value: 426, lng: 106.27, lat: 38.47, level: 'city' },
      { name: '石嘴山市', value: 186, lng: 106.39, lat: 39.04, level: 'city' },
    ],
  },
  {
    name: '新疆维吾尔自治区',
    value: 1568,
    cities: [
      { name: '乌鲁木齐市', value: 756, lng: 87.68, lat: 43.77, level: 'city' },
      { name: '喀什市', value: 286, lng: 75.98, lat: 39.47, level: 'city' },
      { name: '克拉玛依市', value: 186, lng: 84.87, lat: 45.59, level: 'city' },
    ],
  },
]

export function getProvinceScatterData(): [number, number, number][] {
  return provinceDataList.map(p => {
    const coord = provinceCoords[p.name] || [100, 35]
    return [coord[0], coord[1], p.value] as [number, number, number]
  })
}

export function getCityScatterData(provinceName: string): [number, number, number][] {
  const province = provinceDataList.find(p => p.name === provinceName)
  if (!province) return []
  return province.cities.map(c => {
    return [c.lng, c.lat, c.value] as [number, number, number]
  })
}
