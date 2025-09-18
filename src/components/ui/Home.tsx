import React from "react";
import {
  FaLinkedin,
  FaInstagram,
  FaXTwitter,
  FaFacebook,
  FaYoutube,
  FaDiscord,
} from "react-icons/fa6";
import logo from "../assects/hiringlogo.png";
import { motion } from "framer-motion";
import { CompanyLogo, upperRowCompanies, lowerRowCompanies } from "../CompanyLogo";
import Lottie from "lottie-react";
import JobSearchAnimation from "../assects/job-search.json";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";


const Home: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  // Intersection Observer for count-up animations
  const { ref: jobsRef, inView: jobsInView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });
  
  const { ref: candidatesRef, inView: candidatesInView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-gray-50/50 to-white dark:from-black dark:via-gray-900/50 dark:to-black transition-all duration-500">

      {/* Hero Section */}
<div className="container w-full mx-auto px-1 sm:px-2 md:px-4 lg:px-6 xl:px-8 2xl:px-10">
  {/* Main Hero Section */}
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="relative bg-gradient-to-br from-white via-gray-50/80 to-white dark:from-gray-900 dark:via-gray-800/90 dark:to-gray-900 rounded-2xl sm:rounded-3xl flex flex-col lg:flex-row items-center lg:items-start gap-3 sm:gap-4 lg:gap-6 p-2 sm:p-4 md:p-5 lg:p-6 shadow-2xl shadow-gray-200/30 dark:shadow-gray-900/50 backdrop-blur-sm overflow-hidden"
    style={{
      background: `
        linear-gradient(var(--tw-gradient-stops)) padding-box,
        linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.2), rgba(59, 130, 246, 0.2)) border-box
      `,
      border: '1px solid transparent',
      borderRadius: '1rem'
    }}
  >
    {/* Premium Background Effects */}
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-blue-500/5 dark:from-indigo-400/10 dark:via-purple-400/10 dark:to-blue-400/10 rounded-3xl"></div>
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-400/20 dark:to-purple-400/20 rounded-full blur-3xl -translate-y-48 translate-x-48"></div>
    <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 dark:from-blue-400/20 dark:to-indigo-400/20 rounded-full blur-3xl translate-y-40 -translate-x-40"></div>
    
    {/* Left Side - Lottie Animation */}
    <div className="flex-1 flex justify-center relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        <Lottie
          animationData={JobSearchAnimation}
          loop={true}
          className="w-[180px] xs:w-[200px] sm:w-[240px] md:w-[300px] lg:w-[380px] xl:w-[420px] 2xl:w-[480px] drop-shadow-2xl"
        />
      </motion.div>
    </div>

    {/* Right Side - Search Content */}
    <div className="flex-1 flex flex-col justify-end items-center p-2 mt-10 lg:items-start text-center lg:text-left max-w-xl relative z-10">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      >
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 dark:from-gray-100 dark:via-gray-200 dark:to-gray-100 bg-clip-text text-transparent leading-tight text-left">
          Hiring isn't just about filling roles
        </h2>
        <p className="mt-2 sm:mt-3 text-sm xs:text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed text-left max-w-lg">
          It's about discovering true talent. The right hire can transform a team, a project, and an entire company.
        </p>
        <p className="mt-2 sm:mt-3 text-sm xs:text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed text-left max-w-lg">
          Join the future of hiring where technology meets human potential, creating opportunities that change lives and build tomorrow's success stories.
        </p>
        </motion.div>
      </div>
    </motion.div>
</div>

      {/* About Platform Section */}
      <div className="container mx-auto px-1 sm:px-2 md:px-4 lg:px-6 xl:px-8 2xl:px-10 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 dark:from-gray-100 dark:via-gray-200 dark:to-gray-100 bg-clip-text text-transparent mb-4">
            About Our Platform
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover why thousands of professionals trust TalentFlow for their career journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Box 1: Jobs */}
          <motion.div
            ref={jobsRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              transition: { duration: 0.3 }
            }}
            className="group relative bg-gradient-to-br from-white via-gray-50/80 to-white dark:from-gray-800 dark:via-gray-700/90 dark:to-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg shadow-gray-200/30 dark:shadow-gray-900/50 border border-gray-200/30 dark:border-gray-700/30 backdrop-blur-sm overflow-hidden cursor-pointer"
          >
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-indigo-500/5 to-purple-500/5 dark:from-blue-400/10 dark:via-indigo-400/10 dark:to-purple-400/10 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 dark:from-blue-400/20 dark:to-indigo-400/20 rounded-full blur-2xl -translate-y-16 translate-x-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Icon */}
            <div className="relative z-10 mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-all duration-300">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 6h-2l-2-2H8L6 6H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10zm-8-1c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0-6c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
                  </svg>
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2 sm:mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  {jobsInView ? (
                    <CountUp
                      start={0}
                      end={10000}
                      duration={2}
                      separator=","
                      suffix="+"
                    />
                  ) : (
                    "0+"
                  )}
                </span>
                <span className="ml-2">Jobs</span>
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Discover thousands of opportunities from top companies worldwide. Your dream job is just one click away.
              </p>
              <blockquote className="text-xs sm:text-sm italic text-gray-500 dark:text-gray-400 border-l-2 border-blue-500 pl-3">
                "The best way to find a job is to have one already." - <span className="font-semibold">Career Proverb</span>
              </blockquote>
            </div>
          </motion.div>

          {/* Box 2: Candidates */}
          <motion.div
            ref={candidatesRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.05,
              rotateY: -5,
              transition: { duration: 0.3 }
            }}
            className="group relative bg-gradient-to-br from-white via-gray-50/80 to-white dark:from-gray-800 dark:via-gray-700/90 dark:to-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg shadow-gray-200/30 dark:shadow-gray-900/50 border border-gray-200/30 dark:border-gray-700/30 backdrop-blur-sm overflow-hidden cursor-pointer"
          >
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-emerald-500/5 to-teal-500/5 dark:from-green-400/10 dark:via-emerald-400/10 dark:to-teal-400/10 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-emerald-500/10 dark:from-green-400/20 dark:to-emerald-400/20 rounded-full blur-2xl -translate-y-16 translate-x-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Icon */}
            <div className="relative z-10 mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25 group-hover:shadow-green-500/40 transition-all duration-300">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12c1.93 0 3.5-1.57 3.5-3.5S10.93 5 9 5 5.5 6.57 5.5 8.5 7.07 12 9 12zm0-5c.83 0 1.5.67 1.5 1.5S9.83 10 9 10s-1.5-.67-1.5-1.5S8.17 7 9 7zm.05 7H9c-2.42 0-4.44.88-6.05 2.64-.39.43-.39 1.13 0 1.56C4.56 19.12 6.58 20 9 20s4.44-.88 6.05-2.8c.39-.43.39-1.13 0-1.56C13.44 13.88 11.42 13 9.05 13z"/>
                  </svg>
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2 sm:mb-3 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">
                <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent">
                  {candidatesInView ? (
                    <CountUp
                      start={0}
                      end={1000}
                      duration={2}
                      separator=","
                      suffix="+"
                    />
                  ) : (
                    "0+"
                  )}
                </span>
                <span className="ml-2">Candidates</span>
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Join thousands of professionals who have transformed their careers through our platform. Your success story starts here.
              </p>
              <blockquote className="text-xs sm:text-sm italic text-gray-500 dark:text-gray-400 border-l-2 border-green-500 pl-3">
                "Success is not final, failure is not fatal: it is the courage to continue that counts." - <span className="font-semibold">Winston Churchill</span>
              </blockquote>
            </div>
          </motion.div>

          {/* Box 3: Assessment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              transition: { duration: 0.3 }
            }}
            className="group relative bg-gradient-to-br from-white via-gray-50/80 to-white dark:from-gray-800 dark:via-gray-700/90 dark:to-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg shadow-gray-200/30 dark:shadow-gray-900/50 border border-gray-200/30 dark:border-gray-700/30 backdrop-blur-sm overflow-hidden cursor-pointer md:col-span-2 lg:col-span-1"
          >
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-rose-500/5 dark:from-purple-400/10 dark:via-pink-400/10 dark:to-rose-400/10 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-400/20 dark:to-pink-400/20 rounded-full blur-2xl -translate-y-16 translate-x-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Icon */}
            <div className="relative z-10 mb-4 sm:mb-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:shadow-purple-500/40 transition-all duration-300">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2 sm:mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                Assessment
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Get immediate feedback with our AI-powered assessment system. Know your strengths and areas for improvement right after applying.
              </p>
              <blockquote className="text-xs sm:text-sm italic text-gray-500 dark:text-gray-400 border-l-2 border-purple-500 pl-3">
                "The only way to do great work is to love what you do." - <span className="font-semibold">Steve Jobs</span>
              </blockquote>
            </div>
          </motion.div>
        </div>
      </div>

            {/* Trusted by Industry Leaders Section */}
            <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-full py-8 bg-gradient-to-r from-white/70 via-gray-50/60 to-white/70 dark:from-black/70 dark:via-gray-900/60 dark:to-black/70 backdrop-blur-sm"
      >
        <div className="max-w-full mx-auto px-1 sm:px-2 md:px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mb-6"
          >
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Trusted by Top Industries
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
          </motion.div>
          
          {/* Two Row Layout */}
          <div className="space-y-4">
            {/* Upper Row - Moving Right */}
            <div className="relative overflow-hidden">
              {/* Left fade gradient */}
              <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent z-10 pointer-events-none"></div>
              
              {/* Right fade gradient */}
              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent z-10 pointer-events-none"></div>
              
              <div className="flex animate-scroll-right space-x-8 pb-4">
                {/* Original upper row company logos */}
                {upperRowCompanies.map((company, index) => (
                  <CompanyLogo
                    key={`upper-original-${index}`}
                    name={company.name}
                    logoPath={company.logoPath}
                    hoverColor={company.hoverColor}
                    delay={0.6 + index * 0.1}
                  />
                ))}
                
                {/* Duplicate upper row company logos for seamless scroll */}
                {upperRowCompanies.map((company, index) => (
                  <CompanyLogo
                    key={`upper-duplicate-${index}`}
                    name={company.name}
                    logoPath={company.logoPath}
                    hoverColor={company.hoverColor}
                    delay={0.6 + index * 0.1}
                  />
                ))}
                
                {/* Second duplicate for extra smoothness */}
                {upperRowCompanies.map((company, index) => (
                  <CompanyLogo
                    key={`upper-duplicate2-${index}`}
                    name={company.name}
                    logoPath={company.logoPath}
                    hoverColor={company.hoverColor}
                    delay={0.6 + index * 0.1}
                  />
                ))}
              </div>
            </div>

            {/* Lower Row - Moving Left */}
            <div className="relative overflow-hidden">
              {/* Left fade gradient */}
              <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent z-10 pointer-events-none"></div>
              
              {/* Right fade gradient */}
              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent z-10 pointer-events-none"></div>
              
              <div className="flex animate-scroll-left space-x-8 pb-4">
                {/* Original lower row company logos */}
                {lowerRowCompanies.map((company, index) => (
                  <CompanyLogo
                    key={`lower-original-${index}`}
                    name={company.name}
                    logoPath={company.logoPath}
                    hoverColor={company.hoverColor}
                    delay={0.8 + index * 0.1}
                  />
                ))}
                
                {/* Duplicate lower row company logos for seamless scroll */}
                {lowerRowCompanies.map((company, index) => (
                  <CompanyLogo
                    key={`lower-duplicate-${index}`}
                    name={company.name}
                    logoPath={company.logoPath}
                    hoverColor={company.hoverColor}
                    delay={0.8 + index * 0.1}
                  />
                ))}
                
                {/* Second duplicate for extra smoothness */}
                {lowerRowCompanies.map((company, index) => (
                  <CompanyLogo
                    key={`lower-duplicate2-${index}`}
                    name={company.name}
                    logoPath={company.logoPath}
                    hoverColor={company.hoverColor}
                    delay={0.8 + index * 0.1}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>
      {/* Footer Section */}
      <footer className="bg-gradient-to-b from-white/70 via-gray-50/60 to-white/70 dark:from-black/70 dark:via-gray-900/60 dark:to-black/70 rounded-3xl mt-12 backdrop-blur-md">
        <div className="max-w-full mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-12">
          {/* Logo + Title */}
          <div className="flex flex-col items-center sm:flex-row sm:justify-center sm:space-x-3">
            <img
              src={logo}
              alt="TalentFlow Logo"
              className="h-12 w-auto sm:h-14 md:h-16 lg:h-18"
            />
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent text-center sm:text-left">
              TalentFlow - A Mini Hiring Platform
            </span>
          </div>

          {/* Divider */}
          <hr className="my-8 border-gradient-to-r from-transparent via-indigo-300 dark:via-indigo-600 to-transparent" />

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 text-center sm:text-left">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                About Us
              </h3>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">About TalentFlow</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Meet our Team</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Get Started</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Legal
              </h3>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Resources
              </h3>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Contact Us</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Blog</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Documentation</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Community
              </h3>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">LinkedIn</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Instagram</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Facebook</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">YouTube</a></li>
                <li><a href="#" className="hover:text-gray-800 dark:hover:text-gray-200">Discord</a></li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <hr className="my-8 border-gradient-to-r from-transparent via-indigo-300 dark:via-indigo-600 to-transparent" />

          {/* Bottom Section */}
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 sm:mb-0">
              © {currentYear} TalentFlow. All rights reserved.
            </p>
            <div className="flex space-x-4 text-gray-600 dark:text-gray-400">
              <a href="#"><FaLinkedin className="h-5 w-5 hover:text-blue-600 dark:hover:text-blue-400" /></a>
              <a href="#"><FaInstagram className="h-5 w-5 hover:text-pink-500 dark:hover:text-pink-400" /></a>
              <a href="#"><FaXTwitter className="h-5 w-5 hover:text-black dark:hover:text-white" /></a>
              <a href="#"><FaFacebook className="h-5 w-5 hover:text-blue-500 dark:hover:text-blue-400" /></a>
              <a href="#"><FaYoutube className="h-5 w-5 hover:text-red-600 dark:hover:text-red-400" /></a>
              <a href="#"><FaDiscord className="h-5 w-5 hover:text-indigo-500 dark:hover:text-indigo-400" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;