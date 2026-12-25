import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BellPepperIcon = defineComponent({
  name: 'BellPepperIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M23 15Q22 6 29 6', fill: 'none', stroke: '#588157', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M24 14C16 8 6 12 8 25Q10 43 19 39Q24 45 29 39Q39 43 40 24C42 13 33 8 24 14Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M19 39Q16 33 17 27M29 39Q32 33 31 27', fill: 'none', 'stroke-width': sw(2.8) }));
      children.push(h('path', { d: 'M13 23Q13 18 17 18', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default BellPepperIcon;
