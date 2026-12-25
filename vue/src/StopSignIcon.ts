import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StopSignIcon = defineComponent({
  name: 'StopSignIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 30V41', fill: 'none', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M17 42H31', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M17 6H31L40 15V27L31 36H17L8 27V15Z', fill: '#E76F51' }));
      children.push(h('rect', { x: '17', y: '14', width: '14', height: '14', rx: '2.5', fill: '#FFFFFF', stroke: 'none' }));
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

export default StopSignIcon;
