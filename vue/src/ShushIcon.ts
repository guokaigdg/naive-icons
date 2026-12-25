import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShushIcon = defineComponent({
  name: 'ShushIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '24', cy: '23', r: '17', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '17', cy: '19', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '19', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '28', r: '4', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '14', cy: '26', rx: '3', ry: '2.2', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('ellipse', { cx: '34', cy: '26', rx: '3', ry: '2.2', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('path', { d: 'M21 33V23C21 19 27 19 27 23V30L32 31Q36 32 35 36L33 42H21L16 36Q15 31 21 33Z', fill: '#FAEDCD', 'stroke-width': sw(2.6) }));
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

export default ShushIcon;
