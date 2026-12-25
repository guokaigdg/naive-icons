import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const CottageIcon = defineComponent({
  name: 'CottageIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 23L24 11L38 23V41H10Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M6 24Q10 16 24 7Q37 15 42 24Z', fill: '#8B5E3C' }));
      children.push(h('rect', { x: '15', y: '25', width: '9', height: '16', rx: '3', fill: '#264653', stroke: 'none' }));
      children.push(h('rect', { x: '27', y: '26', width: '8', height: '7', rx: '2', fill: '#2A9D8F', stroke: 'none' }));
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

export default CottageIcon;
