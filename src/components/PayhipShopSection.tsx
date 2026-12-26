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
  description?: string;
  formatLabel?: string;
  priceLabel?: string;
  buttonLabel?: string;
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
  description,
  formatLabel = 'WAV + MP3 download',
  priceLabel = '€2.50+',
  buttonLabel = 'Download WAV + MP3',
}) => (
  <article className="border border-[#25282B]/12 bg-[#FFFFFF] rounded-2xl flex flex-col justify-between overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,40,43,0.07)]">
    <div>
      <div className="aspect-square w-full bg-[#25282B] overflow-hidden">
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

      <div className="p-5 space-y-2">
        <h3 className="font-display font-semibold text-lg sm:text-[1.15rem] leading-[1.2] text-[#25282B] m-0">
          {title}
        </h3>
        <p className="text-sm text-[#25282B]/70 m-0 leading-snug">{artist}</p>
        {description && (
          <p className="text-xs text-[#25282B]/70 m-0 leading-relaxed pt-1">{description}</p>
        )}
        <div className="pt-2.5 border-t border-[#25282B]/10 flex items-baseline justify-between gap-2">
          <span className="text-xs text-[#25282B]/60">{formatLabel}</span>
          <span className="font-display font-semibold text-lg text-[#25282B] tabular-nums shrink-0">
            {priceLabel}
          </span>
        </div>
      </div>
    </div>

    <div className="px-5 pb-5">
      <a
        href={payhipUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
      >
        <span>{buttonLabel}</span>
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
      className="py-16 sm:py-24 bg-[#F3F0E9] text-[#25282B] border-t border-[#25282B]/12 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#25282B]/12 mb-9">
          <div>
            <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B69A70] m-0">
              Direct From STUDIO25
            </p>
            <h2
              id="shop-heading"
              className="font-display font-semibold text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.02] tracking-[-0.02em] text-[#25282B] mt-1.5 mb-2"
            >
              Music Store
            </h2>
            <p className="text-sm font-medium text-[#25282B]/75 mt-0 mb-3">
              €2.50+ means pay what you want, €2.50 is the minimum.
            </p>
            <p className="text-[15.5px] leading-relaxed text-[#25282B]/78 max-w-[60ch] m-0">
              Discover and purchase music directly from STUDIO25 and our artists. High-quality
              downloads, exclusive releases and special bonus tracks you won&apos;t find on streaming
              platforms. Every purchase directly supports independent music.
            </p>
          </div>
          <a
            href="https://payhip.com/Studio25"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#25282B] hover:bg-[#B69A70] text-[#F3F0E9] hover:text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Our Webshop</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Featured Special Christmas Offer (preserved Payhip link + TWNTY010 cover) */}
        <div className="rounded-2xl border border-[#B69A70]/45 bg-[#25282B] text-[#F3F0E9] p-6 sm:p-7 mb-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_12px_32px_rgba(37,40,43,0.1)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl border border-[#B69A70]/60 bg-[#1D2022] overflow-hidden">
              <ReleaseCoverSVG
                title="What Does Christmas Mean To You?"
                artist="Brendan & Dennis"
                label="TWNTY5 Records"
                cat="TWNTY010"
                artwork="art/TWNTY010.jpg"
                fallbackArtwork="/STUDIO25-ARTWORK/TWNTY5/What-Does-Christmas-Mean-To-You.jpg"
                colors={['#25282B', '#B69A70']}
              />
            </div>
            <div className="space-y-1.5 max-w-[58ch]">
              <span className="inline-block font-mono-code text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#B69A70]">
                Special Christmas Offer
              </span>
              <h3 className="font-display font-semibold text-2xl sm:text-3xl text-[#F3F0E9] m-0 leading-tight">
                Happy Christmas Music Package
              </h3>
              <p className="text-sm sm:text-[15px] text-[#F3F0E9]/80 m-0 leading-relaxed">
                Limited-time Christmas offer available directly from STUDIO25 in our webshop with
                instant download access.
              </p>
              <p className="font-display font-semibold text-base sm:text-lg text-[#B69A70] tabular-nums m-0 pt-1">
                €4.95+ <span className="font-sans text-xs sm:text-sm font-normal text-[#F3F0E9]/75">pay what you want</span>
              </p>
            </div>
          </div>
          <a
            href="https://payhip.com/b/ZkKl1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-6 py-3 rounded-lg bg-[#B69A70] hover:bg-[#F3F0E9] text-[#25282B] font-mono-code text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Christmas Offer</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <ShopProductCard
            title="Happy Christmas Music Package"
            artist="Brendan & Dennis"
            label="TWNTY5 Records"
            cat="TWNTY010"
            artwork="art/TWNTY010.jpg"
            fallbackArtwork="/STUDIO25-ARTWORK/TWNTY5/What-Does-Christmas-Mean-To-You.jpg"
            colors={['#25282B', '#B69A70']}
            description="What Does Christmas Mean To You?, the Christmas Party Mix (over one hour of Christmas music) and the Christmas House Remix. The mix and the remix are only available in this package."
            formatLabel="pay what you want"
            priceLabel="€4.95+"
            buttonLabel="DOWNLOAD"
            payhipUrl="https://payhip.com/b/ZkKl1"
          />

          <ShopProductCard
            title="New Beginnings"
            artist="Oliver Drift"
            label="TWNTY5 Records"
            cat="TWNTY013"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c4/03/c5/c403c536-5f7b-f826-5e92-46848865a1ad/cover.jpg/600x600bb.jpg"
            colors={['#25282B', '#DCE5E8']}
            payhipUrl="https://payhip.com/b/VoyMv"
          />

          <ShopProductCard
            title="Carousel"
            artist="Oliver Drift"
            label="TWNTY5 Records"
            cat="TWNTY007"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/92/79/fb/9279fb05-33dc-0db8-1ea0-09dcf63ea7fa/cover.jpg/600x600bb.jpg"
            colors={['#25282B', '#B69A70']}
            payhipUrl="https://payhip.com/b/XCs5I"
          />

          <ShopProductCard
            title="Waiting for You"
            artist="Brendan Kinsella | Just Dennis"
            label="TWNTY5 Records"
            cat="TWNTY012"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/53/96/f5/5396f594-c989-500f-e2b4-06370a3e555e/cover.jpg/600x600bb.jpg"
            fallbackArtwork="https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023b22e322fea1bbb7e004876c"
            colors={['#B69A70', '#25282B']}
            payhipUrl="https://payhip.com/b/GxqBm"
          />

          <ShopProductCard
            title="Waiting for You (Dubstep Version)"
            artist="Brendan Kinsella | Just Dennis"
            label="TWNTY5 Records"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/53/96/f5/5396f594-c989-500f-e2b4-06370a3e555e/cover.jpg/600x600bb.jpg"
            fallbackArtwork="https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023b22e322fea1bbb7e004876c"
            colors={['#B69A70', '#25282B']}
            payhipUrl="https://payhip.com/b/HAamD"
          />

          <ShopProductCard
            title="Regenerate"
            artist="Brendan Kinsella | Just Dennis"
            label="TWNTY5 Records"
            cat="TWNTY011"
            artwork="art/TWNTY011.jpg"
            fallbackArtwork="/STUDIO25-ARTWORK/TWNTY5/Regenerate.jpg"
            colors={['#25282B', '#DCE5E8']}
            payhipUrl="https://payhip.com/b/B7epH"
          />

          <ShopProductCard
            title="I Need Your Love"
            artist="Brendan & Dennis"
            label="Funky Gorilla Records"
            cat="FUNK001"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ca/c3/f4/cac3f4a5-8df6-ff83-9d4e-3aaedb817320/cover.jpg/600x600bb.jpg"
            colors={['#B69A70', '#25282B']}
            payhipUrl="https://payhip.com/b/ep05K"
          />

          <ShopProductCard
            title="What Does Christmas Mean To You?"
            artist="Brendan & Dennis"
            label="TWNTY5 Records"
            cat="TWNTY010"
            artwork="art/TWNTY010.jpg"
            fallbackArtwork="/STUDIO25-ARTWORK/TWNTY5/What-Does-Christmas-Mean-To-You.jpg"
            colors={['#25282B', '#B69A70']}
            payhipUrl="https://payhip.com/b/lCPK8"
          />

          <ShopProductCard
            title="Slowly (James Blu Remix)"
            artist="Oliver Drift ft Lola Brown"
            label="TWNTY5 Records"
            cat="TWNTY004"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6e/32/08/6e3208d6-7e37-d36c-0747-16a2292c6180/cover.jpg/600x600bb.jpg"
            colors={['#25282B', '#DCE5E8']}
            payhipUrl="https://payhip.com/b/IMV30"
          />

          <ShopProductCard
            title="Slowly"
            artist="Oliver Drift ft Lola Brown"
            label="TWNTY5 Records"
            cat="TWNTY003"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6e/32/08/6e3208d6-7e37-d36c-0747-16a2292c6180/cover.jpg/600x600bb.jpg"
            colors={['#f5a623', '#f26b3a']}
            formatLabel="pay what you want · MP3 download"
            priceLabel="€2.50+"
            buttonLabel="DOWNLOAD"
            payhipUrl="https://payhip.com/b/dsQ0u"
          />

          <ShopProductCard
            title="That Summer Feeling"
            artist="James Blu ft Steve Lowe"
            label="TWNTY5 Records"
            cat="TWNTY002"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/14/dd/a5/14dda572-888a-54ba-a25a-58c4a54dea96/cover.jpg/600x600bb.jpg"
            colors={['#B69A70', '#DCE5E8']}
            payhipUrl="https://payhip.com/b/TpIGn"
          />

          <ShopProductCard
            title="Unwind"
            artist="Island Kings"
            label="TWNTY5 Records"
            cat="TWNTY006"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/51/24/f3/5124f330-a592-3ef1-21c3-ba4dfeb8555a/cover.jpg/600x600bb.jpg"
            colors={['#DCE5E8', '#25282B']}
            payhipUrl="https://payhip.com/b/NmV2M"
          />

          <ShopProductCard
            title="Sunset Groove"
            artist="Chris Peter's"
            label="TWNTY5 Records"
            cat="TWNTY009"
            artwork="https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4c/2f/40/4c2f407a-ba50-2a61-ef7f-7cb069b28482/cover.jpg/600x600bb.jpg"
            colors={['#B69A70', '#25282B']}
            payhipUrl="https://payhip.com/b/Y6ElG"
          />
        </div>

        <p className="text-xs sm:text-sm text-[#25282B]/70 mt-8 mb-0">
          Secure checkout and instant download via{' '}
          <a
            href="https://payhip.com/Studio25"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-4 text-[#25282B] hover:text-[#B69A70]"
          >
            our webshop
          </a>
          .
        </p>
      </div>
    </section>
  );
};
