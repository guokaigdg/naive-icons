import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TomatoIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M23 14C6 8 0 33 15 38Q24 42 34 37C46 30 42 9 27 14Z" fill="#E76F51"/>
<path d="M24 15Q17 10 12 13L19 17L14 22L23 19L29 23L28 18L37 16Q31 12 24 15Z" fill="#588157"/>
<path d="M24 14L27 7" fill="none" stroke="#588157" strokeWidth={sw(4)}/>
<path d="M13 25L14 29" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

TomatoIcon.displayName = 'TomatoIcon';

export default TomatoIcon;
