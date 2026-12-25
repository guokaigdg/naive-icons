import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BlanketIcon = defineComponent({
  name: 'BlanketIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '9', width: '33', height: '30', rx: '5', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M7 26H39V37Q39 39 36 39H12Q7 39 7 35Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M8 16H39', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M14 29V34M21 29V34M28 29V34M35 29V34', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default BlanketIcon;
