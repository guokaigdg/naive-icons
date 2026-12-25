import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SunsetIcon = defineComponent({
  name: 'SunsetIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 28A14 14 0 0 1 38 28Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M6 28H42', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M24 6V9M7 12L10 15M38 15L41 12', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M13 35H35M19 41H29', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3.5) }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default SunsetIcon;
