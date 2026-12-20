import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SewingMachineIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8.4" y="33.4" width="31.4" height="7.6" rx="3.2" fill="#8B5E3C"/>
<path d="M30.4 33.4 V 19.4 C 30.4 16.4 32.4 14.4 35.4 14.4 C 37 14.4 38.2 15.6 38.2 17.2 V 33.4 Z" fill="#264653"/>
<path d="M12.6 18.4 C 12.6 16.2 14.2 14.6 16.4 14.6 H 34.4 V 21.4 H 17.4 V 26" fill="none" stroke="#264653" strokeWidth={sw(6)} strokeLinecap="round"/>
<circle cx="34.6" cy="26.4" r="3.6" fill="#E9C46A"/>
<circle cx="34.6" cy="26.4" r="1.4" fill="#2A2A2A" stroke="none"/>
<path d="M14.4 26.8 V 32.6" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(1.8)} fill="none"/>
<path d="M10.4 32.6 C 14 31.6 18 31.4 22.6 32.2" stroke="#F4A6A4" strokeWidth={sw(3.6)} fill="none"/>
<path d="M12 35.4 C 16 34.6 20 34.6 23.6 35.2" stroke="#FAEDCD" strokeWidth={sw(1.6)} fill="none"/>

    </svg>
  );
});

SewingMachineIcon.displayName = 'SewingMachineIcon';

export default SewingMachineIcon;
