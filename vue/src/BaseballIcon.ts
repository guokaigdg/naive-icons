import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BaseballIcon = defineComponent({
  name: 'BaseballIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 31L6 17Q6 12 11 13L15 23L12 11Q12 6 17 8L21 20L20 9Q21 4 26 7L28 20L29 12Q31 7 35 11L33 25Q42 18 42 25Q38 33 30 40L16 41Z', fill: '#8B5E3C' }));
      children.push(h('circle', { cx: '27', cy: '23', r: '10', fill: '#FFFFFF', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M22 17Q27 21 22 29M32 17Q28 24 32 29', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(2.5) }));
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

export default BaseballIcon;
