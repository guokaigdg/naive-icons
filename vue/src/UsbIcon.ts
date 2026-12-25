import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const UsbIcon = defineComponent({
  name: 'UsbIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(32 24 24)' }, [
          h('rect', { x: '17', y: '8', width: '14', height: '13', rx: '1', fill: '#FAEDCD' }),
          h('rect', { x: '14', y: '20', width: '20', height: '19', rx: '5', fill: '#264653' }),
          h('path', { d: 'M21 13V16M27 13V16', fill: 'none', 'stroke-width': sw(3) }),
          h('circle', { cx: '24', cy: '30', r: '4', fill: '#FAEDCD', stroke: 'none' }),
        ]),
      );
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

export default UsbIcon;
