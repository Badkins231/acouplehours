# Couple Hours 🧸

A free iPhone app (installed from Safari) for babysitting and nanny hours and pay.

- **Admin** sets up families and sitters, assigns sitters to families, and sends invite codes.
- **Sitters** log hours (e.g. 4–7pm), see what they've earned, and accept or send back each payment.
- **Parents** see their family's sitter hours and what's owed, then mark each week paid.

**To use it on real phones, see [SETUP.md](SETUP.md).** Without setup it runs in demo mode on one device.

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `config.js` | Your Firebase keys (empty = demo mode) |
| `firestore.rules` | Security rules to paste into Firebase |
| `manifest.webmanifest`, `*.png` | App name and home-screen icon |
| `sw.js` | Lets the app open offline |
