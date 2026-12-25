import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WalkerIcon = defineComponent({
  name: 'WalkerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 39L11 15Q12 9 16 9H19L17 33M33 40L35 16Q35 11 39 11L41 34', fill: 'none', 'stroke-width': sw(3.2) }));
      children.push(h('path', { d: 'M11 16L35 18M9 25L34 27', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M13 9H19M35 11H40', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M5 39H9M31 40H35M15 33H19M39 34H43', fill: 'none', 'stroke-width': sw(4) }));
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

export default WalkerIcon;
