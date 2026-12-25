import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TomatoIcon = defineComponent({
  name: 'TomatoIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M23 14C6 8 0 33 15 38Q24 42 34 37C46 30 42 9 27 14Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M24 15Q17 10 12 13L19 17L14 22L23 19L29 23L28 18L37 16Q31 12 24 15Z', fill: '#588157' }));
      children.push(h('path', { d: 'M24 14L27 7', fill: 'none', stroke: '#588157', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M13 25L14 29', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default TomatoIcon;
