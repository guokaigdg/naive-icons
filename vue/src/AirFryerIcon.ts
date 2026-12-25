import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AirFryerIcon = defineComponent({
  name: 'AirFryerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 35V19Q10 6 24 7Q38 6 38 19V35Q38 41 32 41H16Q10 41 10 35Z', fill: '#264653' }));
      children.push(h('rect', { x: '13', y: '25', width: '22', height: '12', rx: '3', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '16', r: '6', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M24 25V32', fill: 'none', stroke: '#264653', 'stroke-width': sw(5) }));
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

export default AirFryerIcon;
