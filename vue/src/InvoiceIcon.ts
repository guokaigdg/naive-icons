import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const InvoiceIcon = defineComponent({
  name: 'InvoiceIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 7H37V41L31 37L27 41L22 37L16 41L11 37Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '15', y: '13', width: '18', height: '6', rx: '1', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('path', { d: 'M16 25H26M16 32H24', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '34', cy: '33', r: '9', fill: '#E76F51' }));
      children.push(h('path', { d: 'M30 33H38', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default InvoiceIcon;
