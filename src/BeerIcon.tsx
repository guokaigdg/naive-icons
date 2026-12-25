import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BeerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M33 19Q41 17 41 23V29Q41 34 33 34" fill="none" strokeWidth={sw(4)}/>
<path d="M9 15H34V37Q34 41 29 41H14Q9 41 9 37Z" fill="#E9C46A"/>
<path d="M9 19C3 16 7 8 14 10Q18 2 26 9C35 5 40 19 32 19H28V24Q24 28 21 23V18Z" fill="#FFFFFF"/>
<path d="M15 25V34M25 31V35" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

BeerIcon.displayName = 'BeerIcon';

export default BeerIcon;
