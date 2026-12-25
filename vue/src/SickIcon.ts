import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SickIcon = defineComponent({
  name: 'SickIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '23', cy: '23', r: '17.5', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M13 20L19 18M27 18L33 20M17 32Q21 27 26 31', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('ellipse', { cx: '14', cy: '25', rx: '4', ry: '2.6', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('ellipse', { cx: '32', cy: '25', rx: '4', ry: '2.6', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('path', { d: 'M25 34Q21 31 25 28L41 35Q45 40 39 42Z', fill: '#FFFFFF', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M30 33.5L39 38', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(2) }));
      children.push(h('circle', { cx: '39', cy: '38', r: '2.4', fill: '#E76F51', stroke: 'none' }));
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

export default SickIcon;
