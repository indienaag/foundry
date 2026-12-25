const links=[...document.querySelectorAll('nav a')];
const sections=[...document.querySelectorAll('main section')];
function markSection(){let current=sections[0];for(const section of sections){if(section.getBoundingClientRect().top<innerHeight*.42)current=section;}if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-2)current=sections[sections.length-1];for(const link of links){if(link.hash==='#'+current.id)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');}}
addEventListener('scroll',markSection,{passive:true});markSection();
