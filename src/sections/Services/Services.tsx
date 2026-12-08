import React from 'react';
import {
  Share2,
  FileText,
  Tv,
  Sparkles,
  Image,
  Compass,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/siteData';
import { BangladeshWatermark } from '../../components/background/BangladeshWatermark';

export const Services: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass size={19} strokeWidth={1.75} />;
      case 'FileText':
        return <FileText size={19} strokeWidth={1.75} />;
      case 'Share2':
        return <Share2 size={19} strokeWidth={1.75} />;
      case 'Tv':
        return <Tv size={19} strokeWidth={1.75} />;
      case 'Sparkles':
        return <Sparkles size={19} strokeWidth={1.75} />;
      case 'Image':
        return <Image size={19} strokeWidth={1.75} />;
      case 'Layers':
        return <Layers size={19} strokeWidth={1.75} />;
      default:
        return <Sparkles size={19} strokeWidth={1.75} />;
    }
  };

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="relative bg-evergreen/94 text-ivory py-20 md:py-28 px-6 md:px-12 border-t border-gold/20 text-left overflow-hidden"
      aria-labelledby="services-heading"
    >
      <BangladeshWatermark variant="ambient" />
      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 reveal-on-scroll">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-gold" />
              <span>05 / Services</span>
            </p>
            <h2
              id="services-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-ivory tracking-tight"
            >
              What I Can Help You Create
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-ivory/76 max-w-md">
            Focused graphic design services grounded in clarity, intentional composition, and clean execution.
          </p>
        </div>

        {/* Interactive Editorial List */}
        <div className="border-t border-ivory/14">
          {SERVICES_DATA.map((service, idx) => (
            <div
              key={service.number}
              className="group relative py-6 md:py-7 px-3 sm:px-6 -mx-3 sm:-mx-6 rounded-2xl border-b border-ivory/10 hover:bg-ivory/5 hover:border-gold/45 transition-all duration-200 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center reveal-on-scroll"
              data-delay={String((idx % 3) * 100)}
            >
              {/* Number & Icon */}
              <div className="md:col-span-5 flex items-center gap-4">
                <span className="font-mono text-xs font-semibold text-gold w-7 shrink-0">
                  {service.number}
                </span>

                <div className="w-11 h-11 rounded-xl icon-glass-dark flex items-center justify-center shrink-0">
                  {getServiceIcon(service.iconName)}
                </div>

                <h3 className="font-heading font-semibold text-lg sm:text-xl text-ivory">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <div className="md:col-span-5 pl-11 md:pl-0">
                <p className="font-body text-sm text-ivory/78 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Action */}
              <div className="md:col-span-2 pl-11 md:pl-0 flex md:justify-end">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-ivory/80 group-hover:text-gold transition-colors cursor-pointer"
                >
                  <span>Inquire</span>
                  <ArrowRight
                    size={14}
                    strokeWidth={1.75}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
