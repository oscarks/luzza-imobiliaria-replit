import { getUncachableStripeClient } from './stripeClient';

const PLANS = [
  {
    id: 'starter',
    name: 'Luzza Starter',
    description: 'Perfect for individual agents - Up to 100 leads/month, 1 Calendar Integration, Basic AI SDR',
    price: 9700, // R$ 97.00 in centavos
  },
  {
    id: 'professional',
    name: 'Luzza Professional',
    description: 'Best for growing teams - Up to 500 leads/month, 5 Calendar Integrations, Advanced AI SDR',
    price: 19700, // R$ 197.00 in centavos
  },
  {
    id: 'enterprise',
    name: 'Luzza Enterprise',
    description: 'For large agencies - Unlimited leads, Unlimited Calendars, Custom AI Training',
    price: 49700, // R$ 497.00 in centavos
  },
];

async function seedProducts() {
  console.log('Seeding Stripe products...');
  
  const stripe = await getUncachableStripeClient();
  
  for (const plan of PLANS) {
    const existingProducts = await stripe.products.search({
      query: `metadata['plan']:'${plan.id}'`,
    });

    if (existingProducts.data.length > 0) {
      console.log(`Product ${plan.name} already exists, skipping...`);
      continue;
    }

    console.log(`Creating product: ${plan.name}`);
    
    const product = await stripe.products.create({
      name: plan.name,
      description: plan.description,
      metadata: { plan: plan.id },
    });

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: plan.price,
      currency: 'brl',
      recurring: { interval: 'month' },
      metadata: { plan: plan.id },
    });

    console.log(`Created product ${plan.name} with price ID: ${price.id}`);
  }

  console.log('Done seeding products!');
}

seedProducts().catch(console.error);
