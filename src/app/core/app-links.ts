/**
 * External destinations used by the public site.
 *
 * লগইন আলাদা একটি Angular application-এ হোস্ট করা (https://mentorerp.com/mentorerp)।
 * তাই সাধারণ `routerLink` নয় — প্লেইন `href` দরকার, যাতে Angular router ধরে না ফেলে
 * এবং ব্রাউজার পুরো পেজ লোড করে ওই অ্যাপে যায়।
 *
 * Absolute URL ব্যবহার করা হয়েছে যাতে dev/preview/production যেকোনো origin থেকেই
 * সঠিক লগইন অ্যাপে যায় (relative `/mentorerp` dev-এ 404 দিত)।
 */
export const LOGIN_URL = 'https://mentorerp.com/mentorerp';
