import Stripe from "stripe";

import { PlatformStripeAccount } from "src/utils/account-management-helpers";
import { getStripeSecretKey } from "src/utils/stripe-authentication";

export const API_VERSION = "2026-11-18.endive";
const APP_INFO_NAME = "Stripe Issuing & Treasury Starter Application";

const stripeClient = (platform: PlatformStripeAccount) => {
  const stripeSecretKey = getStripeSecretKey(platform);

  if (!stripeSecretKey) {
    throw new Error(
      // Don't put any keys in code. Use an environment variable (as shown
      // here) or secrets vault to supply keys to your integration.
      //
      // See https://docs.stripe.com/keys-best-practices and find your
      // keys at https://dashboard.stripe.com/apikeys.
      "Cannot instantiate Stripe client. STRIPE_SECRET_KEY needs to be set in environment variables.",
    );
  }

  return new Stripe(stripeSecretKey, {
    apiVersion: API_VERSION,
    typescript: true,
    appInfo: { name: APP_INFO_NAME },
  });
};

export default stripeClient;
