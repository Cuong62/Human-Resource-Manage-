import React from "react";

const AboutPage = () => {
  return (
    <div className="main-content p-6">
      <h2 className="text-3xl font-bold mb-4 text-blue-600">About Us</h2>
      <p className="text-gray-700 leading-relaxed max-w-[700px]">
        We are a human resources management platform dedicated to connecting
        businesses with talented individuals. Our mission is to optimize
        recruitment, streamline employee development, and enhance workforce
        performance through modern technology.
      </p>

      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <div className="p-4 bg-white shadow rounded-lg text-center">
          <h3 className="font-semibold text-blue-500 mb-2">10+ Years</h3>
          <p>Experience in HR Solutions</p>
        </div>
        <div className="p-4 bg-white shadow rounded-lg text-center">
          <h3 className="font-semibold text-blue-500 mb-2">500+ Clients</h3>
          <p>Satisfied business partners</p>
        </div>
        <div className="p-4 bg-white shadow rounded-lg text-center">
          <h3 className="font-semibold text-blue-500 mb-2">24/7 Support</h3>
          <p>Always here for you</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
