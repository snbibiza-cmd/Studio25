import React from 'react';

interface LegalSectionProps {
  legalSection: string | null | undefined;
}

const EmailLink: React.FC = () => (
  <a
    href="mailto:soundsbystudio25@gmail.com"
    className="text-[#25282B] hover:text-[#B69A70] underline underline-offset-2 transition-colors"
  >
    soundsbystudio25@gmail.com
  </a>
);

export const LegalSection: React.FC<LegalSectionProps> = ({ legalSection }) => {
  if (!legalSection) return null;

  return (
    <section
      id="legal"
      className="py-16 bg-[#FFFFFF] text-[#25282B] border-t border-[#25282B]/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <p className="font-mono-code text-[11px] font-medium uppercase tracking-[0.16em] text-[#B69A70] m-0">
          Legal Information
        </p>

        {legalSection === 'privacy' && (
          <>
            <h2 className="font-serif-disp font-semibold text-3xl text-[#25282B] mt-2 mb-6">
              Privacy policy
            </h2>
            <div className="max-w-[74ch] text-[15px] leading-relaxed text-[#25282B]/80 space-y-6">
              <p className="m-0">
                STUDIO25 is responsible for the personal data processed through this website. You can reach us at <EmailLink />.
              </p>

              <div className="space-y-2">
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  Contact form and email
                </h3>
                <p className="m-0">
                  When you send us an enquiry through the contact form or by email, we receive the details you provide, such as your name, email address, country or timezone and your message. We use these details only to respond to your enquiry and to discuss possible projects. We do not sell personal data, and we keep enquiry details only as long as needed for that purpose.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  Purchases and downloads
                </h3>
                <p className="m-0">
                  Downloads from our Music Store are sold and delivered through Payhip. When you buy a download, Payhip and its payment provider PayPal process your order and payment details. We receive the information needed to complete and support your order, such as your name, email address and what you purchased. We never see or store your full payment card details. For how Payhip and PayPal handle your data, please see their own privacy policies.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  Cookies and statistics
                </h3>
                <p className="m-0">
                  This website uses only functional cookies that are needed for the site to work. We do not use advertising or tracking cookies. If we add privacy-friendly visitor statistics in the future, we will update this policy first.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  Your rights
                </h3>
                <p className="m-0">
                  You can ask us at any time to see, correct or delete the personal data we hold about you. Send your request to <EmailLink /> and we will respond as soon as we can.
                </p>
              </div>
            </div>
          </>
        )}

        {legalSection === 'terms' && (
          <>
            <h2 className="font-serif-disp font-semibold text-3xl text-[#25282B] mt-2 mb-6">
              Terms
            </h2>
            <div className="max-w-[74ch] text-[15px] leading-relaxed text-[#25282B]/80 space-y-6">
              <div className="space-y-2">
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  About this website
                </h3>
                <p className="m-0">
                  This website presents STUDIO25, its music, labels and services. Browsing this site or sending an enquiry does not create a contract and does not guarantee a reply or a collaboration. Services such as production, distribution and promotion are only provided under a separate written agreement.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  Music, downloads and copyright
                </h3>
                <p className="m-0">
                  All music, artwork, text and other content on this website and in our downloads is owned by STUDIO25 and its artists and labels, unless stated otherwise. © 2026 STUDIO25. All rights reserved.
                </p>
                <p className="m-0">
                  When you buy a download in our Music Store, you receive a personal, non-transferable licence to listen to and use that music for your own private use, including playing it in your own DJ sets. You may not sell, share, upload, redistribute or give away the files, and you may not use the music in your own productions, videos, streams or other commercial projects without our written permission first. For licensing requests, contact <EmailLink />.
                </p>
                <p className="m-0">
                  Downloads are delivered digitally through Payhip. Because a download cannot be returned once delivered, please check the track, format and price before you buy. If a file is faulty or you cannot download it, contact us at <EmailLink /> and we will help you or refund the purchase.
                </p>
                <p className="m-0">
                  Prices in the Music Store are shown in euros. Some tracks are pay what you want, with the minimum price shown on the product.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  External links
                </h3>
                <p className="m-0">
                  This website links to external platforms such as Spotify, YouTube, Beatport and Payhip. We are not responsible for the content or privacy practices of those platforms.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  Changes
                </h3>
                <p className="m-0">
                  We may update this website and these terms without prior notice. The version published on this page is the version that applies.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-disp font-semibold text-xl text-[#25282B] m-0">
                  Contact
                </h3>
                <p className="m-0">
                  Questions about these terms: <EmailLink />.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
