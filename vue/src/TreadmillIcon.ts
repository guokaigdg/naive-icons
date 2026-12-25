import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TreadmillIcon = defineComponent({
  name: 'TreadmillIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 24V12H35V24M8 15L13 12M35 12L40 15', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '15', y: '6', width: '18', height: '11', rx: '3', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M13 23H35L42 40H6Z', fill: '#264653' }));
      children.push(h('path', { d: 'M16 27L13 36M32 27L35 36', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M21 11H26', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default TreadmillIcon;
