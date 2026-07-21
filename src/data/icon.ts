import { GithubOutlined, QqOutlined, MailOutlined } from '@ant-design/icons-vue'

import * as AllIcons from '@ant-design/icons-vue'
// 提取所有合法图标名字符联合类型
export type IconName = keyof typeof AllIcons

const IconMap: Partial<Record<IconName, any>> = {
    GithubOutlined,
    MailOutlined,
    QqOutlined,
}

export default IconMap
