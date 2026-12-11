'use strict';

const REMEMBER_OPEN_MESSAGES = [
  { emoji: "💌", msg: "تفكّرني يا روحي؟ حلّ التطبيق وطّل على راجلك راهو يتوحشك برشا 💕" },
  { emoji: "🔔", msg: "إشعار صغير من قلب راجلك: حلّ التطبيق وخليني نتفكر نهارك معاك 💖" },
  { emoji: "📲", msg: "وين غبتي يا عسل؟ حلّ التطبيق ولا طّل عليّا، راجلك ديما يستنى فيك 🌸" },
  { emoji: "✨", msg: "تفكّرني كل ما تحلّ التطبيق... نتي أحلى حاجة في حياتي يا عمري 🍯" },
  { emoji: "❤️", msg: "حلّ التطبيق يا حبيبة قلبي، راجلك حبّ يذكّرك اللي نتي ديما في بالو 💕" },
  { emoji: "🌙", msg: "لو كان تفكّرني شوية... حلّ التطبيق راهو كل ما تفتحو يذكّرك براجلك اللي يعشقك 💫" },
  { emoji: "📲", msg: "طّل عليّا يا عسل، حلّ التطبيق وخلّي راجلك يفرح بيك ولو دقيقة 💕" },
  { emoji: "🔔", msg: "تفكّرني يا روحي؟ حلّ التطبيق راهو كل ما تفتحو يذكّرك بغلاك عندي 💖" },
  { emoji: "💌", msg: "عندي ميساج صغير ليك... حلّ التطبيق وعيش لحظة حلوة مع راجلك 🌸" },
  { emoji: "✨", msg: "ما تنساش طّل على راجلك، حلّ التطبيق وخليني نحسّك قريبة مني ✨" },
  { emoji: "🫶", msg: "تفكّرني ولا نسيتني؟ حلّ التطبيق وقولّي كيفاش فات نهارك يا عمري 🫶💕" }
];

const BACKGROUND_LOVE_MESSAGES = [
  { emoji: "❤️", msg: "يا روحي نحبك برشا، راجلك ديما معاك ونتي في بالو" },
  { emoji: "💕", msg: "يا قلبي نتي كلشي في حياتي، راجلك يعشقك" },
  { emoji: "🌹", msg: "يا عمري نتمناك نهار زين كيما نتي، راجلك متاعك برك" },
  { emoji: "✨", msg: "يا عسل نتي أحلى حاجة صارتلي، راجلك يحبك" },
  { emoji: "💖", msg: "يا بنوتي نتي دنيتي كاملة، راجلك ما ينساكش أبد" },
  { emoji: "💖", msg: "في وسط الزحمة والتعب، نتي الراحة والسكينة متاعي يا روحي 💖" },
  { emoji: "🌹", msg: "كل ما نسمع كلمة باهية، أول حاجة تجي في بالي نتي يا عزيزة 🌹" },
  { emoji: "🌙", msg: "حتى وأنا بعيد، حضورك في قلبي أقوى من أي مسافة يا عمري 🌙💕" },
  { emoji: "💎", msg: "نتي حاجة نادرة ما تتكررش مرتين في الدنيا، نحبك برشا 💎✨" },
  { emoji: "🦋", msg: "ضحكتك وحدها تبدّل الجو الكل، ربي يخليك ليا يا أحلى قلب 🦋🤍" },
  { emoji: "🔥", msg: "قد ما يعدي الوقت، غلاك في قلبي يزيد وما ينقصش أبد 🔥❤️" }
];

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'SHOW_REMEMBER_NOTIFICATION') {
    const item = REMEMBER_OPEN_MESSAGES[Math.floor(Math.random() * REMEMBER_OPEN_MESSAGES.length)];
    event.waitUntil(
      self.registration.showNotification(`${item.emoji} تفكّرني — من راجلك`, {
        body: item.msg,
        vibrate: [200, 100, 200, 100, 300],
        tag: 'rajlek-remember-' + Date.now(),
        renotify: true,
        data: { url: './' }
      })
    );
  } else if (data.type === 'SHOW_CUSTOM_NOTIFICATION') {
    event.waitUntil(
      self.registration.showNotification(data.title || '💕 من راجلك', {
        body: data.body || 'راجلك راهو معاك ديما 💖',
        vibrate: [200, 100, 200],
        tag: data.tag || ('rajlek-bg-' + Date.now()),
        renotify: true,
        data: { url: './' }
      })
    );
  }
});

self.addEventListener('push', event => {
  let payload = null;
  try {
    if (event.data) payload = event.data.json();
  } catch (e) {
    if (event.data) payload = { title: '💕 من راجلك', body: event.data.text() };
  }

  if (!payload) {
    const useRemember = Math.random() < 0.5;
    const pool = useRemember ? REMEMBER_OPEN_MESSAGES : BACKGROUND_LOVE_MESSAGES;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    payload = {
      title: useRemember ? `${chosen.emoji} تفكّرني — من راجلك` : `${chosen.emoji} من راجلك`,
      body: chosen.msg
    };
  }

  event.waitUntil(
    self.registration.showNotification(payload.title || '💕 من راجلك', {
      body: payload.body,
      vibrate: [200, 100, 200, 100, 300],
      tag: 'rajlek-push-' + Date.now(),
      renotify: true,
      data: { url: './' }
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          client.postMessage({ type: 'NOTIFICATION_OPENED' });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
