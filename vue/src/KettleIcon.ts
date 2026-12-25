import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KettleIcon = defineComponent({
  name: 'KettleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 21C10 1 38 1 35 20', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M13 24Q15 19 20 19H31Q42 21 41 34Q41 41 33 41H18Q11 41 11 34L5 21H11L13 24Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M18 18H33M24 14H27', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M32 25Q36 28 35 31', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default KettleIcon;
