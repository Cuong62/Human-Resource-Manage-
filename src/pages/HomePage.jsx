import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <>
      <div className="main-content">
        {" "}
        <div className="text-gray-800">
          <section className="bg-gradient-to-r from-blue-200 to-indigo-200 text-white py-20 px-6">
            <div className="flex justify-center">
              <div>
                <h1 className="text-4xl font-bold mb-4">
                  Human Resource Management System
                </h1>
                <p className="text-lg opacity-90 mb-6">
                  Easy HR Management – ​​Improve the work efficiency of your
                  business.
                </p>
                <Link
                  to="/manage"
                  className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
                >
                  View list of users
                </Link>
              </div>
            </div>
          </section>

          {/* Feature Section */}
          <section className="py-16 px-6 bg-gray-50">
            <div className="max-w-6xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-10">Outstanding features</h2>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    title: "Personnel management",
                    desc: "Add, view, edit, delete employees quickly.",
                  },
                  {
                    title: "Department",
                    desc: "Classification and management by department.",
                  },
                  {
                    title: "Performance reporting",
                    desc: "Visual statistics, grasp the situation immediately.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition"
                  >
                    <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center py-12">
            <Link
              to="/user/add"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow hover:bg-blue-700 transition"
            >
              Add new users
            </Link>
          </section>
          <br />
          <br />
          {/* Footer */}
          <footer className="text-center py-6 bg-gray-200 text-sm text-gray-600">
            © {new Date().getFullYear()} Employee Manager. All Rights Reserved.
          </footer>
        </div>
      </div>
    </>
  );
};

export default HomePage;
