'use client'

import { Mail, MessageSquare, Globe, Heart, ShieldCheck } from 'lucide-react'

export default function ContactUsPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 space-y-12">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-green-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Mail className="w-8 h-8 text-green-400" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
          Contact <span className="text-green-400">Us</span>
        </h1>
        <p className="text-lg text-white/40 max-w-xl mx-auto">
          We value your feedback and are here to help with any inquiries about our daily sports and celebrity quizzes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1a1d27] border border-white/10 rounded-2xl p-6 text-center space-y-3">
          <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto">
            <Globe className="w-5 h-5 text-blue-400" />
          </div>
          <h3 className="font-bold text-white">Global Support</h3>
          <p className="text-xs text-white/40 leading-relaxed">
            Our community spans across the globe. We provide support for users from all continents and time zones.
          </p>
        </div>
        <div className="bg-[#1a1d27] border border-white/10 rounded-2xl p-6 text-center space-y-3">
          <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center mx-auto">
            <Heart className="w-5 h-5 text-red-400" />
          </div>
          <h3 className="font-bold text-white">Fan Feedback</h3>
          <p className="text-xs text-white/40 leading-relaxed">
            Your suggestions for new players or categories are the heartbeat of our game. We listen to every fan.
          </p>
        </div>
        <div className="bg-[#1a1d27] border border-white/10 rounded-2xl p-6 text-center space-y-3">
          <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto">
            <ShieldCheck className="w-5 h-5 text-green-400" />
          </div>
          <h3 className="font-bold text-white">Bug Reporting</h3>
          <p className="text-xs text-white/40 leading-relaxed">
            Spot a technical glitch? Report it to us and our development team will fix it faster than a striker's sprint.
          </p>
        </div>
      </div>

      <div className="bg-[#1a1d27] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="grid md:grid-cols-2">
          <div className="p-8 md:p-12 space-y-6 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
            <h2 className="text-3xl font-black text-white">Get in Touch</h2>
            <p className="text-white/50 leading-relaxed">
              Whether you have a question about the game mechanics, want to report an issue, or simply want to say hello, we are always ready to hear from you. 
            </p>
            <div className="flex items-center gap-4 group cursor-pointer bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-green-500/30 transition-all">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-900/40">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase font-black tracking-widest">Email Support</p>
                <p className="text-lg font-bold text-white group-hover:text-green-400 transition-colors">info.yourhelp9@gmail.com</p>
              </div>
            </div>
          </div>
          
          <div className="p-8 md:p-12 space-y-8 bg-green-600/5">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-green-400" />
                Frequently Asked
              </h3>
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white/80">Response Time</p>
                  <p className="text-xs text-white/40 leading-relaxed">We typically respond to all emails within 24 to 48 hours. Please be patient during weekends.</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white/80">Collaborations</p>
                  <p className="text-xs text-white/40 leading-relaxed">Interested in a partnership or media inquiry? Mention "Partnership" in your email subject.</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white/80">Data Privacy</p>
                  <p className="text-xs text-white/40 leading-relaxed">Your email is only used for communication and never shared with third parties.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center py-8">
        <p className="text-sm text-white/30 italic">
          "The best games are built with the feedback of the best fans."
        </p>
      </div>
    </div>
  )
}
