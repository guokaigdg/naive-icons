import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FriesIcon = defineComponent({
  name: 'FriesIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 29L5 13L11 10L18 25L14 8L21 6L24 21L26 9L33 10L31 23L36 12L42 15L36 30Z', fill: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M8 22Q16 21 20 26Q24 29 28 26Q32 21 40 22L35 41H13Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M20 31Q22 30 24 33Q27 30 29 32Q31 35 24 38Q18 35 20 31Z', fill: '#FAEDCD', stroke: 'none' }));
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

export default FriesIcon;
