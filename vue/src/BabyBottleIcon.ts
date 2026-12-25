import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BabyBottleIcon = defineComponent({
  name: 'BabyBottleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 36V24Q12 18 18 16H30Q36 18 36 24V36Q36 42 30 42H18Q12 42 12 36Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M17 14Q21 12 21 8C21 4 27 4 27 8Q27 12 31 14Z', fill: '#E9C46A' }));
      children.push(h('rect', { x: '13', y: '13', width: '22', height: '6', rx: '3', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M16 25H24M16 31H21M16 37H24', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default BabyBottleIcon;
