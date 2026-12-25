import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShredderIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="14" y="8" width="20" height="18" rx="1" fill="#FAEDCD"/>
<path d="M19 14H29" fill="none" strokeWidth={sw(3)}/>
<rect x="7" y="19" width="33" height="14" rx="5" fill="#2A9D8F"/>
<path d="M12 27H35" fill="none" strokeWidth={sw(3)}/>
<path d="M15 30V39M21 31V42M27 31V39M33 31V41" fill="none" stroke="#8B5E3C" strokeWidth={sw(4)}/>

    </svg>
  );
});

ShredderIcon.displayName = 'ShredderIcon';

export default ShredderIcon;
