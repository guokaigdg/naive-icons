import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const BearIcon = defineComponent({
  name: 'BearIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '12', cy: '14', r: '6', fill: '#8B5E3C' }));
      children.push(h('circle', { cx: '36', cy: '14', r: '6', fill: '#8B5E3C' }));
      children.push(h('circle', { cx: '12', cy: '14', r: '2', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '14', r: '2', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '26', rx: '15', ry: '14', fill: '#8B5E3C' }));
      children.push(h('circle', { cx: '17', cy: '23', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '23', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '31', rx: '8', ry: '6', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '29', rx: '3', ry: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default BearIcon;
