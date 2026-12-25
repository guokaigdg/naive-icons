import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CashRegisterIcon = defineComponent({
  name: 'CashRegisterIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 21V7L14 9L17 6L21 9V21Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '26', y: '8', width: '12', height: '12', rx: '2', fill: '#264653' }));
      children.push(h('rect', { x: '29', y: '11', width: '6', height: '4', rx: '1', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M6 31L10 18H38L42 31Z', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '15', cy: '25', r: '2.2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '23', cy: '25', r: '2.2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '25', r: '2.2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('rect', { x: '6', y: '31', width: '36', height: '10', rx: '2', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M20 36H28', fill: 'none', 'stroke-width': sw(2.8) }));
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

export default CashRegisterIcon;
