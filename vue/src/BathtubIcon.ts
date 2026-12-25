import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BathtubIcon = defineComponent({
  name: 'BathtubIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 21V13Q13 5 21 9L23 12M16 38L14 41M32 38L34 41', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M7 23H41Q40 37 30 37H18Q8 37 7 23Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M6 22H42', fill: 'none', stroke: '#264653', 'stroke-width': sw(5) }));
      children.push(h('rect', { x: '13', y: '25', width: '18', height: '3', rx: '1', fill: '#FAEDCD', stroke: 'none' }));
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

export default BathtubIcon;
