import axios from 'axios'

/**
 * 获取地图 GeoJSON 数据
 * @param code 行政区划编码（如 100000 为中国，440000 为广东省）
 * @returns GeoJSON 数据
 */
export const queryChinaMapApi = (code: number): Promise<API.IGeoJson> => {
    return axios.get(`https://geo.datav.aliyun.com/areas_v3/bound/${code}_full.json`).then(res => res.data)
}
