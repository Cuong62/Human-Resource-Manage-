import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 py-10">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Contact Us
        </h1>

        <p className="text-gray-600 text-center mb-8">
          Feel free to reach out to our support team anytime!
        </p>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Mail className="w-6 h-6" />
            <a
              href="mailto:hr@example.com"
              className="text-gray-800 hover:underline"
            >
              hr@example.com
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="w-6 h-6" />
            <a
              href="tel:+84123456789"
              className="text-gray-800 hover:underline"
            >
              +84 123 456 789
            </a>
          </div>

          <div className="flex items-center gap-4">
            <MapPin className="w-6 h-6" />
            <span className="text-gray-800">
              123 Nguyen Van Linh, District 7, HCMC
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
