import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BurgerIcon = defineComponent({
  name: 'BurgerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 30H41V34Q41 39 36 39H12Q7 39 7 34Z', fill: '#E9C46A' }));
      children.push(h('rect', { x: '6', y: '22', width: '35', height: '9', rx: '4', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M7 22L15 27L23 21L31 26L41 22', fill: 'none', stroke: '#588157', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M6 20C6 5 42 5 42 20Z', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '16', cy: '16', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '23', cy: '13', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '16', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default BurgerIcon;
