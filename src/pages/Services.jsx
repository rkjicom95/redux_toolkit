import React from "react";

const Services = () => {
  const services = [
    {
      icon: "🌐",
      title: "Web Development",
      desc: "Build modern, responsive, and scalable websites tailored to your needs.",
    },
    {
      icon: "📱",
      title: "App Development",
      desc: "Custom mobile apps for Android & iOS with seamless user experience.",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      desc: "Design beautiful interfaces that are user-friendly and visually engaging.",
    },
    {
      icon: "⚙️",
      title: "Custom Software",
      desc: "Tailored software solutions to optimize and scale your business.",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-16 px-6">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We provide top-notch digital solutions to help your business grow,
          engage customers, and improve efficiency.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-2"
          >
            <div className="flex justify-center text-5xl mb-4">
              {service.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
              {service.title}
            </h3>
            <p className="text-gray-600 text-center">{service.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Ready to Transform Your Business?
        </h2>
        <p className="text-gray-600 mb-6">
          Contact us today and let’s build something amazing together.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition">
          Get in Touch
        </button>
      </div>
    </div>
  );
};

export default Services;
