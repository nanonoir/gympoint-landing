import { motion } from 'framer-motion';
import { Heading, Paragraph } from '../ui';
import type { FeatureItemProps } from '../../types';
import { fadeInLeft, fadeInRight } from '../../animations/variants';

export const FeatureItem: React.FC<FeatureItemProps> = ({ feature, reverse }) => {
    return (
        <motion.div 
            id={feature.id}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 overflow-hidden items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
        >
          <motion.div className={`space-y-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`} variants={fadeInLeft}>
            <Heading variant="h2" align="left">{feature.title}</Heading>
            <Paragraph>{feature.description}</Paragraph>
            
            <div className="flex items-start gap-4">
              <div className="text-4xl font-bold text-secondary leading-none">
                  {feature.stat.number}
              </div>
              <Paragraph>{feature.stat.description}</Paragraph>
            </div>
          </motion.div>
          
          <motion.div 
            className={`relative ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
            variants={fadeInRight}
          >
            <div className="absolute inset-x-8 top-8 -z-10 h-24 rounded-full bg-secondary/15 blur-3xl" aria-hidden="true" />

            <div className="mx-auto w-full max-w-[22rem] rounded-[2rem] border border-white/60 bg-white/85 p-3 shadow-[0_24px_80px_rgba(15,23,42,0.18)] backdrop-blur-sm">
              <div className="mb-3 flex items-center justify-between px-2">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-white">
                  {feature.mediaLabel}
                </span>
              </div>

              <div className="overflow-hidden rounded-[1.5rem] bg-slate-950 ring-1 ring-slate-900/10">
                {feature.mediaType === 'video' ? (
                  <video
                    key={feature.mediaUrl}
                    className="aspect-[9/19] w-full object-cover"
                    src={feature.mediaUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label={`Vista previa de ${feature.mediaLabel} en GymPoint`}
                  />
                ) : (
                  <img
                    className="aspect-[9/19] w-full object-cover"
                    src={feature.mediaUrl}
                    alt={`Vista previa de ${feature.mediaLabel} en GymPoint`}
                  />
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
    );
};
