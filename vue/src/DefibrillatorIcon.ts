import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const DefibrillatorIcon = defineComponent({
  name: 'DefibrillatorIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '8', y: '8', width: '33', height: '32', rx: '7', fill: '#E76F51' }));
      children.push(h('path', { d: 'M24 34Q7 23 15 16Q19 12 24 16Q31 11 35 18Q39 24 24 34Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M25 16L18 25H23L22 31L30 21H24Z', fill: '#264653', stroke: 'none' }));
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

export default DefibrillatorIcon;
