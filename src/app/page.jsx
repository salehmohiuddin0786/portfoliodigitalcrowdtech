"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const featuredProjects = [
  {
    title: "School Management System",
    label: "Complete ERP Solution for Schools",
    description:
      "A full school ERP covering daily operations, academic workflows, finance, transport, and communication.",
    features: [
      "Student Management",
      "Teacher Management",
      "Attendance Tracking",
      "Fee Management",
      "Parent Portal",
      "Timetable Management",
      "Examination Management",
      "Transport Management",
      "Notice Board & Announcements",
    ],
    tech: "PHP, MySQL, Bootstrap, JavaScript",
    accent: "border-teal-500",
    bgAccent: "bg-teal-50",
    icon: "fa-school",
    gradient: "from-teal-500 to-emerald-500",
    impact: ["Admin workload reduced", "Parent communication improved", "Reports centralized"],
    modules: "15+ ERP modules",
    timeline: "6-10 weeks",
    audience: "Schools, colleges, coaching centers",
  },
  {
    title: "Ruchi Bazzar",
    label: "Food Delivery Platform",
    description:
      "A scalable food delivery ecosystem for customers, restaurants, delivery partners, orders, coupons, and payments.",
    features: [
      "Customer App",
      "Restaurant Dashboard",
      "Delivery Partner Panel",
      "Live Order Tracking",
      "Online Payments",
      "Coupon & Offers",
      "Order Management",
    ],
    tech: "Next.js, Node.js, MySQL, Tailwind CSS",
    accent: "border-orange-500",
    bgAccent: "bg-orange-50",
    icon: "fa-utensils",
    gradient: "from-orange-500 to-red-500",
    impact: ["Faster order handling", "Restaurant operations digitized", "Delivery workflow simplified"],
    modules: "Customer, restaurant, rider, admin",
    timeline: "8-12 weeks",
    audience: "Restaurants, cloud kitchens, food startups",
  },
  {
    title: "Courier Management System",
    label: "Real-Time Logistics Software",
    description:
      "Shipment booking and tracking software designed for courier branches, delivery agents, customers, and reporting teams.",
    features: [
      "Shipment Booking",
      "Real-Time Tracking",
      "Branch Management",
      "Delivery Agent Management",
      "Customer Portal",
      "SMS/WhatsApp Notifications",
      "Reports & Analytics",
    ],
    tech: "React, Node.js, MySQL",
    accent: "border-emerald-500",
    bgAccent: "bg-emerald-50",
    icon: "fa-truck",
    gradient: "from-emerald-500 to-teal-500",
    impact: ["Shipment visibility improved", "Branch coordination streamlined", "Delivery proof captured"],
    modules: "Booking, tracking, branch, agent",
    timeline: "6-9 weeks",
    audience: "Courier firms, logistics teams, delivery networks",
  },
];

const serviceGroups = [
  {
    title: "Business Websites",
    label: "Corporate Website Development",
    items: [
      "Responsive Design",
      "SEO Friendly",
      "Contact Forms",
      "Fast Loading",
      "Modern UI/UX",
    ],
    icon: "fa-globe",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "E-Commerce Solutions",
    label: "Online Store Development",
    items: [
      "Product Management",
      "Shopping Cart",
      "Secure Payments",
      "Order Tracking",
      "Inventory Management",
    ],
    icon: "fa-shopping-cart",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Mobile Applications",
    label: "Android, iOS & Hybrid Apps",
    items: [
      "Android App Development",
      "iOS App Development",
      "Hybrid Apps",
      "API Integration",
    ],
    icon: "fa-mobile-alt",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    title: "ERP & Custom Software",
    label: "Business Automation Systems",
    items: [
      "HR Management",
      "Inventory Management",
      "GST Management",
      "Accounting Software",
      "CRM Systems",
    ],
    icon: "fa-chart-line",
    gradient: "from-indigo-500 to-purple-500",
  },
];

const stats = [
  { value: "50+", label: "Projects Completed", icon: "fa-project-diagram", delay: 0 },
  { value: "30+", label: "Happy Clients", icon: "fa-smile-wink", delay: 0.1 },
  { value: "5+", label: "Business Solutions", icon: "fa-building", delay: 0.2 },
  { value: "24/7", label: "Support Available", icon: "fa-headset", delay: 0.3 },
];

const categories = [
  "Web Development",
  "School ERP",
  "Food Delivery Solutions",
  "Courier Management",
  "Mobile Apps",
  "E-Commerce",
  "Business Automation",
  "Custom Software",
];

