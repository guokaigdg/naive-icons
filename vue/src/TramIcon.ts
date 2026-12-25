import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TramIcon = defineComponent({
  name: 'TramIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '14', width: '27', height: '25', rx: '5', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M23 14L16 9L24 5L31 9L24 14M14 19V30M14 39L12 42M31 39L33 42', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '13', y: '18', width: '19', height: '12', rx: '1', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M23 20V28', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '15', cy: '34', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '30', cy: '34', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default TramIcon;
