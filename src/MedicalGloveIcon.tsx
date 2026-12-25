import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MedicalGloveIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(32 24 24)">
<path d="M14 33Q11 30 6 21Q4 15 11 17L15 21V9C15 5 21 5 21 9V17V6C21 2 27 2 27 6V17V10C27 5 33 5 33 10V19V15C33 10 39 10 39 15Q40 28 34 34V36H14Z" fill="#2A9D8F"/>
<rect x="13" y="32" width="22" height="7" rx="3" fill="#264653"/>
<path d="M19 35.5H28" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.6)}/>
</g>

    </svg>
  );
});

MedicalGloveIcon.displayName = 'MedicalGloveIcon';

export default MedicalGloveIcon;
