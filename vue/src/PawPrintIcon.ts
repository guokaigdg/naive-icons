import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PawPrintIcon = defineComponent({
  name: 'PawPrintIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 34C11 28 18 27 21 22Q25 17 31 24C35 30 40 34 37 39Q35 43 29 40Q24 37 17 39Q11 40 11 34Z', fill: '#F4A6A4' }));
      children.push(h('ellipse', { cx: '10', cy: '21', rx: '3.7', ry: '5.3', fill: '#F4A6A4', 'stroke-width': sw(3), transform: 'rotate(-18 10 21)' }));
      children.push(h('ellipse', { cx: '20', cy: '12', rx: '4', ry: '5.5', fill: '#F4A6A4', 'stroke-width': sw(3) }));
      children.push(h('ellipse', { cx: '31', cy: '14', rx: '4', ry: '5.5', fill: '#F4A6A4', 'stroke-width': sw(3), transform: 'rotate(13 31 14)' }));
      children.push(h('ellipse', { cx: '39', cy: '24', rx: '3.5', ry: '5', fill: '#F4A6A4', 'stroke-width': sw(3), transform: 'rotate(20 39 24)' }));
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

export default PawPrintIcon;
