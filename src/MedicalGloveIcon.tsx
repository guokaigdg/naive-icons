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

<path d="M15 37 V15 C15 10 20 10 20 15 V12 C20 8 25 8 25 12 V15 V12 C25 8 31 8 31 13 V22 L34 19 C37 16 41 20 38 23 L31 30 V37 Z" fill="#2A9D8F"/>
<rect x="15" y="33" width="16" height="7" rx="2.5" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

MedicalGloveIcon.displayName = 'MedicalGloveIcon';

export default MedicalGloveIcon;
