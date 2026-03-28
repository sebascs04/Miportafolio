import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { send, sendHover } from '../assets';

const Contact = ({ isOpen, onClose }) => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        'service_zm059xu',
        'template_se53lkf',
        {
          from_name: form.name,
          to_name: 'Sebastian',
          from_email: form.email,
          to_email: 'sebastiancamsal2021@gmail.com',
          message: form.message,
        },
        'hCnXFvolGGb04dVIF'
      )
      .then(
        () => {
          setLoading(false);
          alert('Thank you. I will get back to you as soon as possible.');
          setForm({ name: '', email: '', message: '' });
          onClose();
        },
        (error) => {
          setLoading(false);
          console.log(error);
          alert('Something went wrong. Please try again.');
        }
      );
  };

  return (
    <AnimatePresence>
      {isOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.25 }}
        className="relative bg-jet p-8 rounded-2xl w-full max-w-lg z-10 border border-french/20"
        onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-taupe hover:text-white text-[24px] transition">
          ✕
        </button>

        <h3 className="text-white font-black text-[28px] font-poppins">
          Get in touch.
        </h3>
        <p className="text-taupe text-[14px] mt-1">
          I'll get back to you as soon as possible.
        </p>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-4 font-poppins">
          <div className="flex sm:flex-row flex-col gap-4">
            <label className="flex flex-col flex-1">
              <span className="text-timberWolf font-medium mb-2 text-[14px]">Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="bg-jetLight py-3 px-4
                placeholder:text-taupe
                text-timberWolf rounded-lg outline-none
                border border-french/20 font-medium text-[14px]"
              />
            </label>
            <label className="flex flex-col flex-1">
              <span className="text-timberWolf font-medium mb-2 text-[14px]">Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email"
                className="bg-jetLight py-3 px-4
                placeholder:text-taupe
                text-timberWolf rounded-lg outline-none
                border border-french/20 font-medium text-[14px]"
              />
            </label>
          </div>
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-2 text-[14px]">Message</span>
            <textarea
              rows="4"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your message"
              className="bg-jetLight py-3 px-4
              placeholder:text-taupe
              text-timberWolf rounded-lg outline-none
              border border-french/20 font-medium resize-none text-[14px]"
            />
          </label>

          <button
            type="submit"
            className="flex justify-center gap-3 text-[16px] text-white
            font-bold font-beckman items-center py-3.5
            w-full rounded-[10px] bg-french
            hover:bg-battleGray transition duration-[0.2s] ease-in-out"
            onMouseOver={() => {
              document.querySelector('.contact-btn')?.setAttribute('src', sendHover);
            }}
            onMouseOut={() => {
              document.querySelector('.contact-btn')?.setAttribute('src', send);
            }}>
            {loading ? 'Sending...' : 'Send'}
            <img
              src={send}
              alt="send"
              className="contact-btn w-[20px] h-[20px] object-contain"
            />
          </button>
        </form>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Contact;
