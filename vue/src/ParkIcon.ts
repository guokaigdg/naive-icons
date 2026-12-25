import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ParkIcon = defineComponent({
  name: 'ParkIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 28Q4 24 8 18Q11 6 16 6Q22 6 25 18Q32 29 18 30Q12 30 8 28Z', fill: '#588157' }));
      children.push(h('path', { d: 'M16 21V40M25 33V39M38 33V39', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M23 22L25 32H41M37 23L38 32', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M23 23H38', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M6 41H42', fill: 'none', stroke: '#588157', 'stroke-width': sw(3) }));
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

export default ParkIcon;
