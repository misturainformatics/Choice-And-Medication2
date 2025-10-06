import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    id: "monthly",
    name: "Monthly Plan",
    price: "£2",
    duration: "1 month",
    features: [
      "Full access to medication information",
      "Printable leaflets",
      "Decision aid tools",
      "24/7 availability",
      "Regular content updates",
    ],
  },
  {
    id: "quarterly",
    name: "Quarterly Plan",
    price: "£5",
    duration: "3 months",
    features: [
      "All Monthly Plan features",
      "Save £1 compared to monthly",
      "Extended access period",
      "Medication comparison tools",
      "Access to archived content",
    ],
  },
  {
    id: "annual",
    name: "Annual Plan",
    price: "£15",
    duration: "1 year",
    popular: true,
    features: [
      "All Quarterly Plan features",
      "Save £9 compared to monthly",
      "Best value option",
      "Priority support",
      "Full feature access",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="font-body text-gray-700 bg-secondary">
      {/* Hero Section */}
      <section className="py-20 text-white bg-primary">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Choose Your Plan</h1>
          <p className="text-lg max-w-3xl mx-auto text-lavender">
            Affordable and straightforward pricing to access essential
            medication information.
          </p>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-20 bg-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-lg shadow-lg overflow-hidden ${
                  plan.popular ? "border-4 border-primary" : "border"
                }`}
              >
                {plan.popular && (
                  <div className="bg-primary text-white text-center py-2 text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-primary mb-2 font-heading">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-500">/{plan.duration}</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <Check className="w-5 h-5 text-green-500 mr-2" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/candm/sign-up"
                    className={`block w-full text-center py-3 px-4 rounded-full font-bold transition-colors ${
                      plan.popular
                        ? "bg-primary text-white hover:bg-purple-900"
                        : "bg-gray-200 text-gray-700 hover:bg-primary hover:text-white"
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Access Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
            Looking for Organizational Access?
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-gray-600">
            We offer custom plans for healthcare organizations. Contact us to
            learn more about our tailored solutions and enterprise pricing.
          </p>
          <Link
            href="/contact"
            className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-purple-900 transition-colors"
          >
            Contact Sales
          </Link>
        </div>
      </section>
    </div>
  );
}