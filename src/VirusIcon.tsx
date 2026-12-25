import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const VirusIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
  const labelled = Boolean(props.title || props['aria-label'] || props['aria-labelledby'] || props.role);
  const sw = scaledStroke(props.strokeWidth);
  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={props.title ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      {...normalizeIconProps(props)}
    >
      {props.title ? <title>{props.title}</title> : null}

<path d="M24 6V12M24 36V42M6 24H12M36 24H42M11 11L16 16M32 32L37 37M11 37L16 32M32 16L37 11" fill="none" strokeWidth={sw(4)}/>
<circle cx="24" cy="24" r="13" fill="#2A9D8F"/>
<circle cx="20" cy="21" r="3.4" fill="#E9C46A" stroke="none"/>
<circle cx="26" cy="30" r="3.4" fill="#E9C46A" stroke="none"/>
<circle cx="30" cy="19" r="2" fill="#FAEDCD" stroke="none"/>
<path d="M24 6h.1M24 42h.1M6 24h.1M42 24h.1M11 11h.1M37 37h.1M11 37h.1M37 11h.1" fill="none" strokeWidth={sw(5.6)}/>

    </svg>
  );
});

VirusIcon.displayName = 'VirusIcon';

export default VirusIcon;
