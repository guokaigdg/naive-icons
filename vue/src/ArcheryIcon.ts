import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ArcheryIcon = defineComponent({
  name: 'ArcheryIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '22', cy: '26', r: '16', fill: '#E76F51' }));
      children.push(h('circle', { cx: '22', cy: '26', r: '10', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '22', cy: '26', r: '5', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M22 26L38 10M32 16V7M32 16H41', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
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

export default ArcheryIcon;
