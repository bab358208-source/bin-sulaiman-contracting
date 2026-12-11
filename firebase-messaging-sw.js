/* Firebase Cloud Messaging service worker — Bin Sulaiman Contracting */
importScripts('https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyB6aZ6d8VbjHkHsjRF53kVHQvg2gjvqLwA',
  authDomain: 'bin-sulaiman-contracting.firebaseapp.com',
  projectId: 'bin-sulaiman-contracting',
  storageBucket: 'bin-sulaiman-contracting.firebasestorage.app',
  messagingSenderId: '711880955839',
  appId: '1:711880955839:web:0dd0832478a4a7cca1330a'
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(payload => {
  const title = payload.notification?.title || 'بن سليمان للمقاولات';
  const options = {
    body: payload.notification?.body || 'لديك تحديث جديد في مشاريع المؤسسة.',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: payload.data?.tag || 'bin-sulaiman-project-update',
    data: { url: '/bin-sulaiman-contracting/' }
  };
  return self.registration.showNotification(title, options);
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = new URL('/bin-sulaiman-contracting/', self.location.origin).href;
  event.waitUntil((async () => {
    const clientsList = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of clientsList) {
      if (client.url.startsWith(target) && 'focus' in client) return client.focus();
    }
    if (clients.openWindow) return clients.openWindow(target);
  })());
});
