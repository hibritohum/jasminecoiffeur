/** Yılbaşı açılış videosu ayarları (sunucu ve istemci tarafında ortak). */
export const INTRO_UNTIL = "2027-01-08T00:00:00+03:00";
export const INTRO_KEY = "jc-intro-2027";
export const introHeadScript = `(function(){try{var d=document.documentElement,p=location.pathname;if(!/^\\/((tr|en|ru|de)\\/?)?$/.test(p))return;if(Date.now()>=Date.parse("${INTRO_UNTIL}"))return;if(/bot|crawl|spider|lighthouse|slurp|facebookexternalhit|whatsapp/i.test(navigator.userAgent))return;if(sessionStorage.getItem("${INTRO_KEY}"))return;d.classList.add("jc-intro")}catch(e){}})()`;
