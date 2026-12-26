"use client"

import { Mail, Phone, MapPin, Send } from "lucide-react"
import { usePublicSiteConfig } from "@/hooks/api/useSiteConfig"
import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { FileUpload } from "../admin/FileUpload";
import { CvUpload } from "../upload/CvUpload";
import { usePositions } from "@/hooks/api/usePositions";


interface positionData {
  id: number;
  title: string;
}

// Fallback contact info
const fallbackContact = {
  address: "Putalisadak, Kathmandu, Nepal",
  phones: ["+977-9851328965", "+977-9851444045"] as string[],
  email: "careers@connectkes.com"
};

export default function CareersCTA() {
  const searchParams = useSearchParams();
  const { data: configData = [] } = usePublicSiteConfig();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [cvUrl, setCvUrl] = useState<string | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<number | undefined>();

  const { data: positionList = [] } = usePositions();
  console.log("Positions data:", positionList);

  const positionData: positionData[] = (positionList || []) as positionData[];

  // Auto-select position from URL query parameter
  useEffect(() => {
    const positionParam = searchParams.get('position');
    if (positionParam && positionData.length > 0) {
      // Find position by title
      const foundPosition = positionData.find(p => p.title === positionParam);
      if (foundPosition) {
        setSelectedPosition(foundPosition.id);
        
        // Scroll to form after a small delay to ensure DOM is ready
        setTimeout(() => {
          const formElement = document.getElementById('career-form');
          if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    }
  }, [searchParams, positionData]);

  useEffect(()=>{
    if(cvUrl){
      console.log("CV URL updated:", cvUrl);
    }
  },[cvUrl])
  const contact = useMemo((): typeof fallbackContact => {
    if (!configData || configData.length === 0) return fallbackContact;
    
    const configMap: Record<string, string> = {};
    configData.forEach((item) => {
      configMap[item.key] = item.value;
    });
    
    let phones: string[] = fallbackContact.phones;
    if (configMap['contact_phones']) {
      try {
        phones = JSON.parse(configMap['contact_phones']);
      } catch {
        phones = fallbackContact.phones;
      }
    }
    
    return {
      address: configMap['contact_address'] || fallbackContact.address,
      phones,
      email: configMap['contact_career_email'] || fallbackContact.email
    };
  }, [configData]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);

    // validations:
    // if (!formData.get('name') || !formData.get('email') || !formData.get('position')) {
    //   alert('Please fill in all required fields.');
    //   setIsSubmitting(false);
    //   return;
    // }

    
    // Get position title from selected position ID
    const selectedPos = positionData.find(p => p.id === selectedPosition);
    const positionTitle = selectedPos?.title || formData.get('position') || 'Unknown Position';
    
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone') || undefined,
          subject: `Career Application: ${positionTitle}`,
          message: formData.get('message') || 'Application submitted via careers form',
          type: 'career',
          cvUrl: cvUrl || undefined
        })
      });
      
      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Failed to submit application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="apply" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="text-yellow-500 font-semibold text-sm uppercase tracking-wider">
              READY TO JOIN?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-6">
              Let&apos;s Build Your
              <span className="text-yellow-500"> Future Together</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Send us your CV and cover letter. We&apos;re always looking for talented 
              individuals who share our passion for engineering excellence and sustainable development.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Email your application to</p>
                  <a href={`mailto:${contact.email}`} className="text-white font-semibold hover:text-yellow-500 transition-colors">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Call us for inquiries</p>
                  <a href={`tel:${contact.phones[0]}`} className="text-white font-semibold hover:text-yellow-500 transition-colors">
                    {contact.phones[0]}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Visit our office</p>
                  <p className="text-white font-semibold">
                    {contact.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Application Form */}
          <div id="career-form" className="bg-white rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Quick Application</h3>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">Application Submitted!</h4>
                <p className="text-slate-600">We&apos;ll review your application and get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+977-XXXXXXXXXX"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Position Applying For *
                  </label>
                  <select
                    name="position"
                    value={selectedPosition || ''}
                    onChange={(e) => setSelectedPosition(e.target.value ? parseInt(e.target.value, 10) : undefined)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                    required
                  >
                    <option value="">Select a position</option>
                    {positionList && positionList.length > 0 ? (
                      positionList.map((pos: any) => (
                        <option key={pos.id} value={pos.id}>
                          {pos.title}
                        </option>
                      ))
                    ) : (
                      <>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Cover Letter / Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about yourself and why you want to join..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all resize-none"
                  />
                </div>

                {/* <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Upload CV/Resume*
                  </label>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-yellow-500 transition-colors cursor-pointer">
                    <input type="file" className="hidden" id="cv-upload" accept=".pdf,.doc,.docx" name="cv" required />
                    <label htmlFor="cv-upload" className="cursor-pointer">
                      <div className="text-slate-400">
                        <p className="font-medium">Click to upload or drag and drop</p>
                        <p className="text-sm">PDF, DOC, DOCX (Max 5MB)</p>
                      </div>
                    </label>
                  </div>
                </div> */}

                <CvUpload label="Upload CV/Resume*" value={cvUrl || ''} onChange={(url) => setCvUrl(url)} />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 disabled:bg-yellow-300 text-slate-900 font-semibold py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-yellow-500/25"
                >
                  {isSubmitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Submit Application
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
