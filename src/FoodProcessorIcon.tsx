import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FoodProcessorIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 29.4 H 36 V 36.8 C 36 39 34.4 40.6 32.2 40.6 H 15.8 C 13.6 40.6 12 39 12 36.8 Z" fill="#264653"/>
<circle cx="17.4" cy="35.2" r="2.4" fill="#E9C46A" stroke="none"/>
<circle cx="24.4" cy="35.2" r="1.8" fill="#2A9D8F" stroke="none"/>
<circle cx="29.2" cy="35.2" r="1.8" fill="#2A9D8F" stroke="none"/>
<path d="M15 29.4 V 22.4 C 15 18.6 19 16 24 16 C 29 16 33 18.6 33 22.4 V 29.4 Z" fill="#FAEDCD"/>
<path d="M33 21 C 35.8 21.4 36.8 23.6 36.4 26.2" stroke="#264653" strokeWidth={sw(3)} fill="none"/>
<rect x="12.6" y="13.4" width="22.8" height="4.4" rx="2.2" fill="#E9C46A"/>
<rect x="19.6" y="9" width="7.2" height="5" rx="2.1" fill="#FAEDCD"/>
<path d="M22.4 19.4 V 27.4 M 22.4 23.4 L 26.4 25.8" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(1.6)} fill="none"/>
<path d="M17.4 25.4 C 18.6 26.6 19.8 27.2 21 27.4" stroke="#2A9D8F" strokeWidth={sw(1.6)} fill="none"/>

    </svg>
  );
});

FoodProcessorIcon.displayName = 'FoodProcessorIcon';

export default FoodProcessorIcon;
