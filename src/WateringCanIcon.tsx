import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WateringCanIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 15C20 1 32 10 28 21" fill="none" strokeWidth={sw(4)}/>
<path d="M10 13L29 20L26 27L36 17L41 21L29 37Q27 41 21 39L10 35Q4 33 6 26Z" fill="#588157"/>
<path d="M34 15Q43 13 43 23L37 24Z" fill="#E9C46A"/>
<path d="M12 30L21 33" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M40 28Q46 37 40 37Q34 37 40 28Z" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

WateringCanIcon.displayName = 'WateringCanIcon';

export default WateringCanIcon;
