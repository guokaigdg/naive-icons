import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CalculatorIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="10" y="6" width="28" height="36" rx="5" fill="#264653"/>
<rect x="14" y="10" width="20" height="10" rx="2" fill="#FAEDCD" stroke="none"/>
<circle cx="16" cy="26" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="26" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="32" cy="26" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="16" cy="34" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="34" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="32" cy="34" r="3" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

CalculatorIcon.displayName = 'CalculatorIcon';

export default CalculatorIcon;
