import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import { IsCustomElement } from './src/CustomElement';

export default defineConfig({
    plugins: [
        // Vue插件
        vue({
            template: {
                compilerOptions: {
                    // 禁用静态内容提升优化 禁用 hostInsertStaticContent
                    // 自己实现在js层实现DOM, 没必要支持静态模板创建
                    hoistStatic: false,
                    // 定制元素判定
                    isCustomElement: tag => {
                        return IsCustomElement(tag);
                    }
                }
            }
        }),
        // 调试插件
        vueDevTools(),
    ]
});