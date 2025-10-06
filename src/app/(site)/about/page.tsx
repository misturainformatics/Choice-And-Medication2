import Image from "next/image";
import Link from "next/link";
import { Target, Users, BarChart } from "lucide-react";

const offerings = [
  {
    icon: <Target size={48} className="text-primary" />,
    title: "Clinical Expertise",
    description:
      "Access to expert clinical knowledge and insights from experienced healthcare professionals.",
  },
  {
    icon: <Users size={48} className="text-primary" />,
    title: "Quality Assured Content",
    description:
      "Thoroughly reviewed and verified information ensuring accuracy and reliability.",
  },
  {
    icon: <BarChart size={48} className="text-primary" />,
    title: "Organizational Analytics",
    description:
      "Detailed insights and analytics to track usage and improve service delivery.",
  },
];

export default function AboutPage() {
  return (
    <div className="font-body text-gray-700 bg-secondary">
      {/* Hero Section */}
      <section className="relative py-20 text-white bg-primary">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">About Us</h1>
          <p className="text-lg max-w-3xl mx-auto text-lavender">
            We are dedicated to providing clear, reliable, and up-to-date
            medication information to empower healthcare professionals and
            patients.
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2">
            <Image
              src="/images/hero2.jpg"
              alt="Team discussing"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
            />
          </div>
          <div className="lg:w-1/2 lg:pl-12 mt-12 lg:mt-0">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
              Our Mission
            </h2>
            <p className="mb-4 text-gray-600">
              Our mission is to bridge the gap between complex medical data and
              practical application. We provide healthcare organizations with a
              comprehensive, user-friendly platform that offers instant access
              to medication information, helping to improve patient outcomes and
              safety.
            </p>
            <p className="text-gray-600">
              We believe that informed decisions lead to better health. That&apos;s
              why we are committed to delivering accurate and accessible content
              that you can trust.
            </p>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-12">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {offerings.map((offering, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="pill-icon flex items-center justify-center mb-6">
                  {offering.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 font-heading">
                  {offering.title}
                </h3>
                <p className="text-gray-600">{offering.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
            Meet Our Team
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-gray-600">
            Our team of dedicated professionals brings together expertise in
            mental health, pharmacology, and healthcare to provide you with the
            best possible service.
          </p>
          <Link
            href="/about/team"
            className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-purple-900 transition-colors"
          >
            Meet the Team
          </Link>
        </div>
      </section>
    </div>
  );
}