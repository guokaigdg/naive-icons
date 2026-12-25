import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BanknoteIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="12" width="35" height="24" rx="4" fill="#588157"/>
<circle cx="13" cy="24" r="3" fill="#FAEDCD" stroke="none"/>
<circle cx="35" cy="24" r="3" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="24" r="8" fill="#E9C46A"/>

    </svg>
  );
});

BanknoteIcon.displayName = 'BanknoteIcon';

export default BanknoteIcon;
