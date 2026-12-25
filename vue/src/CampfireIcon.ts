import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CampfireIcon = defineComponent({
  name: 'CampfireIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 34L39 41M9 41L39 34', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M22 6Q34 12 31 19L37 16C43 30 32 33 25 32C12 29 6 28 12 18L17 22Q18 12 22 6Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M24 21Q12 29 24 31Q31 30 24 21Z', fill: '#E9C46A', stroke: 'none' }));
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

export default CampfireIcon;
