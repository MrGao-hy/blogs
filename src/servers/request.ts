// 引入 axios 核心库
import axios, { type AxiosRequestConfig } from 'axios'
import { notification } from 'ant-design-vue'

// 1. 创建 axios 实例（核心：避免污染全局 axios）
const service = axios.create({
    // 基础路径
    baseURL: '/api/api',
    // 超时时间
    timeout: 60 * 1000,
    // 请求头
    headers: {
        'Content-Type': 'application/json;charset=UTF-8'
    },
    // 跨域请求时是否携带 cookie
    withCredentials: true,
    // 响应数据类型：json / blob / text / stream
    responseType: 'json',
    // 状态码校验：默认 2xx 为成功
    validateStatus: status => {
        return status >= 200 && status < 300
    }
})

// 2. 请求拦截器（发送请求前做的操作）
service.interceptors.request.use(
    config => {
        // 检查是否有 Token 并添加到请求头
        const token = localStorage.getItem('sys_token')
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`
        }
        // FormData 时删除 Content-Type，让浏览器自动设置 multipart/form-data + boundary
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type']
        }
        return config
    },
    error => {
        // 请求出错时（如配置错误），先关闭加载弹窗
        // if (loadingInstance) loadingInstance.close();
        console.error('请求拦截器错误：', error)
        return Promise.reject(error)
    }
)

// 3. 响应拦截器（收到响应后做的操作）
service.interceptors.response.use(
    response => {
        // 如果是数据流（Blob），直接返回
        if (isFileResponse(response)) {
            return response.data
        }

        // 解构响应数据（后端返回的通用格式：{ code, data, msg }）
        const { code, data, message } = response.data
        const errorCode = [40102, 40100]

        // 200 代表成功（根据你后端的约定调整，比如 0、20000 等）
        if (code === 0) {
            return data // 直接返回核心数据，业务代码无需再解构
        } else if (errorCode.includes(code)) {
            window.location.href = '/login'
        } else {
            // 业务错误（如参数错误、权限不足）
            // ElMessage.error(msg || '请求失败');
            notification.error({ message })
            return Promise.reject(new Error(message || '请求失败'))
        }
    },
    error => {
        // 关闭加载弹窗
        // if (loadingInstance) loadingInstance.close();

        // 统一处理网络/HTTP 错误
        let errorMsg = ''
        const status = error.response?.status // 获取 HTTP 状态码

        switch (status) {
            case 40100:
                errorMsg = '登录失效，请重新登录'
                // 可选：清除 Token 并跳转到登录页
                // localStorage.removeItem('token');
                window.location.href = '/login'
                break
            case 403:
                errorMsg = '没有权限访问该资源'
                break
            case 404:
                errorMsg = '请求的接口不存在'
                break
            case 500:
                errorMsg = '服务器内部错误'
                break
            default:
                errorMsg = error.message || '网络异常，请稍后重试'
        }

        notification.error({ message: errorMsg })
        return Promise.reject(error)
    }
)

// 4. 封装通用请求方法（可选，进一步简化业务调用）
const request = {
    get: <T = any>(url: string, params: Record<string, any> = {}, config: AxiosRequestConfig = {}): Promise<T> => {
        return service.get(url, { params, ...config })
    },
    post: <T = any>(
        url: string,
        data: Record<string, any> | string | null = {},
        config: AxiosRequestConfig = {}
    ): Promise<T> => {
        return service.post(url, data, config)
    },
    put: <T = any>(
        url: string,
        data: Record<string, any> | string | null = {},
        config: AxiosRequestConfig = {}
    ): Promise<T> => {
        return service.put(url, data, config)
    },
    delete: <T = any>(url: string, params: Record<string, any> = {}, config: AxiosRequestConfig = {}): Promise<T> => {
        return service.delete(url, { params, ...config })
    },
    patch: <T = any>(
        url: string,
        data: Record<string, any> | string | null = {},
        config: AxiosRequestConfig = {}
    ): Promise<T> => {
        return service.patch(url, data, config)
    },
    download: (url: string, params: Record<string, any> = {}): Promise<Blob> => {
        return service.get(url, { params, responseType: 'blob' })
    },
    upload: <T = any>(url: string, file: File, fieldName = 'file', config: AxiosRequestConfig = {}): Promise<T> => {
        const formData = new FormData()
        formData.append(fieldName, file)
        return service.post(url, formData, config)
    }
}

function isFileResponse(response: any) {
    const contentType = response.headers?.['content-type'] || ''

    // 二进制文件类型
    const binaryTypes = [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
        'application/vnd.ms-excel', // .xls
        'application/octet-stream',
        'application/zip',
        'application/pdf'
    ]

    return binaryTypes.some(type => contentType.includes(type))
}

// 导出封装后的实例/方法
export default request
