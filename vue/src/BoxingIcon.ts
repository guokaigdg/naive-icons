import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BoxingIcon = defineComponent({
  name: 'BoxingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M14 34V27Q4 23 8 16Q10 12 15 16Q14 6 25 7Q40 7 40 19Q40 27 34 33Z', fill: '#E76F51' }));
      children.push(h('rect', { x: '12', y: '31', width: '23', height: '10', rx: '3', fill: '#264653' }));
      children.push(h('path', { d: 'M15 16Q21 21 24 20', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M20 36H28', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default BoxingIcon;
