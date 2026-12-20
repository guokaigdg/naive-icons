import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BellPepperIcon = defineComponent({
  name: 'BellPepperIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11.6 19.6 C 11.2 14.2 14.6 10.8 18.6 11.8 C 20.6 12.4 22.4 13.4 24 14.8 C 25.6 13.4 27.4 12.4 29.4 11.8 C 33.4 10.8 36.8 14.2 36.4 19.6 C 36.2 25.4 35.4 30.4 33.8 34.2 C 32.4 37.6 30.2 39.8 27.4 39.8 C 25.8 39.8 24.6 38.6 24 37 C 23.4 38.6 22.2 39.8 20.6 39.8 C 17.8 39.8 15.6 37.6 14.2 34.2 C 12.6 30.4 11.8 25.4 11.6 19.6 Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M18.6 16.6 C 17 22.6 17.4 30 19.6 36.4 M 29.4 16.6 C 31 22.6 30.6 30 28.4 36.4', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(1.8), fill: 'none' }));
      children.push(h('path', { d: 'M14.6 19.4 C 14.8 24.6 15.8 29.2 17.8 32.8', stroke: '#FAEDCD', 'stroke-width': sw(2.2), fill: 'none' }));
      children.push(h('path', { d: 'M21.8 14.6 C 21.4 10.6 22 7.8 24 6.6 C 26 7.8 26.6 10.6 26.2 14.6 Z', fill: '#588157' }));
      children.push(h('path', { d: 'M26 11 C 29.4 8 33.4 8.2 34.8 10.4 C 32.8 13.8 29.2 14.4 26 12.8 Z', fill: '#588157' }));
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

export default BellPepperIcon;
