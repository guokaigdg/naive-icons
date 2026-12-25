import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MicroscopeIcon = defineComponent({
  name: 'MicroscopeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M27 15C45 19 36 38 21 38M10 40H39M10 31H24', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '14', y: '11', width: '13', height: '13', rx: '3', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '17', y: '7', width: '5', height: '5', rx: '1', fill: '#264653' }));
      children.push(h('path', { d: 'M18 17H23', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3) }));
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

export default MicroscopeIcon;
