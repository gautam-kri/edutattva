import Script from "next/script";

/* ============================================================
   Third-party tracking, rendered from the root layout so it loads
   on every page — the Next equivalent of pasting these into <head>
   on each page. next/script places them and guarantees each snippet
   runs once per session, not again on client-side route changes.

   "beforeInteractive" is the closest Next gets to the hand-placed
   <head> tags the vendors describe: the GTM URL is preloaded from <head>
   and both snippets run before hydration. Next does not emit them as
   literal <script> tags in <head>, so "view source" will not show them
   there — check Tag Assistant or the AiSensy dashboard instead.
   Switching both to "afterInteractive" trades a little tracking latency
   for slightly faster hydration, if page speed matters more.

   To change an ID, edit it here only.
   ============================================================ */

const GTM_ID = "GTM-5CML5KM8";
const AISENSY_ID = "SIG-aHhZ02wyvk";

export default function Analytics() {
  return (
    <>
      {/* Google tag — GTM container */}
      <Script
        id="google-tag"
        strategy="beforeInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />
      <Script id="google-tag-init" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>

      {/* AiSensy website tracking */}
      <Script id="aisensy-tracking" strategy="beforeInteractive">
        {`window.AisensyConfig = { baseUrl: 'https://backend.aisensy.com' };
!function(a,i,s,e){(a.Aisensy=a.Aisensy||{q:[],init:function(){this.q.push(['init'].concat([].slice.call(arguments)))},track:function(){this.q.push(['track'].concat([].slice.call(arguments)))}});
var d=i.createElement(s);d.async=1;d.src=e;var f=i.getElementsByTagName(s)[0];f.parentNode.insertBefore(d,f);
}(window,document,'script','https://d1fviw7lxswn81.cloudfront.net/system/aisensy.min.js');
Aisensy.init('${AISENSY_ID}');`}
      </Script>
    </>
  );
}
