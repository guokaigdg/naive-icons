import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CurtainIcon = defineComponent({
  name: 'CurtainIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 9H42', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M8 11H22Q21 22 14 26L19 40H8Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M40 11H26Q27 22 34 26L29 40H40Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M8 27H15M33 27H40', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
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

export default CurtainIcon;
