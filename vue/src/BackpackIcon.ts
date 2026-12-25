import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BackpackIcon = defineComponent({
  name: 'BackpackIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M17 13Q24 1 31 13', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M8 37V23C8 5 40 5 40 23V37Q40 41 35 41H13Q8 41 8 37Z', fill: '#E76F51' }));
      children.push(h('rect', { x: '13', y: '26', width: '22', height: '12', rx: '4', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M16 20H30M28 27V31', fill: 'none', 'stroke-width': sw(3) }));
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

export default BackpackIcon;
