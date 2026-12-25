import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CactusIcon = defineComponent({
  name: 'CactusIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M18 40V32Q5 32 6 16Q10 11 14 16V22Q14 25 18 25V12C18 3 30 3 30 12V19Q34 19 34 14C35 8 43 9 42 16Q41 28 30 28V40Z', fill: '#588157' }));
      children.push(h('path', { d: 'M11 40H37', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M23 13V18', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default CactusIcon;
