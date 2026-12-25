import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GuitarIcon = defineComponent({
  name: 'GuitarIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(21 24 24)' }, [
          h('path', { d: 'M20 6Q24 4 28 6L27 13H21Z', fill: '#8B5E3C' }),
          h('path', { d: 'M24 17C14 17 17 23 16 26C15 29 10 29 11 35C12 45 36 45 37 35C38 29 33 29 32 26C31 23 34 17 24 17Z', fill: '#E76F51' }),
          h('path', { d: 'M24 12V24', fill: 'none', 'stroke-width': sw(4) }),
          h('circle', { cx: '24', cy: '28', r: '4.5', fill: '#FAEDCD', 'stroke-width': sw(3) }),
          h('path', { d: 'M20 36H28', fill: 'none', 'stroke-width': sw(3) }),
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

export default GuitarIcon;
