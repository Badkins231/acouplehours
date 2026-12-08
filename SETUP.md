# Little Hours: set up for real phones (about 15 minutes)

Little Hours is free to run. To have it working on several phones you need two free things:
1. **Firebase** (Google): stores the shared hours and handles logins.
2. **A web link** (GitHub Pages or Netlify): where everyone opens the app.

Until Firebase is connected, the app runs in **demo mode**, where each phone only sees its own data.

---

## Part A: Firebase (about 10 minutes, one time)

1. Go to **https://console.firebase.google.com** and sign in with any Google account.
2. Click **Create a project** → name it `little-hours` → you can turn **off** Google Analytics → **Create project**.
3. Left menu: **Build → Authentication → Get started**.
   Click **Email/Password** → switch on the first toggle → **Save**.
4. Left menu: **Build → Firestore Database → Create database**.
   Pick a location near you → choose **Start in production mode** → **Create**.
5. Still in Firestore, open the **Rules** tab. Delete everything there, paste in the whole
   contents of the `firestore.rules` file from this folder, and click **Publish**.
6. Click the **gear icon** (top left) → **Project settings**. Scroll to **Your apps** → click the **`</>`** (Web) icon →
   nickname `little-hours` → **Register app**. (Skip "Firebase Hosting".)
7. You'll see a block like this. **Copy it** (paste it to Claude, or put it in `config.js` yourself):
   ```js
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "little-hours-xxxx.firebaseapp.com",
     projectId: "little-hours-xxxx",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "1:...:web:..."
   };
   ```
   These values aren't passwords. They're safe to put in the app because access is protected by the rules from step 5.

## Part B: Put it online

- **GitHub Pages** (Claude can do this for you): creates a free link like `https://yourname.github.io/little-hours/`.
- **Netlify Drop**: go to https://app.netlify.com/drop, sign up free, and drag this whole folder onto the page.

Then in Firebase: **Authentication → Settings → Authorized domains → Add domain** → add your link's domain
(for example `yourname.github.io`).

---

## Part C: The 4-phone demo

Example cast: **you = Admin**, one **Parent**, two **Sitters**. Each phone needs its own email address.

**Phone 1: you (Admin)**
1. Open the link in **Safari** → Share button → **Add to Home Screen** → open **Little Hours** from the home screen.
2. **Create account** (your email + a password).
3. Open the app link with **?new** on the end (e.g. `https://badkins231.github.io/little-hours/?new`). Only that link shows **✨ Set it up (admin)**. Enter a group name (e.g. "Sunny Sitters") and your name, then tap **Create group**. Everyone else just sees Join.
4. Follow the **Getting started** checklist:
   - **Families → + Add a family**, e.g. "Smith Family".
   - **People → + Sitter / Nanny**: name, **their email**, type (Babysitter, Nanny or Adult sitter), usual hourly pay,
     tick **Smith Family** → **Save & get code**. Tap **✉️ Email invite** (or **Text / share invite**). Do the same for person #2.
   - **People → + Parent**: name, **their email**, family = Smith Family → **Save & get code** → email or text the invite.

**Phones 2, 3 and 4: Parent, Sitter A, Sitter B** (each on their own phone)
1. Open the link you texted → Share → **Add to Home Screen** → open it.
2. **Create account** with their own email + password.
3. If they used the email you entered, they see **🎉 You're invited! → Join now**. One tap and they're in.
   (No email entered, or they used a different one? Tap **🎟️ I have an invite code** and type the 6 letters.)

**Try the whole flow**
1. **Sitter phone:** My Hours → **+ Add hours** → 4:00 PM to 7:00 PM (today is filled in, and the day can be changed).
   The app shows `3 hrs × $18 = $54`.
2. **Parent phone:** Pay tab shows **Still owed $54** → tap the sitter → **💸 Mark week paid** → "Venmo".
3. **Sitter phone:** shows **Please confirm** → **Yes, accept ✓**, or **Send back** with a comment
   ("I also sat Tuesday 4–6").
4. If it was sent back, the **Parent** sees the comment, the sitter adds the missing hours, and the parent taps **Mark paid again**.
5. **Admin phone:** Overview shows every family and sitter, who's paid, and who's still owed.

### Who sees what
| | Admin | Parent | Sitter |
|---|---|---|---|
| Set up families, add people, assign sitters, change pay | ✅ | ❌ | ❌ |
| See hours | Everyone's | Their family's sitters | Only their own |
| Add / edit hours | ✅ | ❌ | Their own, until paid |
| Mark a week paid | ✅ | Their family | ❌ |
| Accept or send back a payment | ❌ | ❌ | ✅ |

### Good to know
- **Emails:** each person signs in with the email you entered for them. An invite with an email can only be used by that email.
  To change it before they join, tap them in People and edit the email.
- **Invite codes** work once. If someone loses theirs or gets a new phone, go to People → tap them → **New invite code**.
- A sitter can work for **several families**. Tick each family on the sitter, and set a different hourly pay per family in **Families**.
- **Changing pay** affects only hours added from then on.
- **Removing someone** stops their access but keeps their history.
- **Forgot password?** is on the Sign in screen (works once Firebase is connected).

## Part D: Notifications (about 15 minutes, one time)

Notifications are sent by a small free Cloudflare Worker. The secret keys live in the `private` folder on your computer. That folder is never uploaded to GitHub.

1. **Firebase key for the worker:** Firebase console → ⚙️ **Project settings** → **Service accounts** → **Generate new private key** → **Generate key**. A `.json` file downloads. Keep it private.
2. **Database rules:** Firebase console → **Firestore Database** → **Rules**. Replace everything with the contents of `firestore.rules`, then tap **Publish**.
3. **Cloudflare account:** sign up free at dash.cloudflare.com. No card needed.
4. **Create the worker:** **Workers & Pages** → **Create** → **Create Worker** (Hello World), name it `little-hours-push`, then **Deploy**.
5. **Paste the code:** tap **Edit code**. Delete everything, paste in all of `push/worker.js`, then tap **Deploy**.
6. **Secrets:** go to the worker's **Settings** → **Variables and Secrets**. Add three, each with type **Secret**:
   - `VAPID_PUBLIC_KEY`: the long key on line 2 of `private/vapid.txt`
   - `VAPID_PRIVATE_JWK`: the `{"kty":"EC"...}` line from `private/vapid.txt`
   - `FIREBASE_SA`: the entire contents of the `.json` file from step 1
7. **Weekly reminder:** go to the worker's **Settings** → **Trigger events** → **Add** → **Cron Triggers**, enter `0 * * * *`, and tap **Add**. The reminder goes to sitters at 6pm on the last day of the pay week.
8. **Connect the app:** copy the worker's address (`https://little-hours-push.<you>.workers.dev`) and put it in `config.js` as `url` under `LITTLEHOURS_PUSH`.

**On each phone:** open Little Hours from the Home Screen icon → **Account** (or **Settings** for admins) → **Turn on notifications** → **Allow**. Tap **Test** to check that it works.
