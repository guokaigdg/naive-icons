import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FactoryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 40 L6 24 L16 18 L16 24 L26 18 L26 24 L36 18 L36 40 Z" fill="#264653"/>
<rect x="32" y="8" width="8" height="12" fill="#E76F51"/>
<rect x="10" y="28" width="6" height="5" fill="#FAEDCD" stroke="none"/>
<rect x="19" y="28" width="6" height="5" fill="#FAEDCD" stroke="none"/>
<rect x="28" y="28" width="6" height="5" fill="#FAEDCD" stroke="none"/>
<rect x="10" y="35" width="6" height="5" fill="#FAEDCD" stroke="none"/>
<rect x="28" y="35" width="6" height="5" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

FactoryIcon.displayName = 'FactoryIcon';

export default FactoryIcon;
