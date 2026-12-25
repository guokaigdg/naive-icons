import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MapPinCheckIcon = defineComponent({
  name: 'MapPinCheckIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 42Q9 30 9 20C9 1 39 1 39 20Q39 30 24 42Z', fill: '#E76F51' }));
      children.push(h('circle', { cx: '24', cy: '20', r: '10.5', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M18 20L22 24L30 16', fill: 'none', 'stroke-width': sw(3.6) }));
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

export default MapPinCheckIcon;
