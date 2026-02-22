import React from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";

function Contact() {
  return (
    <div className="bg-black text-gray-200 min-h-screen overflow-hidden relative">
      
      {/* ====== BACKGROUND GLOW ====== */}
      <div className="absolute w-[500px] h-[500px] bg-green-500/20 blur-[120px] rounded-full top-20 left-1/2 -translate-x-1/2"></div>

      {/* ====== HERO ====== */}
      <section className="pt-32 pb-20 text-center px-6 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-white"
        >
          Let’s Build Something
          <span className="text-green-500"> Meaningful</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg"
        >
          Whether you have questions, feedback, or ideas —
          we’re here to listen and guide you.
        </motion.p>
      </section>

      {/* ====== CONTACT SECTION ====== */}
      <section className="pb-32 px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* ===== LEFT SIDE INFO ===== */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Get in Touch
            </h2>

            <p className="text-gray-400 leading-relaxed mb-8">
              CodeNova is built for clarity. If you’re facing confusion
              in your learning journey or want to collaborate with us,
              we would love to hear from you.
            </p>

            <div className="space-y-6 text-gray-400">
              <div>
                <p className="text-green-500 font-semibold">Email</p>
                <p>support@codenova.com</p>
              </div>

              <div>
                <p className="text-green-500 font-semibold">Location</p>
                <p>Remote • Global</p>
              </div>

              <div>
                <p className="text-green-500 font-semibold">Response Time</p>
                <p>Within 24 Hours</p>
              </div>
            </div>
          </motion.div>

          {/* ===== RIGHT SIDE FORM ===== */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl"
          >
            <form className="space-y-6">

              <motion.input
                whileFocus={{ scale: 1.03 }}
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-black/50 border border-white/10 focus:border-green-500 outline-none transition"
              />

              <motion.input
                whileFocus={{ scale: 1.03 }}
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-black/50 border border-white/10 focus:border-green-500 outline-none transition"
              />

              <motion.textarea
                whileFocus={{ scale: 1.03 }}
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-black/50 border border-white/10 focus:border-green-500 outline-none transition"
              />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-green-500 text-black font-semibold py-4 rounded-xl shadow-lg hover:bg-green-400 transition"
              >
                Send Message
              </motion.button>

            </form>
          </motion.div>

        </div>
      </section>

      {/* ====== FOOTER STATEMENT ====== */}
      <section className="text-center pb-20 px-6">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white"
        >
          Your journey deserves
          <span className="text-green-500"> direction.</span>
        </motion.h2>
      </section>

      <Footer />

    </div>
  );
}

export default Contact;
