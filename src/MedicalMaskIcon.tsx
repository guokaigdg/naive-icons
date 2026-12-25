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

<path d="M12 15Q1 14 9 27L15 32M36 15Q47 14 39 27L33 32" fill="none" strokeWidth={sw(3)}/>
<path d="M11 13Q24 8 37 13V30Q24 42 11 30Z" fill="#2A9D8F"/>
<path d="M17 19H31M17 26H31" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

MedicalMaskIcon.displayName = 'MedicalMaskIcon';

export default MedicalMaskIcon;
