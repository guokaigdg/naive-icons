import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BirdIcon = defineComponent({
  name: 'BirdIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 27 C10 19 17 13 26 13 C34 13 39 18 39 25 C39 33 33 38 25 38 C17 38 10 35 10 27 Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M37 21 C41 21 43 22 43 24 C43 26 40 27 37 26 Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M14 24 C18 21 26 22 29 27 C25 31 18 31 14 27 Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '33', cy: '20', r: '1.5', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M20 38 V42 M28 37 V42', stroke: '#264653', 'stroke-width': sw(2.5), fill: 'none' }));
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

export default BirdIcon;
