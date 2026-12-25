import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StrawberryIcon = defineComponent({
  name: 'StrawberryIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-15 24 24)' }, [
          h('path', { d: 'M24 42C18 42 5 25 8 17Q10 10 24 11Q38 10 40 17C43 25 30 42 24 42Z', fill: '#E76F51' }),
          h('path', { d: 'M23 10Q26 5 33 7L31 11L38 14Q32 18 28 16L24 21L20 16Q16 18 10 14L18 11L15 7Q20 7 23 10Z', fill: '#588157' }),
          h('path', { d: 'M15 21L16 23M23 25L24 27M32 21L31 23M24 33V34', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3) }),
        ]),
      );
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

export default StrawberryIcon;
