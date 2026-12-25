import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HairDryerIcon = defineComponent({
  name: 'HairDryerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(12 24 24)' }, [
          h('path', { d: 'M24 23H34L31 40Q28 43 22 40Z', fill: '#2A9D8F' }),
          h('path', { d: 'M7 13L15 15C35 -1 50 23 36 29C29 33 21 28 15 25L7 27Z', fill: '#E76F51' }),
          h('path', { d: 'M15 15V25', fill: 'none', 'stroke-width': sw(3) }),
          h('path', { d: 'M28 15V23M34 16V22', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }),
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

export default HairDryerIcon;
