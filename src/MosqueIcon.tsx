import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MosqueIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="19" width="29" height="21" rx="2" fill="#2A9D8F"/>
<path d="M11 21Q10 14 22 8Q36 14 33 21Z" fill="#E9C46A"/>
<path d="M39 7V40M36 11H42" fill="none" strokeWidth={sw(3)}/>
<path d="M17 38V29Q22 22 27 29V38Z" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

MosqueIcon.displayName = 'MosqueIcon';

export default MosqueIcon;
