import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WheatIcon = defineComponent({
  name: 'WheatIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 43V10M17 18L14 6M31 18L34 6M14 26L9 14M34 26L39 14', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M24 21Q16 15 24 6Q32 15 24 21Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M24 28Q12 26 14 15Q24 17 24 28Q36 26 34 15Q24 17 24 28Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M24 37Q11 35 11 24Q24 24 24 37Q37 35 37 24Q24 24 24 37Z', fill: '#E9C46A' }));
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

export default WheatIcon;
