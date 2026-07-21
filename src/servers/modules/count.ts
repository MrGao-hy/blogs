import axios from 'axios'

/**
 * 获取地图 npm包的周下载量
 * @param name 包的名称
 * @returns npm包周下载量
 */
export const queryNpmCountApi = (name: string): Promise<API.INpmPoint> => {
    return axios.get(`https://api.npmjs.org/downloads/point/last-week/${name}`).then(res => res.data)
}
