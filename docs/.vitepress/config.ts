import { defineConfig } from 'vitepress';

const appearanceBootstrap = `<script data-cfasync="false" id="appearance-bootstrap">(()=>{try{const e=localStorage.getItem("vitepress-theme-appearance")||"auto",t=e==="dark"||(e==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",t)}catch(e){document.documentElement.classList.toggle("dark",matchMedia("(prefers-color-scheme: dark)").matches)}})();</script><style>html{background:#fff;color-scheme:light}html.dark{background:#1b1b1f;color-scheme:dark}</style>`;

export default defineConfig({
  title: '喵锵的文档中心',
  description: '喵锵的项目/文档中心',
  base: '/',
  ignoreDeadLinks: true,
  head: [
    ['link', { rel: 'icon', href: '/pictures/logo.png' }]
  ],

  // 在首次绘制前应用主题；data-cfasync 可避免 Cloudflare Rocket Loader 延迟执行。
  transformHtml(code) {
    return code.replace('<head>', `<head>${appearanceBootstrap}`);
  },

  themeConfig: {
    logo: '/pictures/logo.png',
    // 顶部导航栏
    nav: [
      { text: '返回主站', link: 'https://miaowcham.com/' },
      { text: '个人文档', link: '/docs/' },
      { text: '个人项目', link: '/Project' },
    ],

    // 侧边栏
    sidebar: {

      // 项目文档
      '/Project/':[
        { text: '个人项目', 
          items: [
            { text: '项目介绍文档', link: '/Project/' },
          ]
          
        },
        {
          text: '灵动视效优化包',
          collapsed: true,
          items: [
            { text: '项目简介', link: '/Project/Vibrant-Visuals-Optimization-Docs/' },
            { text: '资源包总览', link: '/Project/Vibrant-Visuals-Optimization-Docs/resource'},
            { text: '如何使用', link: '/Project/Vibrant-Visuals-Optimization-Docs/howtouse'},
            {
              text: '外部链接',
              items: [
                { text: '发行版下载', link: 'https://github.com/MiaowCham/Vibrant-Visuals-Optimization/releases/latest' },
                { text: '构建板下载', link: 'https://github.com/MiaowCham/Vibrant-Visuals-Optimization/actions/workflows/compress-folders.yml' },
              ],
            },
          ],
        },
        {
          text: 'GangesCraft Pro 整合材质',
          collapsed: true,
          items: [
            { text: '项目介绍文档', link: '/Project/GangesCraft_Pro_Texturepack' },
            {
              text: '外部链接',
              items: [
                { text: '下载地址 (提取码: 9FZm)', link: 'https://1815255458.share.123pan.cn/123pan/tiDtVv-qkXnh?pwd=9FZm' },
              ],
            },
          ],
        },
        {
          text: '一言(Hitokoto)命令行工具',
          collapsed: true,
          items: [
            { text: '项目说明文档', link: '/Project/hitokoto-cli' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/Hitokoto-CLI' },
                { text: '发行版下载', link: 'https://github.com/MiaowCham/Hitokoto-CLI/releases/latest' },
                { text: '构建板下载', link: 'https://github.com/MiaowCham/hitokoto-cli/actions/workflows/build.yml' },
              ],
            },
          ],
        },
        {
          text: 'TTML 转换工具',
          collapsed: true,
          items: [
            { text: '项目说明文档', link: '/Project/TTML_to_Lyricify_Syllable_Tool' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/TTML_to_Lyricify_Syllable_Tool' },
                { text: '发行版下载', link: 'https://github.com/MiaowCham/TTML_to_Lyricify_Syllable_Tool/releases/latest' },
                { text: '构建板下载', link: 'https://github.com/MiaowCham/TTML_to_Lyricify_Syllable_Tool/actions/workflows/build.yml' },
              ],
            },
          ],
        },
        {
          text: 'macOS Tahoe Themes for MDF',
          collapsed: true,
          items: [
            { text: '项目说明文档', link: '/Project/macOS_Tahoe_Themes_for_MDF' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/macOS_Tahoe_Themes_for_MDF' },
                { text: 'Steam创意工坊', link: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3500821680' },
              ],
            },
          ],
        },
        {
          text: 'OpenAI Chat Tool CLI',
          collapsed: true,
          items: [
            { text: '项目说明文档', link: '/Project/OpenAI-Chat-Tool_CLI' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/OpenAI-Chat-Tool_CLI' },
                { text: '发行版下载', link: 'https://github.com/MiaowCham/CMD_Open-AI_Chat_Tool/releases/latest' },
                { text: '构建板下载', link: 'https://github.com/MiaowCham/CMD_Open-AI_Chat_Tool/actions/workflows/build.yml' },
              ],
            },
          ],
        },
        {
          text: 'OptiMemory',
          collapsed: true,
          items: [
            { text: '项目说明文档', link: '/Project/OptiMemory' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/OptiMemory' },
                { text: '发行版下载', link: 'https://github.com/MiaowCham/OptiMemory/releases/latest' },
                { text: '构建板下载', link: 'https://github.com/MiaowCham/OptiMemory/actions/workflows/build.yml' },
              ],
            },
          ],
        },
        {
          text: 'Codex Limit Widget',
          collapsed: true,
          items: [
            { text: '中文说明文档', link: '/Project/Codex_Limit_Widget_CN' },
            { text: 'EN README', link: '/Project/Codex_Limit_Widget_EN' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/Codex_Limit_Widget' },
                { text: '发行版下载', link: 'https://github.com/MiaowCham/Codex_Limit_Widget/releases/latest' },
                { text: '构建板下载', link: 'https://github.com/MiaowCham/Codex_Limit_Widget/actions/workflows/build.yml' },
              ],
            },
          ],
        },
        {
          text: 'NCM CLI 点歌台',
          collapsed: true,
          items: [
            { text: '项目说明文档', link: '/Project/ncm-cli' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/ncm-cli' },
              ],
            },
          ],
        },
        {
          text: '测测你是不是猪',
          collapsed: true,
          items: [
            { text: '项目说明文档', link: '/Project/am-i-a-pig' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/am-i-a-pig' },
                { text: '网站地址', link: 'http://piggytest.miaowcham.com/' },
              ],
            },
          ],
        },
        {
          text: '生命时钟',
          collapsed: true,
          items: [
            { text: '项目说明文档', link: '/Project/Life_Clock' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/Life_Clock' },
                { text: '网站地址', link: 'https://lifeclock.miaowcham.com' },
              ],
            },
          ],
        },
        {
          text: 'TTML 转换器',
          collapsed: true,
          items: [
            { text: '项目说明文档', link: '/Project/ttml_converter' },
            {
              text: '外部链接',
              items: [
                { text: '项目地址', link: 'https://github.com/MiaowCham/Repository_for_MiaowCham/blob/main/project/ttml_converter.py' },
              ],
            },
          ],
        }
      ],

      // 个人文档
      'docs': [
        { text: '个人文档',
          items: [
            { text: '我创作的文档', link: '/docs/' },
            { text: 'Lyricify Syllable Next 格式规范', link: '/docs/lyric/Lyricify_Syllable_Next' },
            { text: '许可证', link: '/docs/Lincese-Docs'}
          ]
        },
        {
          text: 'Lyrics Next 格式规范',
          collapsed: true,
          items: [
            { text: '第一版', link: '/docs/Lyrics_Next/v1' },
            {
              text: '第二版规范',
              collapsed: true,
              items: [
                { text: '初始版本（2.0）', link: '/docs/Lyrics_Next/v2.0' },
                { text: '第一次修正（2.1）', link: '/docs/Lyrics_Next/v2.1' },
                { text: '第二次修正（2.2）', link: '/docs/Lyrics_Next/v2.2' },
                { text: '第三次修正（2.3）', link: '/docs/Lyrics_Next/v2.3' },
                { text: '第四次修订（2.4）', link: '/docs/Lyrics_Next/v2.4' },
              ],
            },
            { text: '第三版公开意见稿（3.0）', link: '/docs/Lyrics_Next/v3.0' },
          ]
        },
        {
          text: '如何使用 IPv6 连接 Spotify 和 Lyricify',
          collapsed: true,
          items: [
            { text: '说明文档', link: '/docs/IPv6/index' },
            { text: 'README', link: '/docs/IPv6/index-en' },
            { text: '操作文档', link: '/docs/IPv6/IPv6First' },
            { text: 'IPv6First', link: '/docs/IPv6/IPv6First-EN' },
          ]
        },
        {
          text: '如何将 AMLL TTML 转换为 Apple 音节',
          collapsed: true,
          items: [
            { text: '说明文档', link: '/docs/lyric/How-to-Convert' },
            { text: 'README', link: '/docs/lyric/How-to-Convert-EN' },
          ]
        },
      ],
    },

    // 顶部图标链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/MiaowCham/docs' },
      { icon: 'qq', link: 'https://qm.qq.com/q/qjU8Nm72fe', ariaLabel: 'QQ' },
      { icon: 'bilibili', link: 'https://space.bilibili.com/485769432', ariaLabel: '哔哩哔哩' },
      { icon: { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="2.5em" height="2em" viewBox="0 0 640 512"><rect width="640" height="512" fill="none"/><path fill="currentColor" d="M192 384h192c53 0 96-43 96-96h32c70.6 0 128-57.4 128-128S582.6 32 512 32H120c-13.3 0-24 10.7-24 24v232c0 53 43 96 96 96M512 96c35.3 0 64 28.7 64 64s-28.7 64-64 64h-32V96zm47.7 384H48.3c-47.6 0-61-64-36-64h583.3c25 0 11.8 64-35.9 64"/></svg>' }, link: 'https://afdian.com/a/MiaowCham' , ariaLabel: '爱发电'}
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    editLink: {
      pattern: 'https://github.com/MiaowCham/docs/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页面'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    outlineTitle: '本页目录',

    lastUpdated: {
      text: '最后更新于'
    },

    notFound: {
      title: '页面被小猫吃掉了',
      quote:
        '当你迷失方向的时候，试着循着光前进！',
      linkLabel: '前往首页',
      linkText: '带我回首页'
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    skipToContentLabel: '跳转到内容',
    footer: {
      message: '除非另有说明，本站内容依据 <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> 许可证进行授权，图片资源除外<br>主页大图作者为米画师@和了个肆，网站Logo原作者为米画师@无序-猫尊，详见<a href="https://oc.miaowcham.com/pictures/character#喵锵-设定图">设定站说明</a>',
      copyright: '网站使用强大的 VitePress 驱动'
    }
  },
});
