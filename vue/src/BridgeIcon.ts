import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BridgeIcon = defineComponent({
  name: 'BridgeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 35V23Q24 10 42 23V35H34C32 20 16 20 14 35Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M6 22V16M15 18V12M24 16V10M33 18V12M42 22V16M6 16Q24 5 42 16', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M9 39Q14 41 19 38Q24 35 29 38Q34 41 39 39', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default BridgeIcon;
