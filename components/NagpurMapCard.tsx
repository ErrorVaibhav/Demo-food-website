import { ZeroMileGoogleMap } from './ZeroMileGoogleMap';
import { STUDIO_INFO } from '@/lib/cake-data';

interface NagpurMapCardProps {
  mapsApiKey: string;
}

export function NagpurMapCard({ mapsApiKey }: NagpurMapCardProps) {
  return (
    <article className="rounded-[18px] bg-surface-card border hairline-border overflow-hidden flex flex-col">
      <ZeroMileGoogleMap apiKey={mapsApiKey} heightClassName="h-[260px]" />

      <div className="px-5 pb-5 pt-2 flex flex-col gap-1.5">
        <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-primary">
          PICKUP LOCATION
        </span>
        <h3 className="font-title text-[17px] leading-[23px] font-bold text-on-surface">
          {STUDIO_INFO.address}
        </h3>
        <p className="font-body text-[13px] text-muted-text">{STUDIO_INFO.hours}</p>
      </div>
    </article>
  );
}
