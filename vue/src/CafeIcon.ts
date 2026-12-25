import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CafeIcon = defineComponent({
  name: 'CafeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M34 10L42 40M7 41L13 8H35L29 41', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M13 8H35L30 36H8Z', fill: '#264653' }));
      children.push(h('path', { d: 'M15 19H26Q28 30 20 30Q13 30 15 19Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M25 20Q33 22 25 26', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M21 16L22 13', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(2.6) }));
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

export default CafeIcon;
