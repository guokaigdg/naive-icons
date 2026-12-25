import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SaladIcon = defineComponent({
  name: 'SaladIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 26Q5 23 8 17Q5 11 13 10Q20 6 24 19Q30 9 39 12Q42 20 34 27Z', fill: '#588157' }));
      children.push(h('path', { d: 'M13 15L18 21M32 18L28 23', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.7) }));
      children.push(h('circle', { cx: '24', cy: '21', r: '7', fill: '#E76F51' }));
      children.push(h('path', { d: 'M5.5 24Q24 26 42.5 24C41 33 34 40 24 40C14 40 7 33 5.5 24Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M13 30Q15 34 20 35', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default SaladIcon;
