import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThermometerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(18 24 24)">
<path d="M19 29V11Q24 3 29 11V29C41 46 7 46 19 29Z" fill="#FAEDCD"/>
<circle cx="24" cy="34" r="5" fill="#E76F51" stroke="none"/>
<path d="M24 18V34" fill="none" stroke="#E76F51" strokeWidth={sw(5)}/>
</g>

    </svg>
  );
});

ThermometerIcon.displayName = 'ThermometerIcon';

export default ThermometerIcon;
