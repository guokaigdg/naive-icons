import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SafetyGogglesIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 24Q9 10 24 10Q40 10 41 24" fill="none" strokeWidth={sw(5)}/>
<path d="M6 18H42V28Q37 42 28 32L24 26L20 32Q11 42 6 28Z" fill="#2A9D8F"/>
<path d="M13 27L17 23M31 27L35 23" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

SafetyGogglesIcon.displayName = 'SafetyGogglesIcon';

export default SafetyGogglesIcon;
