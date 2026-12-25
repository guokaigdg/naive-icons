import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PodiumIcon = defineComponent({
  name: 'PodiumIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 25H18V16H30V30H42V41H6Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M18 25V40M30 30V40', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M20 9L24 6V11', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M24 23V30', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default PodiumIcon;
