import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MedicalRecordIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="9" width="31" height="33" rx="3" fill="#FAEDCD"/>
<rect x="16" y="6" width="16" height="9" rx="3" fill="#2A9D8F"/>
<path d="M24 20V30M19 25H29" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>
<path d="M17 36H31" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

MedicalRecordIcon.displayName = 'MedicalRecordIcon';

export default MedicalRecordIcon;
