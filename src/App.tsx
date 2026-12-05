import { useCallback, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ExportSolutions from '@/components/ExportSolutions';
import Industries from '@/components/Industries';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import WhyChooseUs from '@/components/WhyChooseUs';
import Tracking from '@/components/Tracking';
import Quote, { type EnquiryTab } from '@/components/Quote';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  const [activeEnquiryTab, setActiveEnquiryTab] = useState<EnquiryTab>('sourcing');
  const [preselectedCategory, setPreselectedCategory] = useState<string | null>(null);
  const [preselectedShippingMethod, setPreselectedShippingMethod] = useState<string | null>(null);

  const scrollToEnquiry = useCallback(() => {
    requestAnimationFrame(() => {
      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  const handleSelectDivisionEnquiry = useCallback(
    (division: EnquiryTab) => {
      setActiveEnquiryTab(division);
      scrollToEnquiry();
    },
    [scrollToEnquiry]
  );

  const handleEnquireCategory = useCallback(
    (categoryName: string) => {
      setActiveEnquiryTab('sourcing');
      setPreselectedCategory(categoryName);
      scrollToEnquiry();
    },
    [scrollToEnquiry]
  );

  const handleEnquireLogistics = useCallback(
    (shippingMethod?: string) => {
      setActiveEnquiryTab('logistics');
      if (shippingMethod) {
        setPreselectedShippingMethod(shippingMethod);
      }
      scrollToEnquiry();
    },
    [scrollToEnquiry]
  );

  return (
    <div className="min-h-screen bg-white text-navy-900">
      <Navbar />
      <main>
        <Hero onSelectDivisionEnquiry={handleSelectDivisionEnquiry} />
        <About />
        <ExportSolutions onStartSourcingEnquiry={() => handleSelectDivisionEnquiry('sourcing')} />
        <Industries onEnquireCategory={handleEnquireCategory} />
        <Services onEnquireLogistics={handleEnquireLogistics} />
        <HowItWorks onSelectDivisionEnquiry={handleSelectDivisionEnquiry} />
        <WhyChooseUs />
        <Tracking />
        <Quote
          activeTab={activeEnquiryTab}
          onTabChange={setActiveEnquiryTab}
          preselectedCategory={preselectedCategory}
          preselectedShippingMethod={preselectedShippingMethod}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
