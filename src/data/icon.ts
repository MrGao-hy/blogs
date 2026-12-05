import { GithubOutlined, QqOutlined, MailOutlined } from '@ant-design/icons-vue'

// 显式列出图标名，避免 import * 把整个图标库打进产物
export type IconName = 'GithubOutlined' | 'QqOutlined' | 'MailOutlined'

const IconMap: Record<IconName, any> = {
    GithubOutlined,
    MailOutlined,
    QqOutlined,
}

export default IconMap
