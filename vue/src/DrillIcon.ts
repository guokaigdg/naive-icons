import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DrillIcon = defineComponent({
  name: 'DrillIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 10H30V26H22L24 40H11L13 26H7Z', fill: '#E76F51' }));
      children.push(h('rect', { x: '29', y: '13', width: '6', height: '9', rx: '1', fill: '#264653' }));
      children.push(h('path', { d: 'M35 17H42M22 27V31', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M13 16H20', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(3) }));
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

export default DrillIcon;
