import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ColanderIcon = defineComponent({
  name: 'ColanderIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 19H42', fill: 'none', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M10 20H38Q37 36 26 36H21Q10 35 10 20Z', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '17', cy: '24', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '24', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '24', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '21', cy: '30', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '27', cy: '30', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M17 40H31', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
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

export default ColanderIcon;
