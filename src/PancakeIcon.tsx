import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PancakeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 29C1 33 7 41 24 41C41 41 47 33 38 29C46 25 41 19 37 19C44 13 33 9 24 9C15 9 4 13 11 19Q3 24 10 29Z" fill="#E9C46A"/>
<path d="M11 19Q24 24 37 19M10 29Q24 35 38 29" fill="none" strokeWidth={sw(3)}/>
<path d="M12 15Q21 8 36 14Q38 18 30 18Q22 23 12 15Z" fill="#8B5E3C" stroke="none"/>
<rect x="17" y="6" width="13" height="10" rx="3" fill="#FAEDCD" strokeWidth={sw(3)} transform="rotate(12 24 11)"/>

    </svg>
  );
});

PancakeIcon.displayName = 'PancakeIcon';

export default PancakeIcon;
