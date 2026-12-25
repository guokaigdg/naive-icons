import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CrocodileIcon = defineComponent({
  name: 'CrocodileIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 30C5 22 6 10 15 10Q22 10 23 19Q29 20 36 18Q43 16 42 24L41 30Q40 37 32 37H16Q8 37 6 30Z', fill: '#588157' }));
      children.push(h('circle', { cx: '15', cy: '19', r: '4.5', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '16', cy: '19', r: '2.4', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '35', cy: '23', r: '1.8', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M17 28L21 34L25 28L30 34L34 28Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M13 26Q21 30 41 27', fill: 'none', 'stroke-width': sw(3) }));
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

export default CrocodileIcon;
