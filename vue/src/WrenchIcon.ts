import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WrenchIcon = defineComponent({
  name: 'WrenchIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(42 24 24)' }, [
          h('path', { d: 'M15 10L21 17L26 15L27 6C36 10 35 20 28 24L31 39C32 49 15 49 17 39L20 24Q10 18 15 10Z', fill: '#FAEDCD' }),
          h('circle', { cx: '24', cy: '40', r: '4', fill: '#2A9D8F', stroke: 'none' }),
          h('path', { d: 'M24 24V31', fill: 'none', stroke: '#264653', 'stroke-width': sw(2.8) }),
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

export default WrenchIcon;
