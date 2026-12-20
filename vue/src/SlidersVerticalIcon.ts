import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SlidersVerticalIcon = defineComponent({
  name: 'SlidersVerticalIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M14 7 L14 41', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3.5) }));
      children.push(h('path', { d: 'M24 7 L24 41', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3.5) }));
      children.push(h('path', { d: 'M34 7 L34 41', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3.5) }));
      children.push(h('circle', { cx: '14', cy: '31', r: '4.6', fill: '#E76F51' }));
      children.push(h('circle', { cx: '24', cy: '17', r: '4.6', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '34', cy: '25', r: '4.6', fill: '#E9C46A' }));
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

export default SlidersVerticalIcon;
