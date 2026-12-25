import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CrayonIcon = defineComponent({
  name: 'CrayonIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(38 24 24)' }, [
          h('path', { d: 'M16 13L21 4Q24 2 27 4L32 13V41Q24 45 16 41Z', fill: '#E76F51' }),
          h('path', { d: 'M16 14Q24 17 32 14V35Q24 38 16 35Z', fill: '#FAEDCD', 'stroke-width': sw(3) }),
          h('ellipse', { cx: '24', cy: '25', rx: '4', ry: '7', fill: '#2A9D8F', stroke: 'none' }),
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

export default CrayonIcon;
