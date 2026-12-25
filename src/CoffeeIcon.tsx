import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CoffeeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M31 19Q45 20 41 28Q39 32 32 31" fill="none" strokeWidth={sw(4)}/>
<path d="M8 16H33V29Q33 37 21 37Q8 37 8 29Z" fill="#8B5E3C"/>
<path d="M13 21V26" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M16 7L19 12M24 7L27 12" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

CoffeeIcon.displayName = 'CoffeeIcon';

export default CoffeeIcon;
