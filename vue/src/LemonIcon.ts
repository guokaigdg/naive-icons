import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LemonIcon = defineComponent({
  name: 'LemonIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 29 C9 27 9 24 11 21 C17 12 30 12 36 20 C39 20 42 21 42 24 C42 27 40 28 38 29 C33 38 20 40 12 34 C10 32 9 30 7 29 Z', fill: '#E9C46A' }));
      children.push(h('ellipse', { cx: '34', cy: '12', rx: '6', ry: '3.8', transform: 'rotate(-28 34 12)', fill: '#588157' }));
      children.push(h('path', { d: 'M15 24 C18 19 23 18 27 19', stroke: '#FAEDCD', 'stroke-width': sw(2.6), fill: 'none' }));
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

export default LemonIcon;
