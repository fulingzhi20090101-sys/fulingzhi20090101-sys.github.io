'use strict';
// ================================================================
// vip/users.js — the one place that lists users.
// Every page (login, home, game, quiz, admin) reads this list, so
// adding a user means adding one entry here (later: one record in
// the Worker's user table — see VipUsers.load()).
//
//   role:  'admin' (manage others) | 'vip'
//   chars: which character set the quiz uses: 'p1' | 'p5'
//   math:  maths set for the quiz, or null for none: 'p1'
//   home:  optional custom home page (admin uses jerry.html)
// ================================================================
const VIP_USERS = {
    zy26:   { name: 'ZY26',   avatar: '🐯', role: 'vip',   chars: 'p5', math: null },
    george: { name: 'George', avatar: '🐵', role: 'vip',   chars: 'p1', math: null },
    tom:    { name: 'Tom',    avatar: '🐱', role: 'vip',   chars: 'p1', math: 'p1' },
    jerry:  { name: 'Jerry',  avatar: '🧑‍💻', role: 'admin', chars: 'p5', math: null, home: 'jerry.html' },
};

const VipUsers = {
    ids() { return Object.keys(VIP_USERS); },
    get(id) { return VIP_USERS[id] || null; },

    homeUrl(id)  { const u = VIP_USERS[id]; return (u && u.home) || ('home.html?u=' + encodeURIComponent(id)); },
    gameUrl(id)  { return 'game.html?u=' + encodeURIComponent(id); },
    quizUrl(id)  { return 'quiz.html?u=' + encodeURIComponent(id); },

    // The user a generic page is about: ?u=<id>, else the logged-in user.
    // Unknown ids send the visitor back to the login page.
    pageUserId() {
        let id = null;
        try { id = new URLSearchParams(location.search).get('u'); } catch (e) {}
        if (!id && typeof VipSession !== 'undefined') id = VipSession.getUserId();
        if (!id || !VIP_USERS[id]) { location.replace('index.html'); return null; }
        return id;
    },
};
