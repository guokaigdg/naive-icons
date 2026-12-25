import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhaleIcon = defineComponent({
  name: 'WhaleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 9Q19 7 24 19Q29 7 42 9Q40 21 32 22Q27 24 28 31H20Q21 24 16 22Q8 21 6 9Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M12 13Q17 14 20 19M36 13Q31 14 28 19', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M6 30Q11 35 15 31Q19 27 24 31Q28 35 33 31Q38 27 42 31', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M12 38Q17 41 22 38Q27 35 32 39', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default WhaleIcon;
