import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BeerIcon = defineComponent({
  name: 'BeerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M33 19Q41 17 41 23V29Q41 34 33 34', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M9 15H34V37Q34 41 29 41H14Q9 41 9 37Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M9 19C3 16 7 8 14 10Q18 2 26 9C35 5 40 19 32 19H28V24Q24 28 21 23V18Z', fill: '#FFFFFF' }));
      children.push(h('path', { d: 'M15 25V34M25 31V35', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default BeerIcon;
