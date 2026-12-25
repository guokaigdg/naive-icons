import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const CalculatorIcon = defineComponent({
  name: 'CalculatorIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '10', y: '6', width: '28', height: '36', rx: '5', fill: '#264653' }));
      children.push(h('rect', { x: '14', y: '10', width: '20', height: '10', rx: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '16', cy: '26', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '26', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '26', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '16', cy: '34', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '34', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '34', r: '3', fill: '#E76F51', stroke: 'none' }));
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

export default CalculatorIcon;
