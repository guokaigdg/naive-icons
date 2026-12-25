import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CocktailIcon = defineComponent({
  name: 'CocktailIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 9H41L24 29Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M24 30V40M15 41H33', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M14 15H34L24 25Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '12', r: '7', fill: '#E9C46A' }));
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

export default CocktailIcon;
