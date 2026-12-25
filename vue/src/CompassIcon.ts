import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CompassIcon = defineComponent({
  name: 'CompassIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '24', cy: '24', r: '18', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M24 7V11M24 37V41M7 24H11M37 24H41', fill: 'none', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M14 14L29 19L19 29Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M34 34L19 29L29 19Z', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '24', r: '2.3', fill: '#FFFFFF', stroke: 'none' }));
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

export default CompassIcon;
