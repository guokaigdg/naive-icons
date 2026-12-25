import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const SaltShakerIcon = defineComponent({
  name: 'SaltShakerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M15 15H33L37 40H11Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '13', y: '8', width: '22', height: '11', rx: '5', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '20', cy: '14', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '28', cy: '14', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '19', cy: '31', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '28', cy: '33', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '23', cy: '26', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default SaltShakerIcon;
