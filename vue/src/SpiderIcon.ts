import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SpiderIcon = defineComponent({
  name: 'SpiderIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M19 19L12 13L6 16M29 19L36 13L42 16M17 22L10 20L6 26M31 22L38 20L42 26M17 27L9 29L7 35M31 27L39 29L41 35M21 29L15 36V40M27 29L33 36V40', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '24', cy: '25', r: '10', fill: '#264653' }));
      children.push(h('circle', { cx: '20', cy: '22', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '28', cy: '22', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default SpiderIcon;
