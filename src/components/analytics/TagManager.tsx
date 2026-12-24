const GTM_ID = "GTM-5QPS8JSV";

/** Only the live site reports visits, so local work and Vercel previews stay out of Google Analytics. */
const live = process.env.VERCEL_ENV === "production";

/** Google Tag Manager, which loads Google Analytics 4 (G-R4JYETREDY). Goes in <head>. */
export function TagManagerHead() {
  if (!live) return null;
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
      }}
    />
  );
}

/** First thing in <body>. Search Console's Tag Manager verification also looks for it here. */
export function TagManagerBody() {
  if (!live) return null;
  return (
    <noscript
      dangerouslySetInnerHTML={{
        __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
      }}
    />
  );
}
