import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BroccoliIcon = defineComponent({
  name: 'BroccoliIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M18 41L19 30L10 24L16 18L24 25L31 18L38 24L29 30L30 41Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M13 26C4 26 3 13 13 13Q14 7 21 8C26 4 33 7 34 13C44 14 44 26 35 26Q31 26 29 22Q24 27 19 22Q17 26 13 26Z', fill: '#588157' }));
      children.push(h('path', { d: 'M13 18Q16 17 17 15M22 32V36', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default BroccoliIcon;
