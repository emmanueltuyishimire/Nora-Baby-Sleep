import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'About Us — Nora Sleep Tools',
  description: 'Learn about the mission and vision behind Nora Sleep Tools, your partner in achieving better sleep for the whole family.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-8 md:py-12">
      <div className="container max-w-3xl prose prose-lg">
        <h1 className="text-center font-headline">About Nora Sleep Tools</h1>
        
        <p className="text-lg text-center text-muted-foreground">
          Welcome to Nora Sleep Tools, your dedicated partner in the journey toward better, more restorative sleep for every member of your family.
        </p>

        <p>
          We understand that in today's fast-paced world, quality sleep often feels like a luxury. For parents, it can feel like a distant memory. Our mission is to change that. We believe that everyone, from the fussiest newborn to the busiest adult, deserves the profound benefits of a good night's rest. Sleep is not a luxury; it is the foundation of our physical health, mental clarity, and emotional well-being.
        </p>

        <p>
          Nora Sleep Tools was born from a desire to demystify the science of sleep and make it accessible to everyone. We saw a need for evidence-based, practical, and empathetic tools that could empower individuals and families to take control of their sleep health. Instead of offering one-size-fits-all advice, we've developed a comprehensive suite of calculators and AI-driven guides that provide personalized insights into your unique sleep patterns.
        </p>

        <h2 className="font-headline">Our Philosophy</h2>
        <p>
          Our approach is rooted in science and delivered with empathy. We combine clinical sleep data, recommendations from pediatric and sleep medicine academies, and the power of AI to create tools that are both authoritative and easy to use. We aim to be more than just a collection of calculators; we strive to be an educational resource that helps you understand the 'why' behind your sleep challenges.
        </p>

        <h2 className="font-headline">What We Offer</h2>
        <ul className="list-disc">
            <li><strong>Evidence-Based Calculators:</strong> From calculating sleep debt to finding the perfect bedtime, our tools are grounded in established sleep science.</li>
            <li><strong>AI-Powered Personalization:</strong> We leverage artificial intelligence to provide tailored advice and analysis based on your unique habits and needs.</li>
            <li><strong>Comprehensive Guides:</strong> Every tool is paired with an in-depth guide that explains the science, provides actionable tips, and helps you make sense of your results.</li>
            <li><strong>A Focus on the Family:</strong> We have a special focus on infant, toddler, and parental sleep, recognizing the unique challenges that families face.</li>
        </ul>

        <p>
          Thank you for trusting Nora Sleep Tools. We are committed to helping you and your loved ones build a foundation of healthy sleep that will last a lifetime.
        </p>

      </div>
    </div>
  );
}
