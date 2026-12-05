// laofujia.com as an installable app (PWA).
//  - registers the service worker
//  - any element with the attribute data-pwa-install becomes an "install app" button:
//    it uses the browser's install dialog when available, otherwise shows step-by-step
//    instructions for this phone/browser. Hidden when already running as the app.
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
}

(function () {
    let deferred = null;   // the browser's install prompt, when it offers one
    const isApp = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();          // we show our own button instead of the browser's banner
        deferred = e;
    });
    window.addEventListener('appinstalled', () => {
        deferred = null;
        showHelp('✅ 安装好了！以后直接点手机桌面上的「老付家」图标打开。');
    });

    function steps() {
        const ua = navigator.userAgent;
        const iOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        if (/MicroMessenger/i.test(ua)) return '微信里不能直接安装：<br>点右上角「···」→ 选「在浏览器打开」，然后在浏览器里再点一次「安装老付家 App」。';
        if (iOS && /CriOS|FxiOS|EdgiOS/.test(ua)) return 'iPhone 上需要用 <b>Safari</b> 安装：<br>用 Safari 打开 laofujia.com，再点这个按钮。';
        if (iOS) return '1. 点屏幕底部的「分享」按钮（方框带向上箭头）<br>2. 往下滑，选「添加到主屏幕」<br>3. 点右上角「添加」';
        if (/SamsungBrowser/.test(ua)) return '1. 点底部菜单「≡」<br>2. 选「添加页面至」→「主屏幕」';
        const tip = '<br><br>如果提示没有权限：到手机「设置 → 应用 → 这个浏览器 → 权限」，打开「创建桌面快捷方式」，再试一次。';
        if (/HuaweiBrowser|HONORBrowser/i.test(ua)) return '1. 点屏幕<b>底部</b>的菜单「≡」（看不到底部栏就把页面往下拉一下）<br>2. 选「添加至」→「桌面」<br>3. 点「添加」' + tip;
        if (/MiuiBrowser|XiaoMi/i.test(ua)) return '1. 点屏幕<b>底部</b>的菜单「≡」<br>2. 选「添加到桌面」或「添加到」→「手机桌面」' + tip;
        if (/HeyTapBrowser|OppoBrowser|VivoBrowser|UCBrowser|MQQBrowser|Quark/i.test(ua)) return '1. 打开浏览器菜单（底部「≡」或右上角「⋮」）<br>2. 找「添加到桌面」或「发送到桌面」' + tip;
        if (/Android/.test(ua) && !/Chrome\/[.0-9]+ Mobile Safari/.test(ua.replace(/ (EdgA|OPR|Firefox)\/.*/, ''))) return '在浏览器的菜单里（底部「≡」或右上角「⋮」），找「添加到桌面」「添加到主屏幕」或「发送到桌面」。<br><br>也可以用 Chrome 打开 laofujia.com，再点这个按钮。' + tip;
        if (/Android/.test(ua)) return '1. 点右上角「⋮」<br>2. 往下滑，选「添加到主屏幕」或「安装应用」<br>3. 再点「安装」<br><br>如果菜单里只有「打开应用」，说明已经装过了，直接从桌面打开「老付家」即可。';
        return '电脑上：点地址栏右边的「安装」图标（一个带箭头的小屏幕），或浏览器菜单里的「安装老付家」。';
    }

    function showHelp(html) {
        const old = document.getElementById('pwa-help');
        if (old) old.remove();
        const wrap = document.createElement('div');
        wrap.id = 'pwa-help';
        wrap.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:20px';
        const box = document.createElement('div');
        box.style.cssText = 'background:#fff;color:#2c3e50;border-radius:16px;padding:22px 20px 16px;max-width:340px;width:100%;' +
            'font:16px/1.7 "PingFang SC","Microsoft YaHei",sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25)';
        box.innerHTML = '<div style="font-weight:700;font-size:18px;margin-bottom:8px">📲 安装老付家 App</div>' +
            '<div>' + html + '</div>' +
            '<button type="button" style="margin-top:16px;width:100%;border:0;border-radius:10px;background:#e67e22;color:#fff;font:inherit;font-weight:600;padding:10px">知道了</button>';
        box.querySelector('button').onclick = () => wrap.remove();
        wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };
        wrap.appendChild(box);
        document.body.appendChild(wrap);
    }

    async function install() {
        if (deferred) {
            const e = deferred;
            deferred = null;             // a prompt can only be used once
            e.prompt();
            try { await e.userChoice; } catch (err) {}
            return;
        }
        showHelp(steps());
    }
    window.LaofujiaApp = { install };

    function wire() {
        document.querySelectorAll('[data-pwa-install]').forEach((el) => {
            if (isApp()) { el.hidden = true; return; }
            el.hidden = false;
            el.addEventListener('click', (ev) => { ev.preventDefault(); install(); });
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
    else wire();
})();
