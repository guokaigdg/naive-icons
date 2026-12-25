import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PinIcon = defineComponent({
  name: 'PinIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(36 24 24)' }, [
          h('path', { d: 'M24 29V43', fill: 'none', 'stroke-width': sw(3.3) }),
          h('path', { d: 'M15 8Q24 6 33 8V13L30 15V22Q37 25 37 30H11Q11 25 18 22V15L15 13Z', fill: '#E76F51' }),
          h('path', { d: 'M21 12H27', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.8) }),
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

export default PinIcon;
