import Link from "next/link"
import { Globe, ChevronRight, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-6">
            <div className="text-2xl font-bold text-[#001e40]">VIZYON</div>
            <p className="text-slate-500 max-w-xs leading-relaxed">
              Empowering the next generation of global leaders through intelligent academic matching and guidance.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Globe size={20} />} />
              <SocialIcon icon={<ChevronRight size={20} />} />
            </div>
          </div>
          
          <FooterCol title="Platform" items={["Features", "AI Matcher", "Universities", "Scholarships"]} />
          <FooterCol title="Contact" items={[
            <div key="email" className="flex items-center gap-2"><Mail size={16} /> hello@vizyon.ai</div>,
            <div key="phone" className="flex items-center gap-2"><Phone size={16} /> +90 212 555 0123</div>,
            <div key="loc" className="flex items-center gap-2"><MapPin size={16} /> Istanbul, Turkey</div>
          ]} />
          <FooterCol title="Support" items={["Help Center", "Terms of Service", "Privacy Policy", "Student Mentors"]} />
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
          <p>© 2024 VIZYON AI Intelligence. All rights reserved.</p>
          <div className="flex gap-8 uppercase tracking-widest">
            <Link href="#" className="hover:text-blue-900 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-blue-900 transition-colors">Terms of Use</Link>
            <Link href="#" className="hover:text-blue-900 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }: { title: string; items: (string | React.ReactNode)[] }) {
  return (
    <div>
      <h5 className="font-bold text-[#001e40] mb-8 uppercase tracking-widest text-[10px]">{title}</h5>
      <ul className="space-y-4 text-slate-500 text-sm font-medium">
        {items.map((item, idx) => (
          <li key={idx}>
            {typeof item === 'string' ? (
              <Link href="#" className="hover:text-blue-600 transition-colors">{item}</Link>
            ) : (
              item
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <Link href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#001e40] hover:bg-[#001e40] hover:text-white hover:border-[#001e40] transition-all">
      {icon}
    </Link>
  )
}
