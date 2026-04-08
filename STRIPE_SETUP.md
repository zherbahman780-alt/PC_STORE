# Stripe Payment Integration Setup Guide

## Quick Start (2 minutes)

### 1. Create a Stripe Account
- Go to [stripe.com](https://stripe.com)  
- Sign up for a **free** account
- No credit card needed

### 2. Get Your Publishable Key
1. Log in to [Stripe Dashboard](https://dashboard.stripe.com)
2. Go to **Developers** → **API Keys** (left sidebar)
3. You'll see two keys:
   - **Publishable Key** (starts with `pk_test_`)
   - **Secret Key** (starts with `sk_test_`)

### 3. Configure the Payment Form
1. Open `main.js` in your PC Shop folder
2. Find this line (around line 546):
   ```javascript
   const STRIPE_PUBLISHABLE_KEY = 'pk_test_51234567890abcdefghijk';
   ```
3. Replace the value with your actual **Publishable Key** from Step 2
4. Save the file

### 4. Test the Payment Form
The app now uses **Stripe Payment Elements** which:
- ✅ Accepts real credit/debit cards
- ✅ Validates card data securely
- ✅ Supports multiple payment methods
- ✅ Shows clear error messages

## Test Card Numbers

Use these card numbers to test your payment form (in test mode):

| Card Type | Number | Expiry | CVC |
|-----------|--------|--------|-----|
| Visa | 4242 4242 4242 4242 | 12/34 | 123 |
| Visa (declined) | 4000 0000 0000 0002 | 12/34 | 123 |
| Mastercard | 5555 5555 5555 4444 | 12/34 | 123 |
| Amex | 3782 822463 10005 | 12/34 | 1234 |

## How to Test Payments

1. Add products to cart
2. Click **Checkout**
3. Fill in the payment form with:
   - Cardholder Name: Any name
   - Card: Use a test card from above
   - Email: Your email
   - Address: Any address
4. Click **Pay with Stripe**

### Expected Behavior
- ✅ **Test Mode (your current setup)**: 
  - Accepts all test cards
  - Shows success message
  - Saves order to browser storage
  - No actual charge is made

- 🔐 **Production Mode** (requires backend):
  - Real card charges
  - Secure payment processing
  - Webhook notifications
  - Full PCI compliance

## Current Implementation Status

| Feature | Status |
|---------|--------|
| Payment form UI | ✅ Complete |
| Card validation | ✅ Real-time with Stripe |
| Test mode payments | ✅ Working |
| Order saving | ✅ localStorage |
| Billing info capture | ✅ Email, phone, address |
| Card security (PCI) | ✅ Stripe handles |
| Real charges | ⚠️ Requires backend setup |

## Next Steps for Production

To accept **real payment charges**, you'll need a backend server:

### Option A: Express.js (Node.js)
1. Set up Node.js server with `express`
2. Install `stripe` npm package
3. Create `/api/charge` endpoint to process payments using Secret Key
4. Update `handlePaymentSubmit()` in main.js to send payment to your backend

### Option B: Use Stripe Webhooks
1. Enable Stripe webhooks in Dashboard
2. Listen for `payment_intent.succeeded` events
3. Update your database with successful orders

### Option C: Stripe Hosted Checkout
- Skip backend entirely by using Stripe Checkout
- Redirects to Stripe's secure page
- Simpler but less custom UI

## Security Notes

✅ **Safe to Share:**
- Publishable Key (pk_test_...) - OK to put in frontend code
- This PC Shop code

❌ **Never Share:**
- Secret Key (sk_test_... or sk_live_...)
- Keep only on backend server
- Use environment variables for sensitive keys

## Troubleshooting

### "Stripe is not defined" error
- Make sure Stripe script loads first
- Check browser console (F12) for errors
- Verify internet connection

### Card validation errors
- Use valid test cards from table above
- Check expiry date is future date
- CVC should match card type (3-4 digits)

### Payment fails but no error message
- Check browser console (F12)
- Verify publishable key is correct
- Check that you're using test mode

## Support

For more info:
- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Test Cards](https://stripe.com/docs/testing)
- [Stripe API Reference](https://stripe.com/docs/api)

---

**Your payment system is now ready!** 🎉

Test it with the card numbers above, and reach out when you're ready for production setup.
