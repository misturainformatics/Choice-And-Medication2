"use client";
import Link from "next/link";
import {
  Heart,
  FileText,
  Hand,
  MessageCircle,
  Search,
  User,
  Star,
  GitCompare,
} from "lucide-react";

const popularMedications = [
  { name: "Sertraline", description: "Treats depression, anxiety, and OCD." },
  {
    name: "Escitalopram",
    description: "For depression and generalized anxiety disorder.",
  },
  {
    name: "Fluoxetine",
    description: "Used for depression, panic attacks, and OCD.",
  },
  {
    name: "Citalopram",
    description: "An antidepressant for treating depression.",
  },
  { name: "Trazodone", description: "Used for depression and insomnia." },
  {
    name: "Bupropion",
    description: "Treats depression and aids in smoking cessation.",
  },
];

export default function HomePage() {
  return (
    <div className="font-body text-gray-700 bg-secondary">
      {/* Hero Section */}
      <section className="hero-pattern">
        <div className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary font-heading leading-tight mb-6">
              Medication Information Made{" "}
              <span className="text-purple-700">Simple</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg">
              Empowering patients with clear, easy-to-understand medication
              information. No jargon, just straightforward guidance for your
              health journey.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                href="/medications"
                className="px-8 py-4 rounded-full bg-primary text-white font-medium hover:bg-purple-900 transition-colors flex items-center justify-center"
              >
                Search Medications <Search className="ml-2" />
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-colors flex items-center justify-center"
              >
                How It Works
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 bg-purple-200 rounded-full absolute -top-8 -left-8 z-0"></div>
              <div className="w-64 h-64 bg-primary rounded-full absolute -bottom-8 -right-8 z-0"></div>
              <div className="relative bg-white rounded-2xl shadow-xl p-8 transform rotate-3 z-10 max-w-sm">
                <div className="flex items-center mb-6">
                  <div className="pill-icon flex items-center justify-center mr-4">
                    <Heart className="text-primary text-2xl" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">ADHD</h3>
                </div>
                <div className="border-b border-gray-200 pb-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Medication:</span>
                    <span className="font-medium">Olanzapine</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Dosage:</span>
                    <span className="font-medium">Daily</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Instructions:</span>
                    <span className="font-medium">
                      Swallow with a small drink
                    </span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="text-center">
                    <div className="text-gray-500 text-sm">
                      Common Side Effects
                    </div>
                    <div className="text-xs mt-1">
                      Feeling sleepy or tired, constipation
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-500 text-sm">Interactions</div>
                    <div className="text-xs mt-1">NSAIDs, Diuretics</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
              Clear Information for Better Health
            </h2>
            <p className="text-gray-600">
              We simplify complex medical information into easy-to-understand
              guides for patients and caregivers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="feature-card bg-secondary p-8 rounded-xl">
              <div className="pill-icon flex items-center justify-center mb-6">
                <FileText className="text-primary text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 font-heading">
                Medication Guides
              </h3>
              <p className="text-gray-600 mb-4">
                Easy-to-read information about your medications - uses, dosage,
                side effects, and precautions.
              </p>
              <Link
                href="/resources"
                className="text-primary font-medium inline-flex items-center"
              >
                Learn more <i className="fas fa-arrow-right ml-2 text-sm"></i>
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="feature-card bg-secondary p-8 rounded-xl">
              <div className="pill-icon flex items-center justify-center mb-6">
                <Hand className="text-primary text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 font-heading">
                Condition Guides
              </h3>
              <p className="text-gray-600 mb-4">
                Understand common health conditions and their implications for
                medication use. Find information on common side effects,
                interactions, and precautions.
              </p>
              <Link
                href="/resources"
                className="text-primary font-medium inline-flex items-center"
              >
                Learn more <i className="fas fa-arrow-right ml-2 text-sm"></i>
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="feature-card bg-secondary p-8 rounded-xl">
              <div className="pill-icon flex items-center justify-center mb-6">
                <MessageCircle className="text-primary text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 font-heading">
                Interaction Checker
              </h3>
              <p className="text-gray-600 mb-4">
                Check potential interactions between medications, supplements,
                and foods safely and easily.
              </p>
              <Link
                href="/resources"
                className="text-primary font-medium inline-flex items-center"
              >
                Learn more <i className="fas fa-arrow-right ml-2 text-sm"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Medication Comparison Section */}
      <section className="py-16 bg-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
            Compare Medications Side-by-Side
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Make informed decisions by comparing medication options, including
            their side effects, effectiveness, and costs. Our tool helps you and
            your doctor choose the best treatment plan for you.
          </p>
          <Link
            href="/medications/compare"
            className="px-8 py-4 rounded-full bg-primary text-white font-medium hover:bg-purple-900 transition-colors flex items-center justify-center mx-auto max-w-md"
          >
            <GitCompare className="mr-2" /> Compare Medications
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
              How Choice & Medication Works
            </h2>
            <p className="text-gray-600">
              Three simple steps to getting the medication information you need
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center md:space-x-8">
            <div className="mb-12 md:mb-0 text-center max-w-xs">
              <div className="w-24 h-24 mx-auto rounded-full bg-primary flex items-center justify-center text-white text-2xl mb-6">
                1
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                Search Medication
              </h3>
              <p className="text-gray-600">
                Look up your medication by name or browse by condition.
              </p>
            </div>

            <div className="mb-12 md:mb-0 text-center max-w-xs">
              <div className="w-24 h-24 mx-auto rounded-full bg-primary flex items-center justify-center text-white text-2xl mb-6">
                2
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                Read Plain Language Guide
              </h3>
              <p className="text-gray-600">
                Get clear information about uses, dosage, and precautions.
              </p>
            </div>

            <div className="text-center max-w-xs">
              <div className="w-24 h-24 mx-auto rounded-full bg-primary flex items-center justify-center text-white text-2xl mb-6">
                3
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                Select and compare
              </h3>
              <p className="text-gray-600">
                Save information and compare side effects
              </p>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link
              href="/candm/sign-up"
              className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-purple-900 transition-colors"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Medications Section */}
      <section className="py-16 bg-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
              Popular Medications
            </h2>
            <p className="text-gray-600">
              Explore information on some of the most commonly prescribed mental
              health medications.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularMedications.map((med, index) => (
              <div key={index} className="feature-card bg-white p-8 rounded-xl">
                <h3 className="text-xl font-bold text-primary mb-3 font-heading">
                  {med.name}
                </h3>
                <p className="text-gray-600 mb-4">{med.description}</p>
                <Link
                  href={`/medications/${med.name.toLowerCase()}`}
                  className="text-primary font-medium inline-flex items-center"
                >
                  Learn more <i className="fas fa-arrow-right ml-2 text-sm"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
              What Our Users Say
            </h2>
            <p className="text-gray-600">
              Hear from patients who found clarity through our medication
              guides.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="testimonial-card p-8 rounded-xl">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-200 flex items-center justify-center text-primary mr-4">
                  <User className="text-lg" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Sarah J.</h4>
                  <div className="flex text-yellow-400">
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic mb-4">
                &quot;After my diagnosis, I was overwhelmed by all the
                medication information. MediGuide explained everything in terms
                I could actually understand!&quot;
              </p>
              <div className="text-primary text-sm">Managing Diabetes</div>
            </div>

            {/* Testimonial 2 */}
            <div className="testimonial-card p-8 rounded-xl">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-200 flex items-center justify-center text-primary mr-4">
                  <User className="text-lg" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Robert T.</h4>
                  <div className="flex text-yellow-400">
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star fill="currentColor" className="text-yellow-400" />
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic mb-4">
                &quot;The interaction checker helped me avoid a potentially
                dangerous combination of medicines. This service is invaluable
                for seniors like me.&quot;
              </p>
              <div className="text-primary text-sm">Heart Patient</div>
            </div>

            {/* Testimonial 3 */}
            <div className="testimonial-card p-8 rounded-xl">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-200 flex items-center justify-center text-primary mr-4">
                  <User className="text-lg" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Maria L.</h4>
                  <div className="flex text-yellow-400">
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic mb-4">
                &quot;As a caregiver for my mother, I rely on MediGuide to
                understand her medications. The plain language guides save us so
                much time and confusion.&quot;
              </p>
              <div className="text-primary text-sm">Family Caregiver</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-heading mb-6">
            Take Control of Your Medication Information
          </h2>
          <p className="text-lavender max-w-2xl mx-auto mb-8 text-xl">
            Join thousands of patients who are making informed decisions about
            their health.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              href="/medications"
              className="px-8 py-3 rounded-full bg-white text-primary font-medium hover:bg-gray-100 transition-colors"
            >
              Search Medications
            </Link>
            <Link
              href="/candm/sign-up"
              className="px-8 py-3 rounded-full border-2 border-white text-white font-medium hover:bg-white hover:text-primary transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
