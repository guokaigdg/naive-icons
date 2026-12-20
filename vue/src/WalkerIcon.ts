import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WalkerIcon = defineComponent({
  name: 'WalkerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 12l-2.5 28M35 12l2.5 28', stroke: '#264653', 'stroke-width': sw(3.4) }));
      children.push(h('path', { d: 'M13 12h22', stroke: '#264653', 'stroke-width': sw(3.4) }));
      children.push(h('path', { d: 'M11.5 26h25', stroke: '#264653', 'stroke-width': sw(3.2) }));
      children.push(h('rect', { x: '8.5', y: '10', width: '9', height: '6', rx: '3', fill: '#E76F51' }));
      children.push(h('rect', { x: '30.5', y: '10', width: '9', height: '6', rx: '3', fill: '#E76F51' }));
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

export default WalkerIcon;
