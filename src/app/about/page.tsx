import { Metadata } from 'next';
import JsonLd from '@/components/json-ld';

export const metadata: Metadata = {
  title: 'About Us — Nora Baby Sleep',
  description: 'Discover the mission and science-backed philosophy behind Nora Baby Sleep, your trusted partner in restoring rest for the entire family.',
  alternates: {
    canonical: '/about',
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [{
    "@type": "ListItem",
    "position": 1,
    "name": "Home",
    "item": "https://norababysleep.store"
  },{
    "@type": "ListItem",
    "position": 2,
    "name": "About Us",
    "item": "https://norababysleep.store/about"
  }]
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
        <div className="container max-w-3xl prose prose-lg">
          <h1 className="text-center font-headline">Our Mission: Restoring Sleep for Modern Families</h1>
          
          <p className="text-lg text-center text-muted-foreground">
            Welcome to Nora Baby Sleep, a sanctuary for families navigating the beautiful, yet exhausting, journey of parenthood. We're here to be your dedicated partner in achieving restorative sleep for every member of your family.
          </p>

          <p>
            In a world that romanticizes "hustle," quality sleep is often the first casualty—especially for parents. We believe that sleep is not a luxury, but a fundamental pillar of health, happiness, and family harmony. Our mission is to dismantle the myth that exhaustion is a required part of parenting. We are committed to empowering families with the knowledge and tools to build a foundation of healthy, restorative sleep that will last a lifetime.
          </p>

          <h2 className="font-headline">From Science to Serenity: Our Philosophy</h2>
          <p>
            Our approach is rooted in science and delivered with deep empathy. We synthesize data from pediatric sleep medicine, developmental psychology, and behavioral science, then harness the power of AI to create tools that are both authoritative and intuitive. We saw a gap between clinical research and the practical, real-world needs of parents. Our goal is to bridge that gap, empowering families with evidence-based solutions that provide not just answers, but also understanding and confidence.
          </p>

          <h2 className="font-headline">A Holistic Approach to Family Sleep</h2>
          <p>
            We are more than a collection of calculators; we are an educational ecosystem designed to help you understand the "why" behind your family's sleep challenges. We foster an informed, responsive approach to parenting that respects the unique needs of every child and recognizes that a child's sleep is intrinsically linked to parental well-being. Our resources are designed to support the entire family unit, with a special focus on the delicate sleep ecosystems of infants, toddlers, and their caregivers.
          </p>
          
          <h2 className="font-headline">What We Offer: Your Sleep Toolkit</h2>
          <ul className="list-disc">
              <li><strong>Evidence-Based Tools:</strong> From calculating your baby's ideal wake windows to understanding your own sleep debt, our calculators are built on a foundation of established sleep science to provide reliable, actionable insights.</li>
              <li><strong>AI-Powered Personalization:</strong> We leverage sophisticated artificial intelligence to deliver tailored analyses and recommendations, moving beyond one-size-fits-all advice to address your unique situation.</li>
              <li><strong>Comprehensive Educational Guides:</strong> Every tool is accompanied by an in-depth guide that demystifies the science, provides practical strategies, and helps you make sense of your results with confidence.</li>
              <li><strong>A Holistic Family Focus:</strong> We recognize that a child's sleep is intrinsically linked to parental well-being. Our resources are designed to support the entire family unit, from newborn to parent.</li>
          </ul>

          <p className="mt-8">
            Thank you for placing your trust in Nora Baby Sleep. We are honored to be a part of your journey toward a more rested and resilient family.
          </p>

        </div>
      </div>
    </>
  );
}
