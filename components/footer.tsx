import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, FileText } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-black text-[#e5e5e5]">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-16 md:px-10 lg:grid-cols-4 lg:py-20">
        {/* Column 1: Logo and Brand Info */}
        <div className="flex flex-col">
          <Link className="mb-6 inline-block w-fit py-2" href="/">
            <span className="text-3xl font-serif tracking-[0.2em] text-white uppercase">HEXING</span>
          </Link>
          <p className="max-w-sm text-sm leading-[1.8] text-[#cccccc]">
            HEXING Bags founded in 1988-one of the leading supplier & manufacturer of all kinds of bags all over India offering best quality at best prices in wholesale & retail. Ladies Hand bags | Men&apos;s Bags | Storage Accessories Bags | Duffel Bags | School Bags & many more
          </p>
        </div>

        {/* Column 2: COMPANY */}
        <div>
          <h3 className="mb-6 font-serif text-lg text-white">COMPANY</h3>
          <ul className="space-y-4">
            {['Home', 'About Us', 'Shop', 'Contact Us', 'Privacy Policy', 'Terms & Conditions', 'Shipping & Delivery Policy', 'Return & Refund Policy'].map((link) => (
              <li key={link}>
                <Link className="text-sm text-[#cccccc] transition hover:text-white" href="#">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: CATEGORIES */}
        <div>
          <h3 className="mb-6 font-serif text-lg text-white">CATEGORIES</h3>
          <ul className="space-y-4">
            {[
              'Cotton Canvas Bags',
              'Duffel Bags',
              'Jumbo Travel Bags',
              'Lunch Bags',
              "Men's Sling Bags",
              'Office Bags',
              'School Bags',
              'Storage Accessories Bags',
              "Women's Handbags",
              "Women's Sling Bags & Pouches"
            ].map((link) => (
              <li key={link}>
                <Link className="text-sm text-[#cccccc] transition hover:text-white" href="#">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: REACH US */}
        <div>
          <h3 className="mb-6 font-serif text-lg text-white">REACH US</h3>
          <ul className="space-y-5 text-sm text-[#cccccc]">
            <li className="flex items-start gap-3 leading-relaxed">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-white" />
              <span>#</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-white" />
              <span>Phone: #</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-white" />
              <span>Email: #</span>
            </li>
            <li className="flex items-center gap-3">
              <FileText className="h-4 w-4 shrink-0 text-white" />
              <span>GST No: #</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="w-full bg-white py-6 text-center text-xs tracking-wider text-black overflow-visible">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span>2026 © HEXING. ALL RIGHTS RESERVED | DESIGNED & DEVELOPED BY</span>
          <Image src="/spidy-lab-logo.png" alt="Spidy Lab" width={100} height={64} className="h-16 w-auto object-contain scale-150 origin-left" />
        </div>
      </div>
    </footer>
  );
}