const trustHighlights = [
  {
    title: "Business-first planning",
    text: "We map user roles, approval flows, reports, and growth needs before development starts.",
    icon: "fa-chart-line",
  },
  {
    title: "Clean, scalable architecture",
    text: "Projects are planned with maintainable modules, secure APIs, and future feature expansion in mind.",
    icon: "fa-code",
  },
  {
    title: "Fast support after launch",
    text: "Deployment, training, bug fixes, and improvement support stay part of the delivery experience.",
    icon: "fa-headset",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Requirement Discovery",
    text: "We understand your business model, users, dashboards, workflows, reports, and integrations.",
  },
  {
    step: "02",
    title: "UI/UX & Module Planning",
    text: "We plan screens, navigation, roles, permissions, data flow, and the complete feature roadmap.",
  },
  {
    step: "03",
    title: "Development & Testing",
    text: "Frontend, backend, database, APIs, payment, notifications, and admin panels are built and tested.",
  },
  {
    step: "04",
    title: "Launch & Support",
    text: "We deploy the solution, train your team, monitor launch issues, and support future improvements.",
  },
];

const techStackGroups = [
  {
    title: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS", "Bootstrap", "Responsive UI"],
  },
  {
    title: "Backend",
    items: ["Node.js", "PHP", "REST APIs", "Authentication", "Admin Panels"],
  },
  {
    title: "Database",
    items: ["MySQL", "Data Reports", "Role Access", "Secure Records", "Backups"],
  },
  {
    title: "Integrations",
    items: ["Payments", "SMS", "WhatsApp", "Email", "Live Tracking"],
  },
];

const testimonials = [
  {
    name: "Rahul Mehta",
    role: "Director, ABC Academy",
    content:
      "The School Management System transformed our operations completely. Attendance, fees, and parent communication are now seamless.",
    rating: 5,
    avatar: "RM",
  },
  {
    name: "Priya Sharma",
    role: "Founder, Ruchi Bazzar",
    content:
      "Our food delivery platform built by Digital Crowd Technologies is robust and scalable. The team understood our vision perfectly.",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "Amit Kumar",
    role: "Logistics Head, SpeedCargo",
    content:
      "Real-time tracking and branch management features are outstanding. Highly recommend their courier management solution.",
    rating: 5,
    avatar: "AK",
  },
];

const floatingShapes = [
  { width: 128, height: 150, left: "28%", top: "95%", duration: 18 },
  { width: 110, height: 237, left: "12%", top: "39%", duration: 22 },
  { width: 196, height: 212, left: "37%", top: "37%", duration: 16 },
  { width: 62, height: 182, left: "84%", top: "75%", duration: 20 },
  { width: 174, height: 96, left: "66%", top: "18%", duration: 24 },
  { width: 90, height: 140, left: "8%", top: "12%", duration: 19 },
];

