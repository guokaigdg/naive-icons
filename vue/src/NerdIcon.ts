import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NerdIcon = defineComponent({
  name: 'NerdIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '24', cy: '24', r: '18', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '16', cy: '20', r: '6', fill: '#FAEDCD', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '32', cy: '20', r: '6', fill: '#FAEDCD', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '17', cy: '20', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '20', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M22 20H26M17 30Q24 33 31 30', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '22', y: '31', width: '5', height: '5', rx: '1', fill: '#FAEDCD', stroke: 'none' }));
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

export default NerdIcon;
