"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar as CalendarIcon, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState(1); // 1: Date/Time, 2: Details, 3: Success
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectGoal, setProjectGoal] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dummy dates for current month
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const times = ["09:00 AM", "10:30 AM", "01:00 PM", "03:30 PM", "05:00 PM"];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="absolute inset-0 bg-black/60"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl bg-[#050505] border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(59,130,246,0.15)] overflow-hidden flex flex-col md:flex-row min-h-[600px]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors backdrop-blur-md border border-white/10"
            >
              <X size={20} />
            </button>

            {/* Left Side: Branding / Info */}
            <div className="w-full md:w-1/3 bg-[#0a0a0a] p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/5 relative overflow-hidden flex flex-col justify-between">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--color-electric-blue)_0%,_transparent_60%)] opacity-20 pointer-events-none" />
              
              <div className="relative z-10">
                <span className="text-2xl font-bold tracking-tighter text-white mb-8 block">B2D</span>
                <h3 className="text-3xl font-bold text-white tracking-tight mb-4">Discovery Call</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  Book a free 30-minute discovery call to discuss your brand's goals and see how we can build something remarkable together.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-white/80 font-medium">
                    <Clock size={16} className="text-[var(--color-electric-blue)]" />
                    30 Minutes
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white/80 font-medium">
                    <CalendarIcon size={16} className="text-[var(--color-electric-blue)]" />
                    Google Meet
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Calendar & Form */}
            <div className="w-full md:w-2/3 p-8 md:p-12 relative bg-[#050505]">
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h4 className="text-xl font-bold text-white mb-6">Select a Date & Time</h4>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Calendar (Simplified for demo) */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-white font-bold">August 2026</span>
                      </div>
                      <div className="grid grid-cols-7 gap-2 text-center text-xs text-white/40 font-bold mb-2">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d}>{d}</div>)}
                      </div>
                      <div className="grid grid-cols-7 gap-2">
                        {/* Empty slots for starting day */}
                        <div className="col-span-3"></div>
                        {days.map(day => (
                          <button
                            key={day}
                            onClick={() => setSelectedDate(day)}
                            className={`aspect-square flex items-center justify-center rounded-full text-sm transition-all ${
                              selectedDate === day 
                                ? "bg-[var(--color-electric-blue)] text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                                : "text-white/80 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <span className="text-white font-bold mb-4 block">Available Times</span>
                      <div className="space-y-3">
                        {times.map(time => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`w-full py-3 rounded-lg border text-sm font-bold tracking-wider transition-all ${
                              selectedTime === time
                                ? "border-[var(--color-electric-blue)] bg-[var(--color-electric-blue)]/10 text-[var(--color-electric-blue)] shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                                : "border-white/10 text-white/70 hover:border-white/30 hover:text-white"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 flex justify-end">
                    <button
                      disabled={!selectedDate || !selectedTime}
                      onClick={() => setStep(2)}
                      className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-sm font-bold uppercase tracking-widest text-xs disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--color-electric-blue)] hover:text-white transition-colors"
                    >
                      Next Step <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full flex flex-col">
                  <h4 className="text-xl font-bold text-white mb-2">Your Details</h4>
                  <p className="text-[var(--color-electric-blue)] text-sm mb-6 font-bold tracking-widest uppercase">
                    Aug {selectedDate}, 2026 at {selectedTime}
                  </p>

                  {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded text-sm mb-4">
                      {error}
                    </div>
                  )}
                  
                  <div className="space-y-6 flex-grow">
                    <div>
                      <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Name</label>
                      <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm px-4 py-3 text-white focus:border-[var(--color-electric-blue)] outline-none transition-colors" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Email</label>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm px-4 py-3 text-white focus:border-[var(--color-electric-blue)] outline-none transition-colors" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Project Goal</label>
                      <textarea rows={3} value={projectGoal} onChange={(e) => setProjectGoal(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm px-4 py-3 text-white focus:border-[var(--color-electric-blue)] outline-none transition-colors resize-none" placeholder="Tell us briefly about what you want to achieve..." />
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="text-white/50 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={async () => {
                        if (!name || !email) {
                          setError("Name and Email are required");
                          return;
                        }
                        setError(null);
                        setIsSubmitting(true);
                        try {
                          const res = await fetch("/api/bookings", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ name, email, date: selectedDate, time: selectedTime, projectGoal }),
                          });
                          if (!res.ok) throw new Error("Failed to book");
                          setStep(3);
                        } catch (err) {
                          setError("Failed to create booking. Please try again.");
                        } finally {
                          setIsSubmitting(false);
                        }
                      }}
                      disabled={isSubmitting}
                      className="flex items-center gap-2 bg-[var(--color-electric-blue)] text-white px-6 py-3 rounded-sm font-bold uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? "Booking..." : "Confirm Booking"}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 rounded-full bg-[var(--color-electric-blue)]/20 border border-[var(--color-electric-blue)] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                    <CalendarIcon size={32} className="text-[var(--color-electric-blue)]" />
                  </div>
                  <h4 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h4>
                  <p className="text-white/60 mb-8 max-w-sm mx-auto">
                    We're excited to speak with you on <span className="text-white font-bold">August {selectedDate}</span> at <span className="text-white font-bold">{selectedTime}</span>. A calendar invitation has been sent to your email.
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-white text-black px-8 py-3 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition-colors"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
