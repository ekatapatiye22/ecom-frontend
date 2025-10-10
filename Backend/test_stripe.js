import Stripe from 'stripe';
import dotenv from 'dotenv';
dotenv.config();

console.log('STRIPE_SECRET_KEY from test file:', process.env.STRIPE_SECRET_KEY);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

console.log('Stripe object:', stripe);