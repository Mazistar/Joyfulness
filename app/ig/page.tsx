export default function Instagram() {
  return <main className="ig-mazi" dir="rtl">
    <style>{`
    .ig-mazi{max-width:570px;margin:auto;padding:30px 22px 60px;color:#22393d;font-family:var(--sans);line-height:1.4}
    .ig-mazi header{display:flex;align-items:center;gap:14px;font-size:19px}
    .ig-mazi img{width:62px;height:62px;border-radius:50%;object-fit:cover;object-position:50% 30%}
    .ig-mazi a{display:flex;justify-content:space-between;align-items:center;gap:12px;text-decoration:none;color:inherit;padding:17px 0;border-bottom:1px solid #22393d40;font-size:20px}
    .ig-mazi a:hover,.ig-mazi a:focus-visible{color:#973c22;text-decoration:underline}
    .ig-mazi a:after{content:"←"}
    .ig-mazi a.ig-story{display:block;margin:24px 0 28px;padding:24px;background:#22393d;color:#faf5eb;border-radius:4px}
    .ig-story:after{display:none}
    .ig-mazi h1{font:500 clamp(31px,7vw,42px)/1.2 var(--display);margin:12px 0 22px;color:inherit}
    .ig-mazi small{font-size:16px;color:#f6c9a8}
    .ig-mazi h2{font:500 18px var(--display);color:#805139;margin:0}
    .ig-mazi footer{display:flex;flex-wrap:wrap;gap:0 24px;margin-top:20px}
    .ig-mazi footer a{font-size:17px;border:0}
    `}</style>
    <header><img src="/images/mazi-author.webp" alt="" />מזל טוב סולומון</header>
    <a className="ig-story" href="/articles/ani-ohevet-oto-lo-ba-li?utm_source=instagram&utm_medium=bio">
      <small>המשך מהאינסטגרם</small>
      <h1>אני אוהבת אותו.<br/>לא בא לי.</h1>
      לקרוא את הסיפור ←
    </a>
    <h2>עוד מהאינסטגרם</h2>
    <a href="/articles/paam-hayiti-nechmada?utm_source=instagram&utm_medium=bio">פעם הייתי הרבה יותר נחמדה</a>
    <a href="/articles/ba-li?utm_source=instagram&utm_medium=bio">בא לי.</a>
    <a href="/mivchan?utm_source=instagram&utm_medium=bio">גם את משוגעת? · למשחק</a>
    <footer><a href="/about">מי אני</a><a href="/book">הספר</a><a href="/talks">הרצאות וסדנאות</a><a href="/#meet">מפגש אישי</a></footer>
  </main>
}