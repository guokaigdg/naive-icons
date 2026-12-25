import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const YachtIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 12H27" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M10 28L19 12H25L35 25Z" fill="#FAEDCD"/>
<path d="M17 21L20 15H24L29 21Z" fill="#264653" stroke="none"/>
<path d="M6 26Q26 27 42 22Q39 32 31 35H12Z" fill="#2A9D8F"/>
<path d="M14 30H24" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
<path d="M6 40Q10 37 15 40T24 40T33 40T42 40" fill="none" stroke="#264653" strokeWidth={sw(3)}/>

    </svg>
  );
});

YachtIcon.displayName = 'YachtIcon';

export default YachtIcon;
