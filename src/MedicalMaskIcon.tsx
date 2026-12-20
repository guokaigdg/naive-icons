import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MedicalMaskIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 20 C14 16 34 16 38 20 L38 30 C34 36 14 36 10 30 Z" fill="#FFFFFF"/>
<path d="M13 25 L35 25 M13 30 L35 30" stroke="#264653" strokeWidth={sw(2)} fill="none"/>
<path d="M10 22 L6 20 M38 22 L42 20" stroke="#264653" strokeWidth={sw(2.5)} fill="none"/>

    </svg>
  );
});

MedicalMaskIcon.displayName = 'MedicalMaskIcon';

export default MedicalMaskIcon;
