"use client";

import Image from "next/image";
import { MapPin, Phone, Mail, Send, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
    captcha: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Simple math captcha
  const [captchaNum1] = useState(Math.floor(Math.random() * 10) + 1);
  const [captchaNum2] = useState(Math.floor(Math.random() * 10) + 1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = "Le prénom est requis";
    if (!formData.lastName.trim()) newErrors.lastName = "Le nom est requis";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Format d'email invalide";
    }
    
    if (!formData.subject.trim()) newErrors.subject = "L'objet est requis";
    if (!formData.message.trim()) newErrors.message = "Le message est requis";
    
    if (parseInt(formData.captcha) !== captchaNum1 + captchaNum2) {
      newErrors.captcha = "Réponse incorrecte";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
        captcha: ""
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section with Image */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/crept_renee_ideal.jpg"
            alt="Escalade à Crept"
            fill
            className="object-cover object-center brightness-50"
            priority
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight uppercase drop-shadow-lg">
            Contact
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 font-medium drop-shadow-md">
            Retrouvez toutes les coordonnées du club Hot Roc ou écrivez-nous.
          </p>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-20 bg-slate-50 flex-grow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 transform -translate-y-24 relative z-20">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              
              {/* Left Side - Info */}
              <div className="p-10 md:p-12 bg-slate-900 text-white flex flex-col lg:col-span-2">
                <h2 className="text-3xl font-bold mb-8 uppercase tracking-wider border-b-2 border-orange-500 inline-block pb-2">
                  Nos Coordonnées
                </h2>
                
                <div className="space-y-8 flex-grow">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-orange-500/20 p-3 rounded-full mr-4">
                      <MapPin className="h-6 w-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-orange-400 mb-1">Adresse Postale</h3>
                      <p className="text-gray-300 leading-relaxed">
                        Hot Roc C/o Bruno FARA<br />
                        86, rue des Collonges<br />
                        69230 Saint Genis Laval<br />
                        (France)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-orange-500/20 p-3 rounded-full mr-4">
                      <Phone className="h-6 w-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-orange-400 mb-1">Téléphone</h3>
                      <p className="text-gray-300 leading-relaxed">
                        04 78 56 43 00<br />
                        ou<br />
                        06 82 93 86 24
                      </p>
                      <p className="text-xs text-gray-500 mt-2 italic">
                        (démarchage commercial interdit)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Form */}
              <div className="p-10 md:p-12 bg-white lg:col-span-3">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  Envoyez-nous un message
                </h3>
                
                {isSuccess ? (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center h-full flex flex-col items-center justify-center">
                    <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                    <h4 className="text-2xl font-bold text-green-800 mb-2">Message envoyé !</h4>
                    <p className="text-green-600">
                      Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.
                    </p>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="mt-6 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Envoyer un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-1">Prénom *</label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all ${errors.firstName ? 'border-red-500' : 'border-slate-300'}`}
                        />
                        {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-1">Nom *</label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all ${errors.lastName ? 'border-red-500' : 'border-slate-300'}`}
                        />
                        {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all ${errors.email ? 'border-red-500' : 'border-slate-300'}`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Objet *</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all ${errors.subject ? 'border-red-500' : 'border-slate-300'}`}
                      />
                      {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-none ${errors.message ? 'border-red-500' : 'border-slate-300'}`}
                      ></textarea>
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                    </div>

                    {/* Anti-spam Captcha */}
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                      <label htmlFor="captcha" className="block text-sm font-medium text-slate-700 mb-2">
                        Vérification anti-spam : Combien font {captchaNum1} + {captchaNum2} ? *
                      </label>
                      <input
                        type="text"
                        id="captcha"
                        name="captcha"
                        value={formData.captcha}
                        onChange={handleChange}
                        className={`w-full md:w-1/3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all ${errors.captcha ? 'border-red-500' : 'border-slate-300'}`}
                      />
                      {errors.captcha && <p className="text-red-500 text-xs mt-1">{errors.captcha}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        "Envoi en cours..."
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Envoyer le message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
