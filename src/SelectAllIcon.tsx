import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SelectAllIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 15V6H15M33 6H42V15M6 33V42H15M33 42H42V33" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<rect x="13" y="13" width="9" height="9" rx="2" fill="#2A9D8F" stroke="none"/>
<rect x="26" y="13" width="9" height="9" rx="2" fill="#2A9D8F" stroke="none"/>
<rect x="13" y="26" width="9" height="9" rx="2" fill="#2A9D8F" stroke="none"/>
<rect x="26" y="26" width="9" height="9" rx="2" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

SelectAllIcon.displayName = 'SelectAllIcon';

export default SelectAllIcon;
