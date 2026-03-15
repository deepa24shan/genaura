const express = require('express');
const cors = require('cors');
const path = require('path');
// Use environment variables for API keys in production!
// e.g. run: set STRIPE_SECRET_KEY=sk_live_... && node server.js
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

app.post('/create-payment-intent', async (req, res) => {
    try {
        const { amount } = req.body; // expected in cents

        // Create a PaymentIntent with the specified amount and the user's config ID
        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: 'usd',
            description: 'Gentian AI - Custom Payment',
            payment_method_configuration: 'pmc_1TBCEQ7ZypYFzf8we3Mq6Cwj',
        });

        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        console.error("Stripe Error:", err.message);
        res.status(500).json({ error: err.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Gentian AI server listening at http://localhost:${PORT}`);
});
