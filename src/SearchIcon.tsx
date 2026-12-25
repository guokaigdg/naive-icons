import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SearchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="21" cy="21" r="14" fill="#2A9D8F"/>
<circle cx="21" cy="21" r="9" fill="#FAEDCD" stroke="none"/>
<path d="M16 20Q16 16 21 16" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
<path d="M32 32L41 41" fill="none" stroke="#264653" strokeWidth={sw(6)}/>

    </svg>
  );
});

SearchIcon.displayName = 'SearchIcon';

export default SearchIcon;
