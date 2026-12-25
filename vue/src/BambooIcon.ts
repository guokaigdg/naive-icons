import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BambooIcon = defineComponent({
  name: 'BambooIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M14 9L25 6L26 41H15Z', fill: '#588157' }));
      children.push(h('path', { d: 'M17 10L23 8V12H17Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M13 18H27M14 30H27', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M27 19Q26 5 42 6Q38 16 27 19M26 19Q40 12 43 26Q32 27 26 19M15 31Q4 31 4 18Q13 18 15 31Z', fill: '#588157', stroke: 'none' }));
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

export default BambooIcon;
