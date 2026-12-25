import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DogIcon = defineComponent({
  name: 'DogIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('ellipse', { cx: '24', cy: '26', rx: '14', ry: '14', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M9 16Q18 14 18 11L13 28Q6 28 7 19Z', fill: '#8B5E3C', 'stroke-width': sw(2.8) }));
      children.push(h('path', { d: 'M39 16Q30 14 30 11L35 28Q42 28 41 19Z', fill: '#8B5E3C', 'stroke-width': sw(2.8) }));
      children.push(h('circle', { cx: '17', cy: '23', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '23', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '29', rx: '4', ry: '3', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M21 34Q24 37 27 34', fill: 'none', 'stroke-width': sw(2.5) }));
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

export default DogIcon;
