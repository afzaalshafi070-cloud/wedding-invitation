# Premium Urdu Wedding Invitation — Roman Urdu Guide

Ye pehla working version aapke approved Maroon + Off-White + Antique Gold design par hai. Ismein Urdu Nastaliq, floral phool-buta texture, opening cover, personalized guest links, Quranic dua, expandable event cards, map, WhatsApp share aur browser print/PDF shamil hain.

## A. Supabase setup
1. Apne existing Supabase project mein login karein.
2. SQL Editor > New query kholein.
3. `supabase/schema.sql` ka poora code paste karke Run karein.
4. Authentication > Users mein apna admin email/password se user banayein.
5. Public signups disable rakhein. `service_role` key kabhi website ya GitHub mein paste na karein.
6. Project Settings > API se Project URL aur anon public/publishable key copy karein.

## B. Website ko Supabase se connect karna
1. `app.js` file kholein.
2. Shuru mein `SUPABASE_URL` ke andar apna Project URL paste karein.
3. `SUPABASE_ANON_KEY` ke andar anon/publishable key paste karein.
4. File save karein. Service role key bilkul use na karein.

## C. GitHub upload
1. GitHub par apni repository banayein, naam `shaadi-invitation` rakh sakte hain.
2. ZIP extract karein.
3. Extracted `shaadi-invitation` folder ke andar ki tamam files/folders repository ke root mein upload karein. `index.html`, `app.js`, `style.css` root mein hone chahiye.
4. `supabase` aur `public` folders bhi upload karein.

## D. Cloudflare Pages deploy
1. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
2. GitHub repository select karein.
3. Framework preset: None.
4. Build command blank chhor dein.
5. Build output directory: `/` ya `.` (Cloudflare screen jo accept kare).
6. Deploy dabayein.
7. GitHub par har update push/upload karne ke baad Cloudflare auto-deploy karega.

Cloudflare Pages mein SPA routing ke liye `public/_redirects` ki bajaye root par `_redirects` file bhi upload ki gayi hai. Is se `/admin` aur `/invite/token` routes index.html par jayenge.

## E. Admin panel ka use
1. `https://YOUR-SITE.pages.dev/admin` kholein.
2. Supabase mein banaye admin email/password se login karein.
3. Dulha, dulhan, walidain, host family, venue, map aur messages fill karke save karein.
4. Mehndi, Baraat, Walima ke events alag alag add karein.
5. Har relative ka naam add karein.
6. Har guest ke liye unique link generate hoga. Copy ya WhatsApp se share karein.
7. Guest link `/invite/UNIQUE_TOKEN` hoga. Guest ko apne naam wala card milega.

## F. Background music
Apni licensed MP3 file ka naam `music.mp3` rakhein aur `public/music/music.mp3` mein upload karein. Browser autoplay block kar sakta hai, is liye guest ke Open Invitation button dabane ke baad music start hota hai; music on/off button bhi hai. Agar music file add nahi ki to website baqi kaam karegi.

## G. PDF / print
Guest invitation ke neeche `پرنٹ / PDF` button dabayein. Browser print dialog mein Save as PDF choose karein. Background graphics on rakhein. Physical printing se pehle test print zaroor karein.

## Important
- Ye first functional version hai; guest/event edit abhi delete + re-add se hoga.
- RSVP tracking, QR code, seen/read tracking aur advanced print-size settings next phase mein add kiye ja sakte hain.
- Guest link jiske paas hoga woh invitation dekh sakta hai; sensitive/private document nahi hai.
- Quranic dua Surah Al-Furqan 25:74 hai. Public sharing se pehle Arabic aur tarjuma mustanad Quran source ya alim se verify karwa lein.
- Noto Nastaliq Urdu Google Fonts se load hota hai; internet connection zaroori hai.
- Supabase anon key frontend mein public hoti hai; security RLS policies aur RPC se enforce hoti hai. Service role key kabhi frontend mein na daalein.
