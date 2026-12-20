import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StockTickerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="5" y="11" width="38" height="26" rx="4" fill="#264653"/>
<path d="M11 33 H37" stroke="#FAEDCD" strokeWidth={sw(2)} fill="none"/>
<path d="M11 30.5 L17.5 24 L22.5 27.5 L29.5 20" stroke="#E9C46A" strokeWidth={sw(3)} fill="none"/>
<path d="M25.5 20 H29.5 V24" stroke="#E9C46A" strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

StockTickerIcon.displayName = 'StockTickerIcon';

export default StockTickerIcon;
