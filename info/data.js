'use strict';
// ================================================================
// info/data.js — the content of the 资料 (info) page.
// Add a category, or add items to one. Each item is either:
//   a link:     { title, url, note? }
//   an article: { id, title, note?, body }   (opens on this site)
// Article body is simple text:  "# heading", "- list item",
// **bold**, [link text](https://...), blank line = new paragraph.
// `updated` (YYYY-MM-DD) is optional and shown next to the item.
// ================================================================
const INFO_CATEGORIES = [
    {
        name: '使用说明',
        icon: '📌',
        items: [
            {
                id: 'about',
                title: '这个资料页怎么用',
                note: '先看这里',
                updated: '2026-12-05',
                body: `
这里存放家里常用的信息，大家都可以直接打开看，不用登录。

# 两种资料
- **链接**：点开会跳到外部网站（右边有 ↗ 标记）
- **文章**：内容直接存在这里，点开就能看

# 怎么添加
在 Slack 里告诉仓鼠要加什么就行，比如：
- 「资料页加一个链接：XXX，网址是 …」
- 「把这段内容存到资料页的 XX 分类里：……」

页面顶部的搜索框可以按标题和内容查找。`,
            },
        ],
    },
    {
        name: '魔方',
        icon: '🧊',
        items: [
            { title: '4×4 OLL 奇偶（顶层一条棱翻了）', url: 'https://sg.speedcube.com.au/blogs/speedcubing-solutions/4x4-oll-parity-algorithms', note: 'OLL Parity on a 4x4 · Speedcube', updated: '2026-12-05' },
            { title: '4×4 PLL 奇偶（两条棱互换）', url: 'https://speedcube.com.au/pages/4x4-pll-parity-algorithms', note: 'PLL Parity on a 4x4 · Speedcube', updated: '2026-12-05' },
        ],
    },
    {
        name: '出行与里程',
        icon: '✈️',
        items: [
            { title: '南航明珠俱乐部官网', url: 'https://skypearl.csair.com', note: '查里程、兑换机票' },
            { title: '南航兑换受让人规则', url: 'https://www.csair.com/cn/tourguide/faq/club/assignee-rules.shtml', note: '最多 8 人；首次 15 天生效，之后 30 天' },
            { title: 'HeyMax：Chocolate 卡赚里程说明', url: 'https://help.heymax.ai/en/articles/10511548-earn-max-miles-with-the-chocolate-visa-card' },
        ],
    },
    {
        name: '理财与信用卡',
        icon: '💳',
        items: [
            { title: 'Chocolate Finance 常见问题', url: 'https://www.chocolatefinance.com/faqs' },
        ],
    },
];