// 3D Tilt Card Component
const TiltCard = ({ children, className }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setRotate({ x: rotateX, y: rotateY });
    setGlow({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlow({ x: 50, y: 50 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: "transform 0.1s ease-out",
      }}
      className={className}
    >
      <div
        style={{
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 80%)`,
        }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
      />
      {children}
    </motion.div>
  );
};

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const isLiteralValue = value.includes("/");

  useEffect(() => {
    if (inView) {
      const numericValue = parseInt(value);
      let start = 0;
      const duration = 2000;
      const increment = numericValue / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return (
    <span ref={ref}>
      {isLiteralValue ? value : `${count}${suffix}`}
    </span>
  );
};

// Floating 3D Shapes Component
const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {floatingShapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-r from-teal-500/10 to-cyan-500/10"
          style={{
            width: shape.width,
            height: shape.height,
            left: shape.left,
            top: shape.top,
          }}
          animate={{
            y: [0, -50, 0, 50, 0],
            x: [0, 30, 0, -30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState(null);
  const controls = useAnimation();
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  useEffect(() => {
    if (heroInView) {
      controls.start("visible");
    }
  }, [heroInView, controls]);

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 text-slate-900 overflow-x-hidden">
      {/* Hero Section with 3D Parallax */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen flex items-center">
        <FloatingShapes />
        <div className="absolute inset-0 -z-10">
          <Image
            src="/portfolio-hero.png"
            alt="Digital software solutions"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 w-full" ref={heroRef}>
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between gap-4 flex-wrap"
          >
            <motion.a
              href="#"
              className="text-2xl font-bold tracking-tight bg-gradient-to-r from-teal-300 to-cyan-200 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              Digital Crowd Technologies
            </motion.a>
            <motion.a
              href="tel:+919985960692"
              className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-slate-900"
              whileHover={{ scale: 1.05, backgroundColor: "white", color: "#0f172a" }}
            >
              <i className="fas fa-phone-alt mr-2"></i> Call Now
            </motion.a>
          </motion.nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={controls}
            className="max-w-4xl py-16 md:py-24"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 backdrop-blur-sm px-4 py-2 mb-6 border border-teal-400/30"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
              </span>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-200">
                Our Portfolio - Innovation Delivered
              </p>
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl tracking-tight">
              Digital solutions built for{" "}
              <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">
                real business growth.
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              We build school ERP systems, food delivery platforms, courier management software,
              ecommerce stores, mobile apps, and custom automation tools for modern businesses.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <motion.a
                href="tel:+919985960692"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 px-8 py-3.5 text-sm font-bold text-white transition-all shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 30px -10px rgba(20,184,166,0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                Start a Project
                <motion.i className="fas fa-arrow-right" animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}></motion.i>
              </motion.a>
              <motion.a
                href="mailto:support@digitalcrowdtech.in"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 py-3.5 text-sm font-bold text-white transition-all"
                whileHover={{ scale: 1.05, backgroundColor: "white", color: "#0f172a" }}
              >
                Email Us
                <i className="fas fa-envelope"></i>
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -12 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 0.45, duration: 0.8, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="relative rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
              <div className="absolute -left-6 top-10 rounded-2xl border border-teal-300/30 bg-slate-950/70 px-4 py-3 shadow-xl backdrop-blur">
                <p className="text-xs text-slate-300">Live Projects</p>
                <p className="mt-1 text-2xl font-black text-teal-300">50+</p>
              </div>
              <div className="absolute -right-5 bottom-16 rounded-2xl border border-orange-300/30 bg-slate-950/70 px-4 py-3 shadow-xl backdrop-blur">
                <p className="text-xs text-slate-300">Support</p>
                <p className="mt-1 text-2xl font-black text-orange-300">24/7</p>
              </div>
              <div className="rounded-3xl bg-slate-950/85 p-5 ring-1 ring-white/10">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-teal-300">Solution Dashboard</p>
                    <h3 className="mt-1 text-xl font-bold">Digital Crowd Suite</h3>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-300" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {["School ERP", "Food Delivery", "Courier Track", "E-Commerce"].map((item, idx) => (
                    <motion.div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                      animate={{ y: [0, idx % 2 === 0 ? -6 : 6, 0] }}
                      transition={{ duration: 3 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <div className="mb-3 h-2 w-12 rounded-full bg-teal-300/80" />
                      <p className="text-sm font-bold">{item}</p>
                      <p className="mt-2 text-xs text-slate-400">Ready modules</p>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/20 to-orange-500/20 p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-300">Launch Readiness</span>
                    <span className="font-bold text-teal-200">92%</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <motion.div
                      className="h-2 rounded-full bg-gradient-to-r from-teal-300 to-orange-300"
                      initial={{ width: "0%" }}
                      animate={{ width: "92%" }}
                      transition={{ delay: 1, duration: 1.2 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          </div>

          {/* Animated Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-6 pb-8 text-center md:justify-start"
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-2xl px-5 py-3 border border-white/10"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + idx * 0.1 }}
              >
                <i className={`fas ${stat.icon} text-2xl text-teal-400`}></i>
                <div>
                  <p className="text-2xl font-bold">
                    <AnimatedCounter value={stat.value} suffix={stat.value.includes("+") ? "+" : ""} />
                  </p>
                  <p className="text-xs text-slate-300">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Animated Wave */}
        <motion.div
          className="absolute bottom-0 left-0 right-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto text-white fill-current">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </motion.div>
      </section>

      {/* Trust Highlights */}
      <section className="relative -mt-10 z-20 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-5 rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-2xl backdrop-blur md:grid-cols-3">
          {trustHighlights.map((item, idx) => (
            <motion.div
              key={item.title}
              className="rounded-2xl bg-gradient-to-br from-white to-slate-50 p-5"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <i className={`fas ${item.icon}`}></i>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section with 3D Cards */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center max-w-3xl mx-auto"
        >
          <p className="inline-block rounded-full bg-teal-100 px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-teal-800">
            Featured Work
          </p>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Portfolio projects clients can understand quickly.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Real-world solutions that drive efficiency and growth
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <TiltCard key={project.title} className="relative">
              <motion.div
                className={`group relative flex flex-col rounded-2xl border-l-4 ${project.accent} bg-white p-6 shadow-lg overflow-hidden h-full cursor-pointer transition-shadow ${hoveredProject === idx ? "ring-4 ring-teal-100" : ""}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                onMouseEnter={() => setHoveredProject(idx)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 ${project.bgAccent} rounded-bl-full opacity-30`}></div>
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />
                <div className="flex items-start justify-between relative z-10">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                      {project.label}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-800">{project.title}</h3>
                  </div>
                  <motion.i
                    className={`fas ${project.icon} text-3xl ${project.accent.replace('border', 'text')} opacity-60`}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                  />
                </div>
                <p className="mt-4 leading-relaxed text-slate-600 relative z-10">{project.description}</p>

                <div className="relative z-10 mt-5 grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Best For</p>
                    <p className="mt-1 font-semibold text-slate-800">{project.audience}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Modules</p>
                    <p className="mt-1 font-semibold text-slate-800">{project.modules}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Timeline</p>
                    <p className="mt-1 font-semibold text-slate-800">{project.timeline}</p>
                  </div>
                </div>
                
                <div className="mt-6 relative z-10">
                  <h4 className="text-sm font-semibold text-slate-700 mb-3">Key Features</h4>
                  <ul className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                    {project.features.slice(0, 6).map((feature) => (
                      <motion.li key={feature} className="flex items-center gap-2" whileHover={{ x: 3 }}>
                        <i className={`fas fa-check-circle text-xs ${project.accent.replace('border', 'text')}`}></i>
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  {project.features.length > 6 && (
                    <p className="text-xs text-slate-400 mt-2">+{project.features.length - 6} more features</p>
                  )}
                </div>

                <div className="relative z-10 mt-5">
                  <h4 className="mb-3 text-sm font-semibold text-slate-700">Business Impact</h4>
                  <div className="space-y-2">
                    {project.impact.map((point) => (
                      <motion.div
                        key={point}
                        className="rounded-xl border border-slate-100 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm"
                        whileHover={{ x: 4 }}
                      >
                        {point}
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-100 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">Tech Stack</span>
                    <motion.span
                      className="text-sm font-semibold text-slate-700"
                      whileHover={{ color: "#14b8a6" }}
                    >
                      {project.tech}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Services Section with 3D Cards */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-20 text-white lg:py-28 relative overflow-hidden">
        <FloatingShapes />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <p className="inline-block rounded-full bg-orange-500/20 px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-orange-200 backdrop-blur-sm">
              Services
            </p>
            <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Everything needed to launch, manage, and scale digitally.
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-slate-300">
              From business websites to custom ERP systems, our work focuses on practical software that helps teams operate faster.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {serviceGroups.map((service, idx) => (
              <TiltCard key={service.title} className="h-full">
                <motion.div
                  className="group rounded-2xl bg-white/5 backdrop-blur-sm p-6 transition-all border border-white/10 h-full"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                >
                  <motion.div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <i className={`fas ${service.icon} text-xl`}></i>
                  </motion.div>
                  <p className="text-sm font-semibold text-teal-300">{service.label}</p>
                  <h3 className="mt-2 text-xl font-bold">{service.title}</h3>
                  <ul className="mt-5 space-y-2 text-sm text-slate-300">
                    {service.items.map((item) => (
                      <motion.li key={item} className="flex items-center gap-2" whileHover={{ x: 5 }}>
                        <i className="fas fa-angle-right text-teal-400 text-xs"></i>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="relative bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mx-auto mb-14 max-w-3xl text-center"
          >
            <p className="text-sm font-bold uppercase tracking-wide text-orange-600">How We Work</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              From idea to launch with a clear, practical process.
            </h2>
            <p className="mt-4 text-slate-600">
              Every solution is planned around your users, business rules, admin controls, and long-term support needs.
            </p>
          </motion.div>

          <div className="relative grid gap-6 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-teal-200 via-orange-200 to-emerald-200 lg:block" />
            {processSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 text-xl font-black text-white shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-teal-600">Client Love</p>
          <h2 className="text-4xl font-extrabold tracking-tight mt-3">What our clients say</h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.name}
              className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, boxShadow: "0 20px 30px -12px rgba(0,0,0,0.15)" }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.i
                    key={i}
                    className="fas fa-star text-yellow-400 text-sm"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.1 + i * 0.05 }}
                  />
                ))}
              </div>
              <p className="text-slate-600 italic leading-relaxed">"{testimonial.content}"</p>
              <div className="mt-6 flex items-center gap-3">
                <motion.div
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {testimonial.avatar}
                </motion.div>
                <div>
                  <p className="font-bold text-slate-800">{testimonial.name}</p>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-white py-16 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-bold uppercase tracking-wider text-teal-600">
                Categories
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Suggested portfolio categories for faster client decisions.
              </h2>
              <p className="mt-5 leading-relaxed text-slate-600">
                These categories help potential clients quickly find the exact type of digital solution 
                Digital Crowd Technologies can build for them.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, staggerChildren: 0.05 }}
              viewport={{ once: true }}
            >
              {categories.map((category, idx) => (
                <motion.span
                  key={category}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all"
                  whileHover={{ scale: 1.05, backgroundColor: "#0d9488", color: "white", borderColor: "#0d9488" }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  {category}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="relative overflow-hidden bg-slate-950 py-20 text-white lg:py-28">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-teal-500 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-orange-500 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-bold uppercase tracking-wide text-teal-300">Technology Stack</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Modern, reliable tools for web, mobile, ERP, and automation.
              </h2>
              <p className="mt-5 leading-8 text-slate-300">
                We choose technology based on project needs: speed, security, easy maintenance, admin usability, and future scalability.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                {["Secure Login", "Admin Dashboards", "Payment Ready", "Report Friendly"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 font-semibold text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="grid gap-5 sm:grid-cols-2">
              {techStackGroups.map((group, idx) => (
                <motion.div
                  key={group.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6, backgroundColor: "rgba(255,255,255,0.09)" }}
                >
                  <h3 className="text-xl font-extrabold">{group.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1.5 text-xs font-semibold text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action with 3D Hover */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
        <TiltCard>
          <motion.div
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-800 to-cyan-900 px-8 py-12 text-white shadow-2xl lg:flex lg:items-center lg:justify-between lg:px-12"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-teal-400/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-wider text-teal-200">
                Have a Project in Mind?
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Let's build your next digital solution.
              </h2>
              <p className="mt-4 leading-relaxed text-teal-50">
                Share your idea with us and we will help turn it into a clean, scalable, business-ready product.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <motion.a
                  href="tel:+919985960692"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-800 transition-all"
                  whileHover={{ scale: 1.05, backgroundColor: "#f0fdfa" }}
                  whileTap={{ scale: 0.98 }}
                >
                  <i className="fas fa-phone-alt"></i> +91 99859 60692
                </motion.a>
                <motion.a
                  href="mailto:support@digitalcrowdtech.in"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-6 py-3 text-sm font-bold text-white transition-all"
                  whileHover={{ scale: 1.05, backgroundColor: "white", color: "#0f172a" }}
                >
                  <i className="fas fa-envelope"></i> support@digitalcrowdtech.in
                </motion.a>
              </div>
            </div>
            
            <motion.div
              className="relative z-10 mt-8 w-full max-w-sm lg:mt-0"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-bold text-teal-100">Project Brief</p>
                  <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-bold text-emerald-100">Ready</span>
                </div>
                <div className="space-y-3 text-sm">
                  {["Business analysis", "UI screens", "Admin dashboard", "Launch support"].map((item) => (
                    <div key={item} className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                      <span>{item}</span>
                      <i className="fas fa-check-circle text-teal-200"></i>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex -space-x-4">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border-2 border-white/40">
                    <i className="fas fa-rocket text-xl"></i>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border-2 border-white/40">
                    <i className="fas fa-code text-xl"></i>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border-2 border-white/40">
                    <i className="fas fa-chart-simple text-xl"></i>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </TiltCard>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm">&copy; 2026 Digital Crowd Technologies - Innovating digital experiences.</p>
          <div className="flex justify-center gap-6 mt-4">
            {["linkedin", "github", "twitter"].map((social) => (
              <motion.a
                key={social}
                href="#"
                className="hover:text-teal-400 transition"
                whileHover={{ scale: 1.2, y: -3 }}
              >
                <i className={`fab fa-${social} text-lg`}></i>
              </motion.a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
