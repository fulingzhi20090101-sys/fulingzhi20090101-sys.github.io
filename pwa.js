// Registers the service worker so laofujia.com can be installed as an app,
// and shows an "install app" button when the browser allows installing.
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
}

(function () {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (standalone) return;                                   // already running as the app
    try { if (localStorage.getItem('pwaInstallDismissed')) return; } catch (e) {}

    function makeBar(text, onInstall) {
        const bar = document.createElement('div');
        bar.id = 'pwa-install-bar';
        bar.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(16px + env(safe-area-inset-bottom));' +
            'z-index:99999;display:flex;align-items:center;gap:10px;background:#2c3e50;color:#fff;padding:10px 12px 10px 16px;' +
            'border-radius:999px;box-shadow:0 4px 16px rgba(0,0,0,.25);font:15px/1.3 "PingFang SC","Microsoft YaHei",sans-serif;max-width:calc(100vw - 24px)';
        const label = document.createElement('span');
        label.textContent = text;
        bar.appendChild(label);
        if (onInstall) {
            const btn = document.createElement('button');
            btn.textContent = '安装';
            btn.style.cssText = 'border:0;border-radius:999px;background:#e67e22;color:#fff;font:inherit;font-weight:600;padding:6px 16px;cursor:pointer;white-space:nowrap;flex:none';
            btn.onclick = onInstall;
            bar.appendChild(btn);
        }
        const close = document.createElement('button');
        close.textContent = '✕';
        close.setAttribute('aria-label', '关闭');
        close.style.cssText = 'border:0;background:transparent;color:#cfd8dc;font-size:16px;cursor:pointer;padding:4px;flex:none';
        close.onclick = () => { bar.remove(); try { localStorage.setItem('pwaInstallDismissed', '1'); } catch (e) {} };
        bar.appendChild(close);
        document.body.appendChild(bar);
        return bar;
    }

    // Android / Chrome / Edge: the browser tells us when the site can be installed.
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        if (document.getElementById('pwa-install-bar')) return;
        const bar = makeBar('📲 把老付家装到手机桌面', async () => {
            bar.remove();
            e.prompt();
            try { await e.userChoice; } catch (err) {}
        });
    });
    window.addEventListener('appinstalled', () => {
        const bar = document.getElementById('pwa-install-bar');
        if (bar) bar.remove();
    });

    // iPhone / iPad Safari has no install button; show how to do it by hand.
    const ua = navigator.userAgent;
    const iOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    if (iOS && safari) {
        window.addEventListener('load', () => makeBar('📲 点底部「分享」→「添加到主屏幕」即可安装老付家', null));
    }
})();
