import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AiChipIcon = defineComponent({
  name: 'AiChipIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '11', y: '11', width: '26', height: '26', rx: '4', fill: '#264653' }));
      children.push(h('rect', { x: '18', y: '18', width: '12', height: '12', rx: '2', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M16 11 V6 M24 11 V6 M32 11 V6 M16 37 V42 M24 37 V42 M32 37 V42 M11 16 H6 M11 24 H6 M11 32 H6 M37 16 H42 M37 24 H42 M37 32 H42', stroke: '#8B5E3C', 'stroke-width': sw(2.2), fill: 'none' }));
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

export default AiChipIcon;
