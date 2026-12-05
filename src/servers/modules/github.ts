import axios from 'axios'

/**
 * 获取 GitHub 用户公开信息（公开仓库数、粉丝数等）
 * @param username GitHub 用户名
 */
export const queryGitHubUserApi = (username: string): Promise<API.IGitHubUser> => {
    return axios.get(`https://api.github.com/users/${username}`).then(res => res.data)
}

/**
 * 获取用户公开仓库列表（用于汇总 Stars）
 * @param username GitHub 用户名
 */
export const queryGitHubReposApi = (username: string): Promise<API.IGitHubRepo[]> => {
    return axios
        .get(`https://api.github.com/users/${username}/repos`, {
            params: { per_page: 100, sort: 'updated' },
        })
        .then(res => res.data)
}
