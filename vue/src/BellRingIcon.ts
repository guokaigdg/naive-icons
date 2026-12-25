import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BellRingIcon = defineComponent({
  name: 'BellRingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 7V10', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '24', cy: '36', r: '6', fill: '#E76F51' }));
      children.push(h('path', { d: 'M11 35Q7 35 10 30L13 25V21C13 6 35 6 35 21V25L38 30Q41 35 37 35Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M19 22Q19 17 22 16', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M6 17Q7 11 12 8M42 17Q41 11 36 8', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }));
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

export default BellRingIcon;
