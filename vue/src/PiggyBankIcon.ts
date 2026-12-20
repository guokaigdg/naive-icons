import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const PiggyBankIcon = defineComponent({
  name: 'PiggyBankIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 28 C8 19 15 14 25 14 C34 14 40 20 40 28 C40 36 34 40 25 40 C15 40 8 36 8 28 Z', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M28 15 C27 9 34 8 35 15 C33 16 30 16 28 15 Z', fill: '#F4A6A4' }));
      children.push(h('ellipse', { cx: '39', cy: '28', rx: '4', ry: '5', fill: '#F4A6A4' }));
      children.push(h('circle', { cx: '40', cy: '26', r: '1', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '40', cy: '30', r: '1', fill: '#264653', stroke: 'none' }));
      children.push(h('rect', { x: '19', y: '13', width: '10', height: '2.5', rx: '1.25', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '9', r: '3', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '33', cy: '24', r: '1.4', fill: '#2A2A2A', stroke: 'none' }));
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

export default PiggyBankIcon;
