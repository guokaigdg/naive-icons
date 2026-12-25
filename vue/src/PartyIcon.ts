import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PartyIcon = defineComponent({
  name: 'PartyIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '21', cy: '26', r: '15.5', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M10 26Q11 21 16 23M21 21Q22 16 27 18', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '26', cy: '29', r: '2.5', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '17', cy: '31', r: '3.5', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('path', { d: 'M28 28L37 24Q44 20 39 16', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M9 10L6 7M32 9L34 5', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M39 32L43 34', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(4) }));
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

export default PartyIcon;
