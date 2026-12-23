import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ReleaseCoverSVG } from './Artwork';

interface ShopProductCardProps {
  title: string;
  artist: string;
  artwork?: string | null;
  fallbackArtwork?: string | null;
  cat?: string | null;
  label: string;
  colors?: [string, string];
  payhipUrl: string;
}

const ShopProductCard: React.FC<ShopProductCardProps> = ({
  title,
  artist,
  artwork,
  fallbackArtwork,
  cat,
  label,
  colors,
  payhipUrl,
}) => (
  <article className="border-2 border-[#060707] bg-[#ffffff] rounded-none flex flex-col justify-between overflow-hidden">
    <div>
      <div className="aspect-square w-full bg-[#060707] border-b-2 border-[#060707] overflow-hidden">
        <ReleaseCoverSVG
          title={title}
          artist={artist}
          label={label}
          cat={cat}
          artwork={artwork}
          fallbackArtwork={fallbackArtwork}
          colors={colors}
        />
      </div>

      <div className="p-4 sm:p-5 space-y-2">
        <h3 className="font-display font-bold text-lg sm:text-[1.18rem] leading-[1.16] text-[#060707] m-0">
          {title}
        </h3>
        <p className="text-sm text-[#2b3438] m-0 leading-snug">{artist}</p>
        <div className="pt-2 border-t border-[#060707]/15 flex items-baseline justify-between gap-2">
          <span className="text-xs text-[#063439]">WAV + MP3 download</span>
          <span className="font-display font-bold text-lg text-[#060707] tabular-nums shrink-0">
            €2.50+
          </span>
        </div>
      </div>
    </div>

    <div className="px-4 sm:px-5 pb-4 sm:pb-5">
      <a
        href={payhipUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-none bg-[#e18767] hover:bg-[#063439] text-[#060707] hover:text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
      >
        <span>Download WAV + MP3</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  </article>
);

export const PayhipShopSection: React.FC = () => {
  return (
    <section
      id="shop"
      aria-labelledby="shop-heading"
      className="py-16 sm:py-24 bg-[#f5f6f7] text-[#060707] border-t-2 border-[#060707] scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-2 border-[#060707] mb-8">
          <div>
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c7e81] m-0">
              DIRECT FROM STUDIO25
            </p>
            <h2
              id="shop-heading"
              className="font-display font-bold text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[0.96] tracking-[-0.02em] text-[#060707] mt-1.5 mb-3"
            >
              Music Store
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#2b3438] max-w-[60ch] m-0">
              Discover and purchase music directly from STUDIO25 and our artists. High-quality
              downloads, exclusive releases and special bonus tracks you won&apos;t find on streaming
              platforms. Every purchase directly supports independent music.
            </p>
          </div>
          <a
            href="https://payhip.com/Studio25"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 bg-[#060707] hover:bg-[#1c7e81] text-[#ffffff] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Our Webshop</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Featured Special Christmas Offer */}
        <div className="border-2 border-[#060707] bg-[#063439] text-[#ffffff] p-5 sm:p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 border-2 border-[#e18767] bg-[#060707] overflow-hidden">
              <ReleaseCoverSVG
                title="What Does Christmas Mean To You?"
                artist="Brendan & Dennis"
                label="TWNTY5 Records"
                cat="TWNTY010"
                artwork="art/TWNTY010.jpg"
                fallbackArtwork="/STUDIO25-ARTWORK/TWNTY5/What-Does-Christmas-Mean-To-You.jpg"
                colors={['#063439', '#e18767']}
              />
            </div>
            <div className="space-y-1.5 max-w-[58ch]">
              <span className="inline-block font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.14em] bg-[#e18767] text-[#060707] px-2.5 py-1">
                Special Christmas Offer
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#ffffff] m-0 leading-tight">
                Happy Christmas Music Package
              </h3>
              <p className="text-sm sm:text-[15px] text-[#ffffff]/90 m-0 leading-relaxed">
                Limited-time Christmas offer available directly from STUDIO25 in our webshop with
                instant download access.
              </p>
            </div>
          </div>
          <a
            href="https://payhip.com/b/ZkKl1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-6 py-3 bg-[#e18767] hover:bg-[#ffffff] text-[#060707] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Christmas Offer</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <ShopProductCard
            title="New Beginnings"
            artist="Oliver Drift"
            label="TWNTY5 Records"
            cat="TWNTY013"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c4/03/c5/c403c536-5f7b-f826-5e92-46848865a1ad/cover.jpg/600x600bb.jpg"
            colors={['#063439', '#6394d0']}
            payhipUrl="https://payhip.com/b/VoyMv"
          />

          <ShopProductCard
            title="Carousel"
            artist="Oliver Drift"
            label="TWNTY5 Records"
            cat="TWNTY007"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/92/79/fb/9279fb05-33dc-0db8-1ea0-09dcf63ea7fa/cover.jpg/600x600bb.jpg"
            colors={['#1c7e81', '#e18767']}
            payhipUrl="https://payhip.com/b/XCs5I"
          />

          <ShopProductCard
            title="Waiting for You"
            artist="Brendan Kinsella | Just Dennis"
            label="TWNTY5 Records"
            cat="TWNTY012"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/53/96/f5/5396f594-c989-500f-e2b4-06370a3e555e/cover.jpg/600x600bb.jpg"
            fallbackArtwork="https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023b22e322fea1bbb7e004876c"
            colors={['#f5a623', '#f26b3a']}
            payhipUrl="https://payhip.com/b/GxqBm"
          />

          <ShopProductCard
            title="Waiting for You (Dubstep Version)"
            artist="Brendan Kinsella | Just Dennis"
            label="TWNTY5 Records"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/53/96/f5/5396f594-c989-500f-e2b4-06370a3e555e/cover.jpg/600x600bb.jpg"
            fallbackArtwork="https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023b22e322fea1bbb7e004876c"
            colors={['#f5a623', '#f26b3a']}
            payhipUrl="https://payhip.com/b/HAamD"
          />

          <ShopProductCard
            title="Regenerate"
            artist="Brendan Kinsella | Just Dennis"
            label="TWNTY5 Records"
            cat="TWNTY011"
            artwork="art/TWNTY011.jpg"
            fallbackArtwork="/STUDIO25-ARTWORK/TWNTY5/Regenerate.jpg"
            colors={['#1c7e81', '#063439']}
            payhipUrl="https://payhip.com/b/B7epH"
          />

          <ShopProductCard
            title="I Need Your Love"
            artist="Brendan & Dennis"
            label="Funky Gorilla Records"
            cat="FUNK001"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ca/c3/f4/cac3f4a5-8df6-ff83-9d4e-3aaedb817320/cover.jpg/600x600bb.jpg"
            colors={['#ff7a59', '#ffb347']}
            payhipUrl="https://payhip.com/b/ep05K"
          />

          <ShopProductCard
            title="What Does Christmas Mean To You?"
            artist="Brendan & Dennis"
            label="TWNTY5 Records"
            cat="TWNTY010"
            artwork="art/TWNTY010.jpg"
            fallbackArtwork="/STUDIO25-ARTWORK/TWNTY5/What-Does-Christmas-Mean-To-You.jpg"
            colors={['#063439', '#e18767']}
            payhipUrl="https://payhip.com/b/lCPK8"
          />

          <ShopProductCard
            title="Slowly (James Blu Remix)"
            artist="Oliver Drift ft Lola Brown"
            label="TWNTY5 Records"
            cat="TWNTY004"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6e/32/08/6e3208d6-7e37-d36c-0747-16a2292c6180/cover.jpg/600x600bb.jpg"
            colors={['#063439', '#1c7e81']}
            payhipUrl="https://payhip.com/b/IMV30"
          />

          <ShopProductCard
            title="That Summer Feeling"
            artist="James Blu ft Steve Lowe"
            label="TWNTY5 Records"
            cat="TWNTY002"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/14/dd/a5/14dda572-888a-54ba-a25a-58c4a54dea96/cover.jpg/600x600bb.jpg"
            colors={['#e18767', '#6394d0']}
            payhipUrl="https://payhip.com/b/TpIGn"
          />

          <ShopProductCard
            title="Unwind"
            artist="Island Kings"
            label="TWNTY5 Records"
            cat="TWNTY006"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/51/24/f3/5124f330-a592-3ef1-21c3-ba4dfeb8555a/cover.jpg/600x600bb.jpg"
            colors={['#6394d0', '#063439']}
            payhipUrl="https://payhip.com/b/NmV2M"
          />

          <ShopProductCard
            title="Sunset Groove"
            artist="Chris Peter's"
            label="TWNTY5 Records"
            cat="TWNTY009"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4c/2f/40/4c2f407a-ba50-2a61-ef7f-7cb069b28482/cover.jpg/600x600bb.jpg"
            colors={['#e18767', '#063439']}
            payhipUrl="https://payhip.com/b/Y6ElG"
          />
        </div>

        <p className="text-xs sm:text-sm text-[#063439] mt-8 mb-0">
          Secure checkout and instant download via{' '}
          <a
            href="https://payhip.com/Studio25"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-4 text-[#060707] hover:text-[#1c7e81]"
          >
            our webshop
          </a>
          .
        </p>
      </div>
    </section>
  );
};
