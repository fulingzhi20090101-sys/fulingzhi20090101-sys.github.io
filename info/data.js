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
        name: '魔方',
        icon: '🧊',
        items: [
            { title: '4×4 OLL 奇偶（顶层一条棱翻了）', url: 'https://sg.speedcube.com.au/blogs/speedcubing-solutions/4x4-oll-parity-algorithms', note: 'OLL Parity on a 4x4 · Speedcube', updated: '2026-12-05' },
            { title: '4×4 PLL 奇偶（两条棱互换）', url: 'https://speedcube.com.au/pages/4x4-pll-parity-algorithms', note: 'PLL Parity on a 4x4 · Speedcube', updated: '2026-12-05' },
        ],
    },
    {
        name: '历史',
        icon: '🗺️',
        items: [
            { title: '江山时序 · 中国历史交互地图', url: '/jiangshan-map/', note: '本站镜像，基于开源项目「江山时序」（DeanChensj，GPL-3.0）。拖动时间轴看公元前403年至今的疆域变化，点城市看历代沿革', updated: '2026-12-18' },
        ],
    },
];
