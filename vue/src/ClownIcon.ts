import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ClownIcon = defineComponent({
  name: 'ClownIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 14C5 12 3 20 7 24Q0 33 13 36H35Q48 33 41 24C45 20 43 12 35 14Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M10 26C10 5 38 5 38 26C38 46 10 46 10 26Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '15', y: '6', width: '14', height: '8', rx: '3', fill: '#2A9D8F', 'stroke-width': sw(3), transform: 'rotate(-12 22 10)' }));
      children.push(h('path', { d: 'M12 16L33 12', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '18', cy: '22', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '30', cy: '22', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '27', r: '4.5', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M18 33Q24 38 30 33', fill: 'none', 'stroke-width': sw(3) }));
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

export default ClownIcon;
