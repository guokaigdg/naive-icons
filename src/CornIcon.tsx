import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CornIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-14 24 24)">
<path d="M13 30C13 14 16 5 24 5C33 5 35 18 35 30Q35 40 24 41Q13 40 13 30Z" fill="#E9C46A"/>
<rect x="19" y="10" width="4" height="5" rx="2" fill="#FAEDCD" stroke="none"/>
<rect x="25" y="10" width="4" height="5" rx="2" fill="#FAEDCD" stroke="none"/>
<rect x="18" y="17" width="4" height="5" rx="2" fill="#FAEDCD" stroke="none"/>
<rect x="25" y="17" width="4" height="5" rx="2" fill="#FAEDCD" stroke="none"/>
<rect x="21" y="23.5" width="4" height="4" rx="2" fill="#FAEDCD" stroke="none"/>
<path d="M26 41Q9 42 10 18Q17 21 21 30Q29 22 39 18Q38 38 26 41Z" fill="#588157"/>
<path d="M21 30Q24 35 24 40" fill="none" strokeWidth={sw(2.5)}/>
</g>

    </svg>
  );
});

CornIcon.displayName = 'CornIcon';

export default CornIcon;
