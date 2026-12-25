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
            { id: 'cube-4x4-oll-parity', title: '4×4 OLL 奇偶（顶层一条棱翻了）', note: '中英对照 · 4x4 OLL Parity', updated: '2026-12-25', body: `
# 什么时候用 · When you need it
4×4 还原到最后一层时，有时会发现顶层有一条棱是翻的：这条棱的两个小块颜色都朝外反了。三阶魔方不会出现这种情况。
On a 4×4, when you reach the last layer you may find one edge flipped: both of its small pieces show the wrong colour on top. This can never happen on a 3×3.
这叫 OLL 奇偶，一般要到调顶面朝向（OLL）这一步才看得出来。
This is called OLL parity. You usually only notice it at the OLL step, when you orient the top layer.

# 拿法 · How to hold the cube
黄色朝上，把翻了的那条棱放在正前方（朝向你）。
Yellow on top, with the flipped edge at the front, facing you.

# 公式一（最常用）· Algorithm 1 (most common)
**Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'**
最顺手、最快，速拧都用这个。
The easiest and fastest to do; this is the one speedcubers use.
做完棱会翻正，但顶层的其他块会被打乱，所以要在调顶层位置（PLL）之前做。
It fixes the flipped edge but moves other top-layer pieces, so do it before you permute the last layer (PLL).
注意：中间有一个 **x**（整个魔方翻一下），做完后黄色会朝前，接下来就保持这样继续做。
Note the **x** in the middle (turn the whole cube): yellow ends up facing you; just keep going from there.

# 公式二（不动别的块）· Algorithm 2 (keeps everything else)
**r' U2 l F2 l' F2 r2 U2 r U2 r' U2 F2 r2 F2**
慢一些，但只翻这条棱，别的块都不动。
Slower, but it only flips that edge and leaves every other piece where it was.
适合别的都拼好了、只剩这条棱翻了的时候用。
Use it when everything else is solved and only this edge is flipped.

# 记号 · Notation
**R / L / U / F**：右 / 左 / 上 / 前 最外一层顺时针转 90°（从那一面看）。
R / L / U / F: turn the outer right / left / top / front layer 90° clockwise (as seen facing that side).

**'**（如 R'）：逆时针；**2**（如 U2）：转 180°。
' (e.g. R'): anticlockwise; 2 (e.g. U2): half turn, 180°.

**r / l / u**：只转里面那一层（最外层不动）。
r / l / u: turn only the inner layer next to that face.

**Rw / Lw / Uw**：外层和里层两层一起转。
Rw / Lw / Uw: turn the outer and inner layers together.

**x**：整个魔方像 R 一样往前翻（顶面翻到后面）。
x: rotate the whole cube the same way as R (the top goes to the back).


# 资料来源 · Source
[Speedcube：4x4 OLL Parity Algorithms](https://sg.speedcube.com.au/blogs/speedcubing-solutions/4x4-oll-parity-algorithms)
` },
            { id: 'cube-4x4-pll-parity', title: '4×4 PLL 奇偶（两条棱互换）', note: '中英对照 · 4x4 PLL Parity', updated: '2026-12-25', body: `
# 什么时候用 · When you need it
顶层颜色都朝上了，可是到最后调位置时，发现有两条棱互换了位置，用三阶的公式怎么也拼不好。
The top layer is all yellow, but when you permute it you find two edges swapped, and no 3×3 algorithm can fix it.
这叫 PLL 奇偶，一般到调顶层位置（PLL）这一步才看得出来。
This is called PLL parity. You usually only notice it at the PLL step.
先看两条要互换的棱是对面的，还是相邻的。
First check whether the two edges to swap are opposite each other or next to each other.

# 情况一：对面两条棱互换 · Case 1: swap two opposite edges
黄色朝上，两条要换的棱在前面和后面。
Yellow on top, with the two edges at the front and the back.
**r2 U2 r2 Uw2 r2 u2**
只有 6 步，很好记。
Only six moves, easy to remember.

# 情况二：相邻两条棱互换 · Case 2: swap two adjacent edges
黄色朝上。原文没有写这两条棱要放在哪两个位置：如果做完没有换好，把顶层转一下（U）再做一次试试。
Yellow on top. The source does not say where to put the two edges: if it does not work, turn the top layer (U) and try again.
**(R' U R U') r2 U2 r2 Uw2 r2 u2 (U R' U' R)**
其实就是情况一的公式，前面加 (R' U R U')，后面加 (U R' U' R)。
It is just the Case 1 algorithm, with (R' U R U') before it and (U R' U' R) after it.
前后两段先把相邻的情况变成对面的情况，做完再变回来。
The extra moves turn the adjacent case into the opposite case, then put things back afterwards.

# 记号 · Notation
**R / L / U / F**：右 / 左 / 上 / 前 最外一层顺时针转 90°（从那一面看）。
R / L / U / F: turn the outer right / left / top / front layer 90° clockwise (as seen facing that side).

**'**（如 R'）：逆时针；**2**（如 U2）：转 180°。
' (e.g. R'): anticlockwise; 2 (e.g. U2): half turn, 180°.

**r / l / u**：只转里面那一层（最外层不动）。
r / l / u: turn only the inner layer next to that face.

**Rw / Lw / Uw**：外层和里层两层一起转。
Rw / Lw / Uw: turn the outer and inner layers together.

**x**：整个魔方像 R 一样往前翻（顶面翻到后面）。
x: rotate the whole cube the same way as R (the top goes to the back).


# 资料来源 · Source
[Speedcube：4x4 PLL Parity Algorithms](https://speedcube.com.au/pages/4x4-pll-parity-algorithms)
` },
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
