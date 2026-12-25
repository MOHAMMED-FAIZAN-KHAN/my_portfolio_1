import React, { lazy, Suspense, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import useNearViewport from "../utils/useNearViewport";

const EarthCanvas = lazy(() => import("./canvas/Earth"));

// Contact contains the message form and the 3D earth model.
const Contact = () => {
  // formRef points to the form element if it is needed later.
  const formRef = useRef();

  // form stores the values typed by the visitor.
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  // loading is true while EmailJS is sending the message.
  const [loading, setLoading] = useState(false);
  const earthContainerRef = useRef(null);
  const shouldLoadEarth = useNearViewport(earthContainerRef);

  // Updates the correct form field when the visitor types.
  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  // Your public contact email address.
  const contactEmail = "faizankhan66006@gmail.com";

  // Sends the form data through EmailJS.
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setLoading(false);
      alert(
        "EmailJS is not configured correctly. Check your .env file and restart the dev server."
      );
      return;
    }

    const templateParams = {
      from_name: form.name,
      name: form.name,
      user_name: form.name,
      sender_name: form.name,
      from_email: form.email,
      email: form.email,
      user_email: form.email,
      sender_email: form.email,
      reply_to: form.email,
      to_name: "Mohammed Faizan Khan",
      to_email: contactEmail,
      message: form.message,
      text: form.message,
      subject: `Portfolio contact from ${form.name}`,
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error("EmailJS send error:", error);

          const details = error?.text || error?.message || JSON.stringify(error);
          alert(
            `Email sending failed. Check config and console for details.\n${details}`
          );
        }
      );
  };

  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      {/* Left side: contact form. */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className='mt-12 flex flex-col gap-8'
        >
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              required
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your email</span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email address?"
              required
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='What would you like to say?'
              required
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>

          <button
            type='submit'
            className='bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary'
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      {/* Right side: 3D earth model. */}
      <motion.div
        ref={earthContainerRef}
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
      >
        {shouldLoadEarth && (
          <Suspense fallback={null}>
            <EarthCanvas />
          </Suspense>
        )}
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
