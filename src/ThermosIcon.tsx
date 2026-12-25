import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThermosIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M31 14Q43 12 40 24L37 29" fill="none" strokeWidth={sw(3.5)}/>
<path d="M16 12H30V18Q34 20 34 26V38Q34 42 30 42H15Q11 42 11 38V26Q11 20 16 18Z" fill="#2A9D8F"/>
<rect x="13" y="6" width="19" height="10" rx="3" fill="#E9C46A"/>
<path d="M17 25V34" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M14 36H31" fill="none" stroke="#264653" strokeWidth={sw(4)}/>

    </svg>
  );
});

ThermosIcon.displayName = 'ThermosIcon';

export default ThermosIcon;
