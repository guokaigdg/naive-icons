import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StadiumIcon = defineComponent({
  name: 'StadiumIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 7V20M32 6V17', fill: 'none', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M10 5L20 8L10 12ZM32 4L42 7L32 11Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M6 23C6 9 42 9 42 23L38 35C35 43 13 43 10 35Z', fill: '#264653' }));
      children.push(h('ellipse', { cx: '24', cy: '23', rx: '18', ry: '9', fill: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('ellipse', { cx: '24', cy: '24', rx: '13.5', ry: '5.2', fill: '#588157', stroke: 'none' }));
      children.push(h('path', { d: 'M24 19V29', fill: 'none', stroke: '#FFFFFF', 'stroke-width': sw(1.7) }));
      children.push(h('path', { d: 'M16 34V36M24 35V38M32 34V36', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.7) }));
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

export default StadiumIcon;
