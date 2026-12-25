import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TestTubeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="translate(0 1)">
<g transform="rotate(31 24 24)">
<path d="M15 8H33L31 31Q31 41 24 41Q17 41 17 31Z" fill="#FAEDCD"/>
<path d="M18 22Q24 25 30 21L29 31Q29 39 24 39Q19 39 19 31Z" fill="#2A9D8F" stroke="none"/>
<path d="M12 8H36" fill="none" strokeWidth={sw(4)}/>
<circle cx="23" cy="30" r="3" fill="#FAEDCD" stroke="none"/>
</g>
</g>

    </svg>
  );
});

TestTubeIcon.displayName = 'TestTubeIcon';

export default TestTubeIcon;
